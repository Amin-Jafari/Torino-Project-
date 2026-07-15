import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useUpdateUser } from "hooks/mutations/useUpdateUser";
import { userInfoSchema } from "@/utils/validation";

import styles from "./UserInfoForm.module.css";

function UserInfoForm({ user, onCancel, onSuccess }) {
  const { mutate, isPending } = useUpdateUser();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userInfoSchema),
    defaultValues: {
      mobile: "",
      email: "",
    },
  });

  useEffect(() => {
    if (!user) return;

    reset({
      mobile: user.mobile || "",
      email: user.email || "",
    });
  }, [user, reset]);

  const submitHandler = (data) => {
    mutate(
      {
        ...user,
        mobile: data.mobile,
        email: data.email,
      },
      {
        onSuccess: () => {
          onSuccess();
        },
      },
    );
  };

  const cancelHandler = () => {
    reset({
      mobile: user.mobile || "",
      email: user.email || "",
    });

    onCancel();
  };

  return (
    <form className={styles.body} onSubmit={handleSubmit(submitHandler)}>
      <div className={styles.field}>
        <div className={styles.item}>
          <label>شماره موبایل</label>

          <input
            className={styles.input}
            {...register("mobile")}
            disabled
            readOnly
          />
        </div>

        <div className={styles.inputWrapper}>
          <input
            {...register("email")}
            placeholder="آدرس ایمیل"
            className={`${styles.input} ${
              errors.email ? styles.errorInput : ""
            }`}
          />

          {errors.email && (
            <span className={styles.errorMessage}>{errors.email.message}</span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.cancelBtn}
          onClick={cancelHandler}
          disabled={isPending}
        >
          انصراف
        </button>

        <button type="submit" className={styles.saveBtn} disabled={isPending}>
          {isPending ? "درحال ذخیره..." : "تایید"}
        </button>
      </div>
    </form>
  );
}

export default UserInfoForm;
