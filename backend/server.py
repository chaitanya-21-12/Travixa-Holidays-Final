import asyncio
import logging
import os
import uuid
from contextlib import suppress
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException, Query
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, Field
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

from seed_data import DESTINATION_SEED

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

INDEXES: dict[str, list[IndexModel]] = {
    "packages": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("sort_order", ASCENDING)], name="sort_order_asc"),
    ],
    "inquiries": [
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s): %s", collection, exc)


async def seed_destinations() -> None:
    try:
        if await db.packages.count_documents({}) == 0:
            await db.packages.insert_many([dict(p) for p in DESTINATION_SEED])
            logging.getLogger(__name__).info("Seeded %s destinations", len(DESTINATION_SEED))
    except Exception as exc:
        logging.getLogger(__name__).error("seed_destinations: %s", exc)


class Destination(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    district: str = ""
    profile: str = ""
    tagline: str = ""
    description: str = ""
    attractions: List[str] = []
    activities: List[str] = []
    suggested_stay: str = ""
    tags: List[str] = []
    priority: str = "Medium"
    image: str
    gallery: List[str] = []
    best_time: str = "October to March"
    featured: bool = False
    sort_order: int = 99


class InquiryCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str
    phone: str
    email: Optional[str] = None
    destination_ids: Optional[List[str]] = []
    destination_names: Optional[List[str]] = []
    travel_dates: Optional[str] = None
    travel_month: Optional[str] = None
    adults: Optional[int] = None
    children: Optional[int] = None
    budget: Optional[str] = None
    interests: Optional[str] = None
    hotel_category: Optional[str] = None
    travelers: Optional[str] = None
    pickup_point: Optional[str] = None
    language: Optional[str] = None
    special_requests: Optional[str] = None
    message: Optional[str] = None
    source: str = "whatsapp"


class Inquiry(InquiryCreate):
    inquiry_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "Travixa Holidays API — Rajasthan"}


@api_router.get("/health")
async def health():
    return {"status": "ok"}


@api_router.get("/packages", response_model=List[Destination])
async def list_destinations(
    tag: str = Query("All"),
    priority: Optional[str] = Query(None),
    q: str = Query(""),
):
    query = {}
    if tag and tag != "All":
        query["tags"] = tag
    if priority:
        query["priority"] = priority
    if q:
        query["$or"] = [
            {"name": {"$regex": q, "$options": "i"}},
            {"district": {"$regex": q, "$options": "i"}},
        ]
    docs = await db.packages.find(query, {"_id": 0}).sort("sort_order", ASCENDING).to_list(100)
    return [Destination(**d) for d in docs]


@api_router.get("/packages/{destination_id}", response_model=Destination)
async def get_destination(destination_id: str):
    doc = await db.packages.find_one({"id": destination_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Destination not found")
    return Destination(**doc)


@api_router.post("/inquiries", status_code=201)
async def create_inquiry(input: InquiryCreate):
    inquiry = Inquiry(**input.model_dump())
    doc = inquiry.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.inquiries.insert_one(doc)
    return {"ok": True, "inquiry_id": inquiry.inquiry_id, "created_at": inquiry.created_at.isoformat()}


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())
    await seed_destinations()


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
