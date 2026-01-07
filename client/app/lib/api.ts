import { up } from "up-fetch";

export const api = up(fetch, () => ({
  baseUrl: "http://localhost:3001/api",
  headers: {
    "Content-Type": "application/json",
  },
}));
