import { create } from "zustand";
import { axiosRequest } from "../../utils/url";

type Role = {
  id: string;
  name: string;
};

type UserProfile = {
  userName: string;
  userId: string;
  image: string;
  userRoles: Role[];
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
};

type GetUserResponse = {
  data: UserProfile;
  message?: string;
  statusCode?: number;
};

type EditUserPayload = {
  image: File | null;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
};

type AccountStore = {
  data: GetUserResponse | null;
  loading: boolean;
  getUsers: (id: string) => Promise<void>;
  editUser: (user: EditUserPayload, id: string) => Promise<boolean>;
};

export const useAccountStore = create<AccountStore>((set, get) => ({
  data: null,
  loading: false,

  getUsers: async (id: string) => {
    try {
      set({ loading: true });

      const { data } = await axiosRequest.get<GetUserResponse>(
        `/UserProfile/get-user-profile-by-id?id=${id}`
      );

      set({ data, loading: false });
    } catch (error) {
      console.error(error);
      set({ loading: false });
    }
  },

  editUser: async (user, id) => {
    try {
      set({ loading: true });

      const formData = new FormData();

      if (user.image) {
        formData.append("Image", user.image);
      }

      formData.append("FirstName", user.firstName);
      formData.append("LastName", user.lastName);
      formData.append("Email", user.email);
      formData.append("PhoneNumber", user.phoneNumber);
      formData.append("Dob", user.dob);

      await axiosRequest.put("/UserProfile/update-user-profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      await get().getUsers(id);

      set({ loading: false });
      return true;
    } catch (error) {
      console.error(error);
      set({ loading: false });
      return false;
    }
  },
}));