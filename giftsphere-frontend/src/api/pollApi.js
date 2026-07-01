import API from "./authApi";

// HR - create poll
export const createPoll = (pollData) =>
  API.post("/hr/poll", pollData);

// EMPLOYEE - active poll
export const getActivePoll = () =>
  API.get("/employee/poll");

/**
 * ✅ EMPLOYEE - vote
 * Updated to include userId to prevent duplicate voting
 */
export const votePoll = (pollId, option, userId) =>
  API.post(`/employee/vote?pollId=${pollId}&option=${option}&userId=${userId}`);