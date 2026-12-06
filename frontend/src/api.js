import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001",
});

export const getUsers = () => api.get("/").then((r) => r.data);
export const getUser = (id) => api.get(`/get/${id}`).then((r) => r.data);
export const createUser = (user) => api.post("/create", user).then((r) => r.data);
export const updateUser = (id, user) => api.put(`/update/${id}`, user).then((r) => r.data);
export const deleteUser = (id) => api.delete(`/deleteuser/${id}`).then((r) => r.data);

/** Turn an axios error into a human-readable message. */
export function errorMessage(err) {
    const serverMsg = err?.response?.data?.error;
    if (serverMsg) {
        if (/E11000|duplicate key/i.test(serverMsg)) {
            return "A user with this email already exists.";
        }
        return serverMsg;
    }
    if (err?.code === "ERR_NETWORK") {
        return "Can't reach the server. Make sure the backend is running on port 3001.";
    }
    return err?.message || "Something went wrong.";
}
