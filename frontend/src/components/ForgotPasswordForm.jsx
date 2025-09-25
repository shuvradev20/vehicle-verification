import { useForm } from "react-hook-form";
import Input from "./Input";
import Button from "./Button";
import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function ForgotPasswordForm({ onOtpSent, onBack }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const sendOtp = async (data) => {
    setLoading(true);
    setMessage("");
    try {
      await axiosInstance.post("/admin/auth/forgot-password", { email: data.email });
      setMessage("OTP sent to your email");
      onOtpSent(data.email);
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="md:min-h-[70vh] w-full flex items-center justify-center">
      <div className="w-full md:max-w-[350px] py-8 px-4 md:px-8 rounded-lg shadow-2xl">
        <h2 className="text-2xl font-medium text-center text-gray-100 mb-10">
          Forgot Password
        </h2>

        <form onSubmit={handleSubmit(sendOtp)}>
          <Input
            label="Email"
            placeholder="Enter your email"
            {...register("email", { required: "Email is required" })}
            error={errors.email?.message}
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
            {loading ? "Sending..." : "Send OTP"}
          </Button>

          <p
            className="text-center text-indigo-400 mt-4 text-sm cursor-pointer hover:text-indigo-300"
            onClick={onBack}
          >
            Back to Sign In
          </p>
        </form>
      </div>
    </div>
  );
}
