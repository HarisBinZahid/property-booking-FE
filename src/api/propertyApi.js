import http from "./http";
export const listProperties = (params) => http.get("/properties", { params });
export const getProperty = (id) => http.get(`/properties/${id}`);
export const createProperty = (payload) => http.post("/properties", payload);
export const updateProperty = (id, payload) =>
  http.put(`/properties/${id}`, payload);
export const deleteProperty = (id) => http.delete(`/properties/${id}`);
export const listAvail = (id) => http.get(`/properties/${id}/availabilities`);
export const addAvail = (id, payload) =>
  http.post(`/properties/${id}/availabilities`, payload);
export const deleteAvail = (pid, aid) =>
  http.delete(`/properties/${pid}/availabilities/${aid}`);
