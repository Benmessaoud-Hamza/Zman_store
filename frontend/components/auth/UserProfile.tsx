// src/components/user/UserProfile.tsx
import React from "react";
import { useAppContext } from "@/context/AppContext";
import { useAuthApi } from "@/api/authApi";

export const UserProfile: React.FC = () => {
  const { user } = useAppContext();
  const { logout } = useAuthApi();

  if (!user) return null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 max-w-md mx-auto mt-12">
      <div className="text-center">
        {/* Avatar simple */}
        <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-2xl font-bold text-gray-600">
          {user.fullname?.charAt(0).toUpperCase() || user.email.charAt(0)}
        </div>

        <h2 className="mt-4 text-xl font-semibold text-gray-900">
          {user.fullname || "User"}
        </h2>

        <p className="text-sm text-gray-500">{user.email}</p>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button
          className="w-full py-2 px-4 rounded-lg bg-black text-white hover:bg-gray-800 transition"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};
