import React, { useState } from "react";
import { Lock, Mail, User as UserIcon, Phone, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { RegisterDTO } from "@/types/user.type";

interface RegisterFormProps {
  onSubmit: (data: RegisterDTO) => void;
  loading: boolean;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  loading,
}) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const validate = () => {
    if (!formData.fullname) return "Full name is required";
    if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, "")))
      return "Invalid phone number";
    if (formData.password !== formData.confirmPassword)
      return "Passwords do not match";
    if (formData.password.length < 6)
      return "Password must be at least 6 chars";
    if (!/\S+@\S+\.\S+/.test(formData.email)) return "Invalid email address";
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    onSubmit(formData);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
            Full Name
          </label>
          <div className="relative">
            <UserIcon
              size={16}
              className="absolute left-3 top-3 text-gray-400"
            />
            <input
              type="text"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 outline-none"
              placeholder="John Doe"
              value={formData.fullname}
              onChange={(e) =>
                setFormData({ ...formData, fullname: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
            Email
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 outline-none"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
            Phone
          </label>
          <div className="relative">
            <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="tel"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 outline-none"
              placeholder="+21200000000"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
            Password
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="password"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 outline-none"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
            Confirm Password
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="password"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 outline-none"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-antique-700 hover:bg-antique-800 text-white font-bold py-3 rounded-lg transition shadow-md disabled:opacity-70"
        >
          {loading ? "Processing..." : "Sign Up"}
        </button>
      </form>
      <div className="mt-6 text-center text-sm">
        <p>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/auth?mode=login")}
            className="text-antique-700 font-bold cursor-pointer hover:underline"
          >
            Log in
          </span>
        </p>
      </div>
    </>
  );
};
