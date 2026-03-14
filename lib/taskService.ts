import axios from "axios";

const API_URL = "http://localhost:4000/tasks";

export const getTasks = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};