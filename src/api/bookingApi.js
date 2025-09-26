import http from "./http";
export const createBooking = (payload) => http.post("/bookings", payload);
export const myBookings = () => http.get("/my-bookings");
export const listBookings = () => http.get("/bookings");
export const updateBookingStatus = (id, status) =>
  http.put(`/bookings/${id}/status`, { status });
