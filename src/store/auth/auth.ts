import { axiosApi } from "../../auth/token";

export const apiAuth = {
  register: async (userData: any) => {
    try {
      const response = await axiosApi.post("/Account/register", userData);
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  login: async (userData: any) => {
    try {
      const response = await axiosApi.post("/Account/login", userData);

      if (response.data.data) {
        localStorage.setItem("token", response.data.data);
      }
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    window.location.href = "/loginin";
  },
};
