import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const getAllJobs = () => API.get('/job/all');