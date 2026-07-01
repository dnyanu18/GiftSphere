import API from "./authApi";

export const addEmployee = (data) => API.post("/hr/add-employee", data);
export const getEmployees = () => API.get("/hr/employees");
export const getDashboardStats = () => API.get("/hr/dashboard-stats");


// 🔥 DELETE employee
export const deleteEmployee = (id) =>
  API.delete(`/hr/employees/${id}`);
