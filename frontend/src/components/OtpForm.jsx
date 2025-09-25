import { useState, useRef, useEffect } from "react";
import Button from "./Button";
import axiosInstance from "../api/axiosInstance";

export default function OtpForm({ email, onOtpVerified }) {
  const OTP_LENGTH = 5;
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); // 1 minute
  const [resendCount, setResendCount] = useState(0);
  const MAX_RESENDS = 5;

  const inputRefs = useRef([]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const verifyOtp = async () => {
    const otpString = otp.join("");
    if (otpString.length !== OTP_LENGTH) {
      setMessage("Please enter complete OTP");
      setIsSuccess(false);
      return;
    }

    setLoading(true);
    setMessage("");
    setIsSuccess(false);

    try {
      const response = await axiosInstance.post("/admin/auth/verify-otp", {
        email,
        otp: otpString,
      });
      setMessage("OTP verified successfully");
      setIsSuccess(true);
      onOtpVerified(response.data.data.tempToken);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to verify OTP");
      setIsSuccess(false);
      setOtp(Array(OTP_LENGTH).fill(""));
      inputRefs.current[0].focus();
    } finally {
      setLoading(false);
    }
  };

 const handleResend = async () => {
  if (resendCount >= MAX_RESENDS) {
    setMessage("You have reached maximum resend attempts.");
    setIsSuccess(false);
    return;
  }

  try {

    await axiosInstance.post("/admin/auth/forgot-password", { email });
    setMessage("A new OTP has been sent to your email.");
    setIsSuccess(true);

    setOtp(Array(OTP_LENGTH).fill("")); 
    inputRefs.current[0].focus();       
    setTimeLeft(30);                     
    setResendCount(resendCount + 1);   
  } catch (err) {
    setMessage(err.response?.data?.message || "Failed to resend OTP");
    setIsSuccess(false);
  }
};


  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center">
      <div className="w-full max-w-[350px] px-6 py-8 rounded-lg shadow-2xl">
        <h2 className="text-2xl font-medium text-center text-gray-200 mb-8">
          Enter OTP
        </h2>

        <div className="flex justify-center gap-2 mb-4">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-6 h-9 text-center text-gray-200 text-lg rounded border border-gray-600 bg-transparent focus:ring focus:ring-blue-400 focus:outline-none"
            />
          ))}
        </div>

        {message && (
          <p
            className={`text-center text-sm mb-4 ${
              isSuccess ? "text-green-700" : "text-red-700"
            }`}
          >
            {message}
          </p>
        )}

        <p className="text-gray-400 text-sm mb-4 text-center">
          Expires in: {formatTime(timeLeft)}
        </p>

        <Button
          type="button"
          onClick={verifyOtp}
          disabled={loading}
          className="bg-[#34aa65] hover:bg-[#0f8b43] w-full text-white px-6 py-2 font-medium mb-3"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </Button>

        <div className="text-center mt-3">
          <span className="text-gray-400 text-sm">Didn’t get OTP? </span>
          <button
            onClick={handleResend}
            disabled={loading || timeLeft > 0 || resendCount >= MAX_RESENDS}
            className={`text-sm font-medium ${
              timeLeft > 0 || resendCount >= MAX_RESENDS
                ? "text-gray-500 cursor-not-allowed"
                : "text-blue-500 hover:underline"
            }`}
          >
            Send Again
          </button>
        </div>

        <p className="text-gray-500 text-xs text-center mt-1">
          Attempts left: {MAX_RESENDS - resendCount}
        </p>
      </div>
    </div>
  );
}
