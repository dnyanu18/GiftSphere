import API from "./authApi";

export const addHr = (data) => API.post("/org/add-hr", data);
export const getHrs = () => API.get("/org/hrs");

// 🔥 DELETE HR
export const deleteHr = (id) =>
  API.delete(`/org/hrs/${id}`);
