import axios from "axios";

const API_URL = "https://697084d578fec16a63fdf75b.mockapi.io/api/v1/users/Users";

export const getUsers = () => axios.get(API_URL);
export const addUser = (data) => axios.post(API_URL, data);
