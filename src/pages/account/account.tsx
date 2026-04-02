import React, { useEffect, useMemo, useState } from "react";
import { jwtDecode } from "jwt-decode";
import {
  X,
  Mail,
  Phone,
  Shield,
  Camera,
  UserCircle2,
  PencilLine,
} from "lucide-react";
import { useAccountStore } from "../../store/account/account";
import { API_IMAGE } from "../../utils/url";

type DecodedToken = {
  sid?: string | number;
};

type Role = {
  id?: string | number;
  name?: string;
};

type ProfileForm = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
  image: File | null;
};

const Account = () => {
  const { getUsers, editUser, data: storeData, loading } = useAccountStore();

  const data = storeData?.data;

  const [openModal, setOpenModal] = useState(false);
  const [preview, setPreview] = useState("");
  const [form, setForm] = useState<ProfileForm>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    dob: "",
    image: null,
  });

  const token = localStorage.getItem("token");

  const decoded: DecodedToken | null = useMemo(() => {
    try {
      return token ? jwtDecode<DecodedToken>(token) : null;
    } catch {
      return null;
    }
  }, [token]);

  const id = decoded?.sid ? String(decoded.sid) : "";

  useEffect(() => {
    if (id) {
      getUsers(id);
    }
  }, [id, getUsers]);

  useEffect(() => {
    if (data) {
      setForm({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        email: data.email || "",
        phoneNumber: data.phoneNumber || "",
        dob:
          data.dob && data.dob !== "0001-01-01"
            ? data.dob.slice(0, 10)
            : "",
        image: null,
      });

      setPreview(data.image ? `${API_IMAGE}/${data.image}` : "");
    }
  }, [data]);

  const fullName =
    `${data?.firstName || ""} ${data?.lastName || ""}`.trim() || "User Profile";

  const userNameText = data?.userName ? `@${data.userName}` : "@username";

  const initials =
    `${data?.firstName?.[0] || ""}${data?.lastName?.[0] || ""}`.toUpperCase() ||
    data?.userName?.[0]?.toUpperCase() ||
    "U";

  const handleOpenModal = () => {
    setForm({
      firstName: data?.firstName || "",
      lastName: data?.lastName || "",
      email: data?.email || "",
      phoneNumber: data?.phoneNumber || "",
      dob:
        data?.dob && data.dob !== "0001-01-01"
          ? data.dob.slice(0, 10)
          : "",
      image: null,
    });

    setPreview(data?.image ? `${API_IMAGE}/${data.image}` : "");
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    setForm((prev) => ({
      ...prev,
      image: file,
    }));

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id) return;

    const success = await editUser(
      {
        image: form.image,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phoneNumber: form.phoneNumber,
        dob: form.dob,
      },
      id
    );

    if (success) {
      setOpenModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <p className="text-sm text-gray-400">Dashboard / Account</p>
          <h1 className="mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your personal information and account details
          </p>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col lg:flex-row">
            <div className="relative w-full border-b border-gray-100 bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8 text-white lg:w-[340px] lg:border-b-0 lg:border-r">
              <div className="absolute right-6 top-6 rounded-full border border-white/20 bg-white/10 p-2 backdrop-blur">
                <Camera size={18} />
              </div>

              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="relative mb-6">
                  {data?.image ? (
                    <img
                      src={`${API_IMAGE}/${data.image}`}
                      alt={fullName}
                      className="h-32 w-32 rounded-full object-cover ring-4 ring-white/80 shadow-2xl sm:h-36 sm:w-36"
                    />
                  ) : (
                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/10 text-4xl font-semibold text-white ring-4 ring-white/80 shadow-2xl backdrop-blur sm:h-36 sm:w-36">
                      {initials}
                    </div>
                  )}
                </div>

                <h2 className="text-2xl font-semibold tracking-tight">
                  {fullName}
                </h2>

                <p className="mt-2 text-sm text-gray-300">{userNameText}</p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  {data?.userRoles?.length ? (
                    data.userRoles.map((role: Role) => (
                      <span
                        key={role?.id}
                        className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur"
                      >
                        <Shield size={12} />
                        {role?.name || "Role"}
                      </span>
                    ))
                  ) : (
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
                      No roles
                    </span>
                  )}
                </div>

                <button
                  onClick={handleOpenModal}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
                >
                  <PencilLine size={16} />
                  Edit Profile
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-3xl border border-gray-100 bg-gray-50/80 p-5 transition hover:shadow-md">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <UserCircle2 size={20} className="text-gray-700" />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Full Name
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-gray-900">
                    {fullName}
                  </h3>
                </div>

                <div className="rounded-3xl border border-gray-100 bg-gray-50/80 p-5 transition hover:shadow-md">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <UserCircle2 size={20} className="text-gray-700" />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Username
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-gray-900">
                    {userNameText}
                  </h3>
                </div>

                <div className="rounded-3xl border border-gray-100 bg-gray-50/80 p-5 transition hover:shadow-md">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Mail size={20} className="text-gray-700" />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Email Address
                  </p>
                  <h3 className="mt-2 break-all text-base font-medium text-gray-900">
                    {data?.email || "No email added"}
                  </h3>
                </div>

                <div className="rounded-3xl border border-gray-100 bg-gray-50/80 p-5 transition hover:shadow-md">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Phone size={20} className="text-gray-700" />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Phone Number
                  </p>
                  <h3 className="mt-2 text-base font-medium text-gray-900">
                    {data?.phoneNumber || "No phone number"}
                  </h3>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-gray-900">
                  Account Overview
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Profile image on the left side and user information on the
                  right side for a cleaner and more professional layout.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[30px] border border-white/40 bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">
                  Edit Profile
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Update your personal information
                </p>
              </div>

              <button
                onClick={handleCloseModal}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-6 flex justify-center">
              {preview ? (
                <img
                  src={preview}
                  alt={fullName}
                  className="h-24 w-24 rounded-full object-cover ring-4 ring-gray-100 shadow-lg"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-2xl font-semibold text-gray-600 ring-4 ring-gray-100 shadow-lg">
                  {initials}
                </div>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />

                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              />

              <input
                type="text"
                name="phoneNumber"
                value={form.phoneNumber}
                onChange={handleChange}
                placeholder="Phone number"
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              />

              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              />

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Account;