// client/src/api/holidayApi.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// token attach
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// list holidays (sare roles)
export const fetchHolidays = async (year) => {
  const params = year ? { year } : {};
  const { data } = await API.get("/holidays", { params });
  return data;
};

// sirf admin use karega
export const createHoliday = async (payload) => {
  const { data } = await API.post("/holidays", payload);
  return data;
};

export const updateHoliday = async (id, payload) => {
  const { data } = await API.put(`/holidays/${id}`, payload);
  return data;
};

export const deleteHoliday = async (id) => {
  const { data } = await API.delete(`/holidays/${id}`);
  return data;
};