import { http } from "../utils/http.js";

const BASE_URL = "http://localhost:3000/api/v1/auth";

export const AuthService = {
  login(data) {
    return http(`${BASE_URL}/login`, "POST", data);
  },

  logout() {
    return http(`${BASE_URL}/logout`, "POST");
  },

  refreshToken(refreshToken) {
    return http(`${BASE_URL}/refresh-token`, "POST", { refreshToken });
  }
};