import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LogOut, ShieldCheck } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { useAuthApi } from "@/api/authApi";

interface HeaderProps {
  user: any;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const { user } = useAppContext();

  const { logout } = useAuthApi();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-antique-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-antique-700 text-white p-2 rounded-full group-hover:bg-antique-800 transition">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-antique-900 leading-tight">
              Zman Store
            </h1>
            <p className="text-xs text-antique-600 tracking-wider">
              ANTIQUES & VINTAGE
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium hover:text-antique-700 transition ${
              isActive("/") ? "text-antique-800 font-bold" : "text-gray-600"
            }`}
          >
            Browse
          </Link>
          {user && (
            <Link
              to="/dashboard"
              className={`text-sm font-medium hover:text-antique-700 transition ${
                isActive("/dashboard")
                  ? "text-antique-800 font-bold"
                  : "text-gray-600"
              }`}
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700 hidden sm:block">
                Welcome, <strong>{user.fullname.split(" ")[0]}</strong>
              </span>
              <button
                onClick={logout}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/auth?mode=login"
                className="text-antique-700 font-medium hover:underline text-sm"
              >
                Log In
              </Link>
              <Link
                to="/auth?mode=register"
                className="bg-antique-700 hover:bg-antique-800 text-white px-4 py-2 rounded-md text-sm transition shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
