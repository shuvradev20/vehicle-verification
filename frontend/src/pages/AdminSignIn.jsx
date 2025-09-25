import { useState } from "react";
import SignInForm from "../components/SignInForm";
import ForgotPasswordForm from "../components/ForgotPasswordForm";
import OtpForm from "../components/OtpForm";
import ResetPasswordForm from "../components/ResetPasswordForm";

export default function AdminSignIn() {
  const [step, setStep] = useState("signIn");
  const [email, setEmail] = useState("");
  const [tempToken, setTempToken] = useState("");

  return (
    <div className="w-screen min-h-[80vh] bg-gradient-to-b from-[#132737] to-[#081e2d] flex justify-center items-center">
      <div className="w-full max-w-md px-4">
        {step === "signIn" &&
          <SignInForm
            onForgotPassword={() => 
              setStep("forgot")} />}

        {step === "forgot" && (
          <ForgotPasswordForm
            onOtpSent={(email) => {
              setEmail(email);
              setStep("otp");
            }}
            onBack={() => setStep("signIn")}
          />
        )}

        {step === "otp" && (
          <OtpForm
            email={email}
            onOtpVerified={(token) => {
              setTempToken(token);
              setStep("reset");
            }}
          />
        )}

        {step === "reset" && (
          <ResetPasswordForm
            tempToken={tempToken}
            onResetComplete={() => setStep("signIn")}
          />
        )}
      </div>
    </div>
  );
}
