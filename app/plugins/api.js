import axios from "axios";

export default defineNuxtPlugin((nuxtApp) => {
  const api = axios.create({
    baseURL: "http://localhost:3001",
  });

  const getPosts = () => {
    return useAsyncData(async () => {
      const res = await api.get("/posts");
      return res.data;
    });
  };

  nuxtApp.provide("getPosts", getPosts);
});
