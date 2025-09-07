import axios from "axios";

const API_URL = "http://localhost:5000/api/submit-form";

export const submitFormData = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
