import api from "../../api/axios";

export const getPages = async (params) => {
  const response = await api.get("/pages", {
    params,
  });

  return response.data;
};

export const getPageById = async (id) => {
  const response = await api.get(`/pages/id/${id}`);
  return response.data;
};

export const getPageBySlug = async (slug) => {
  const response = await api.get(`/pages/${slug}`);
  return response.data;
};

export const createPage = async (data) => {
  const response = await api.post("/pages", data);
  return response.data;
};

export const updatePage = async (id, data) => {
  const response = await api.put(`/pages/${id}`, data);
  return response.data;
};

export const deletePage = async (id) => {
  const response = await api.delete(`/pages/${id}`);

  return response.data;
};
