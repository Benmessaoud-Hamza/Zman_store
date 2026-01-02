import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { UserProfile } from "@/components/auth/UserProfile";
import { useAppContext } from "@/context/AppContext";
import { useAuthApi } from "@/api/authApi";
import { LoginDTO, RegisterDTO } from "@/types/user.type";
import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "login";
  const isRegister = mode === "register";
  const { register, login } = useAuthApi();
  const { user } = useAppContext();
  const navigate = useNavigate();
  console.log("user", user);

  const handleRegister = (data: RegisterDTO) => {
    try {
      console.log("Submitted data:", data);
      register(data).then(() => {
        navigate("/");
      });
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogin = async (data: LoginDTO) => {
    try {
      console.log("handleLogin data:", data);

      await login(data); // attend la réponse API

      // ✅ login OK → redirection
      navigate("/");
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  if (user) {
    return <UserProfile user={user} />;
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-antique-100 mx-auto mt-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-serif font-bold text-gray-900">
          {isRegister ? "Create an Account" : "Welcome Back"}
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          {isRegister
            ? "Join our community of collectors"
            : "Sign in to manage your collection"}
        </p>
      </div>

      {isRegister ? (
        <RegisterForm onSubmit={handleRegister} loading={false} />
      ) : (
        <LoginForm onSubmit={handleLogin} loading={false} />
      )}
    </div>
  );
};
