import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const fetchPackages = (category = "All") =>
    axios.get(`${API}/packages`, { params: { category } }).then((r) => r.data);

export const fetchPackage = (id) =>
    axios.get(`${API}/packages/${id}`).then((r) => r.data);

export const createInquiry = (data) =>
    axios.post(`${API}/inquiries`, data).then((r) => r.data);
