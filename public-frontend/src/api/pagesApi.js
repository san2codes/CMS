import api from "./axios";

export const getPageBySlug = async (slug) => {
  const response = await api.get(`/pages/${slug}`);
  return response.data;
};

export const getPublicPages = async () => {
  const response = await api.get("/pages");
  return response.data;
};
