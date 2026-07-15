import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import toast from "react-hot-toast";

import { phoneSchema } from "@/utils/validation";
import { useSendOtp } from "@/hooks/mutations/useSendOtp";

import Cross from "@/icons/Cross";
import styles from "./Phone.module.css";

function Phone({ onClose, onNext }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(phoneSchema),
  });

  const { mutate, isPending } = useSendOtp();

  const submitHandler = (data) => {
    const toastId = toast.loading("در حال ارسال کد...");
    mutate(data.mobile, {
      onSuccess: () => {
        toast.dismiss(toastId);

        toast.success("کد تایید ارسال شد.");
        if (onNext) {
          onNext(data.mobile);
        }
      },

      onError: (error) => {
        toast.dismiss(toastId);

        toast.error(
          error.response?.data?.message || "ارسال کد با خطا مواجه شد.",
        );
      },
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(submitHandler)}>
      <button type="button" className={styles.cancelBtn} onClick={onClose}>
        <Cross />
      </button>
      <h1 className={styles.title}>ورود به تورینو</h1>

      <p className={styles.message}>شماره موبایل خود را وارد کنید</p>

      <input
        type="tel"
        placeholder="۰۹۱۲***۴۲۵۳"
        className={styles.input}
        {...register("mobile")}
      />
      {errors.mobile && <p className={styles.error}>{errors.mobile.message}</p>}

      <button type="submit" className={styles.submitBtn} disabled={isPending}>
        {isPending ? "در حال ارسال..." : "ارسال کد تایید"}
      </button>
    </form>
  );
}

export default Phone;
