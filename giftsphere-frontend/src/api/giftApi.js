import API from "./authApi";

// HR → Assign gift
export const assignGift = (data) =>
  API.post("/hr/assign", data);

// HR → Get real employees
export const getEmployees = () =>
  API.get("/hr/employees");

// HR → Get latest poll result (winner + votes)
export const getLatestPollResult = () =>
  API.get("/hr/poll-results/latest");

// Employee → View own orders
export const getMyOrders = (employeeId) =>
  API.get(`/employee/orders/${employeeId}`);
