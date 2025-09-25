import { useForm } from "react-hook-form";
import axiosInstance from "../api/axiosInstance";
import Input from "./Input";
import Button from "./Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

export default function SignInForm({ onForgotPassword }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const signIn = async (data) => {
    try {
      setLoading(true);
      setMessage("");

      const payload = { password: data.password };
      if (data.identifier.includes("@")) payload.email = data.identifier;
      else payload.userName = data.identifier;

      const response = await axiosInstance.post("/admin/login", payload, { withCredentials: true });
      const resData = response.data?.data ?? response.data;

      if (resData.accessToken) {
        dispatch(
          loginSuccess({
            accessToken: resData.accessToken,
            user: resData.admin
          })
        );
        reset();
        navigate("/admin-panel");
      } else {
        setMessage(response.data.message || "Login failed: no token");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="md:min-h-[70vh] w-full flex items-center justify-center">
      <div className="w-full md:max-w-[350px] py-8 px-4 md:px-8 rounded-lg shadow-2xl">
        <h2 className="text-2xl font-medium text-center text-gray-100 mb-10">
          Admin Sign In
        </h2>

        <form onSubmit={handleSubmit(signIn)} className={`space-y-6 ${loading ? "cursor-not-allowed opacity-50" : ""}`}>
          <Input
            label="Username or Email"
            placeholder="Enter username or email"
            {...register("identifier", { required: "Username or email is required" })}
            error={errors.identifier?.message}
            disabled={loading}
            className={loading ? "cursor-not-allowed" : ""}
          />

          <div className="relative mt-4">
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
              error={errors.password?.message}
              disabled={loading}
              className={loading ? "cursor-not-allowed" : ""}
            />
            <button
              type="button"
              className="absolute right-3 top-[27px] md:top-[28px] text-gray-400 hover:text-indigo-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>

          {message && (
            <p
              className={`text-center text-sm mt-2 ${
                message.toLowerCase().includes("fail") ? "text-red-700" : "text-green-700"
              }`}
            >
              {message}
            </p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className={`bg-[#34aa65] px-6 text-white py-2 font-medium hover:bg-[#0f8b43] transition mt-5 w-full 
              ${loading ? "bg-[#0f8b43] opacity-50 cursor-not-allowed" : "bg-[#34aa65] hover:bg-[#0f8b43]"}`}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>

          <p className="text-center text-gray-400 mt-4 text-sm">
            <span
              className="cursor-pointer text-indigo-400 hover:text-indigo-300"
              onClick={onForgotPassword}
            >
              Forgot Password?
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
