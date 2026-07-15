import { useEffect, useState } from "react";
import OtpInput from "react18-input-otp";
import toast from "react-hot-toast";

import { useCheckOtp } from "@/hooks/mutations/useCheckOtp";
import { useSendOtp } from "@/hooks/mutations/useSendOtp";

import styles from "./Otp.module.css";
import ArrowLeft from "@/icons/ArrowLeft";
import { getCookie, setCookie, setUser } from "@/utils/cookie";

function Otp({ mobile, onLogin, onBack, onClose }) {
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(120);
  const { mutate, isPending } = useCheckOtp();
  const { mutate: resendOtp } = useSendOtp();

  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const resendHandler = () => {
    resendOtp(mobile);
    setSeconds(120);
    setCode("");
    toast.success("کد مجددا ارسال شد.");
  };

  const minute = String(Math.floor(seconds / 60)).padStart(2, "0");
  const second = String(seconds % 60).padStart(2, "0");

  const submitHandler = () => {
    if (code.length !== 6) {
      toast.error("کد تایید را کامل وارد کنید.");
      return;
    }
    mutate(
      { mobile, code },
      {
        onSuccess: (data) => {
          setCookie("accessToken", data.accessToken);

          setCookie("refreshToken", data.refreshToken);
          setUser(data.user);

          toast.success("ورود با موفقیت انجام شد.");
          onLogin();
          onClose();
          window.location.reload();
        },
        onError: (error) => {
          toast.error(error.response?.data?.message || "کد تایید اشتباه است.");
        },
      },
    );
  };

  return (
    <div className={styles.container}>
      <button type="button" className={styles.closeBtn} onClick={onBack}>
        <ArrowLeft />
      </button>

      <h2 className={styles.title}> کد تایید را وارد کنید</h2>

      <p className={styles.text}> کد تایید به شماره {mobile} ارسال شد </p>

      <OtpInput
        value={code}
        onChange={setCode}
        numInputs={6}
        isInputNum
        shouldAutoFocus
        containerStyle={styles.otpWrapper}
        inputStyle={styles.otpInput}
      />

      {seconds > 0 ? (
        <p className={styles.timer}>
          {minute}:{second} تا ارسال مجدد کد
        </p>
      ) : (
        <button className={styles.resend} onClick={resendHandler}>
          ارسال مجدد کد
        </button>
      )}

      <button
        onClick={submitHandler}
        disabled={isPending}
        className={styles.submitBtn}
      >
        {isPending ? "در حال بررسی..." : "ورود به تورینو"}
      </button>
    </div>
  );
}

export default Otp;
