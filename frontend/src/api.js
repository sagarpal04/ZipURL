import axios from "axios";

export const shortenUrl = async (url) => {
  const res = await axios.post("http://localhost:5005/shorten", { url });
  return res.data;
};

export const getStats = async (shortId) => {
  const res = await axios.get(`http://localhost:5005/stats/${shortId}`);
  return res.data;
};

export const getUserUrls = async (userId) => {
  const res = await axios.get(`http://localhost:5005/user/${userId}`);
  return res.data;
};
