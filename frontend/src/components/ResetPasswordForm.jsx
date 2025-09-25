import { useForm } from "react-hook-form";
import Input from "./Input";
import Button from "./Button";
import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

export default function ResetPasswordForm({ tempToken, onResetComplete }) {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const newPassword = watch("newPassword");

  const resetPassword = async (data) => {
    setLoading(true);
    setMessage("");
    try {
      await axiosInstance.post("/admin/auth/reset-password", {
        tempToken,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword
      });
      setMessage("Password reset successfully");
      setTimeout(() => {
        onResetComplete();
      }, 1000); 
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="md:min-h-[70vh] w-full flex items-center justify-center">
      <div className="w-full md:max-w-[350px] py-8 px-4 md:px-8 rounded-lg shadow-2xl">
        <h2 className="text-2xl font-medium text-center text-gray-100 mb-10">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit(resetPassword)}>
          <div className="relative mt-4">
            <Input
              label="New Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter new password"
              {...register("newPassword", {
                required: "New password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" }
              })}
              error={errors.newPassword?.message}
            />
            <button
              type="button"
              className="absolute right-3 top-[33px] text-gray-400 hover:text-indigo-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>

          <Input
            label="Confirm Password"
            type={showPassword ? "text" : "password"}
            placeholder="Confirm new password"
            {...register("confirmPassword", {
              required: "Confirm password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
              validate: value => value === newPassword || "Passwords do not match"
            })}
            error={errors.confirmPassword?.message}
          />

          {message && (
            <p className={`text-center text-sm mt-2 ${message.toLowerCase().includes("fail") ? "text-red-700" : "text-green-700"}`}>
              {message}
            </p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className={`bg-[#34aa65] px-6 text-white py-2 font-medium hover:bg-[#0f8b43] transition mt-5 w-full ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
