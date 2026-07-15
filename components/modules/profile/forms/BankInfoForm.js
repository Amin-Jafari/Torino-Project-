import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useUpdateUser } from "hooks/mutations/useUpdateUser";
import { bankInfoSchema } from "@/utils/validation";

import styles from "./BankInfoForm.module.css";

function BankInfoForm({ user, onCancel, onSuccess }) {
  const { mutate, isPending } = useUpdateUser();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(bankInfoSchema),
    defaultValues: {
      shaba_code: "",
      debitCard_code: "",
      accountIdentifier: "",
    },
  });

  useEffect(() => {
    if (!user) return;

    reset({
      shaba_code: user?.payment?.shaba_code || "",
      debitCard_code: user?.payment?.debitCard_code || "",
      accountIdentifier: user?.payment?.accountIdentifier || "",
    });
  }, [user, reset]);

  const submitHandler = (data) => {
    mutate(
      {
        ...user,
        payment: {
          ...user?.payment,
          shaba_code: data.shaba_code,
          debitCard_code: data.debitCard_code,
          accountIdentifier: data.accountIdentifier,
        },
      },
      {
        onSuccess: () => {
          onSuccess();
        },
        onError: (error) => {
          console.error("Update error", error);
        },
      },
    );
  };

  const cancelHandler = () => {
    if (user) {
      reset({
        shaba_code: user?.payment?.shaba_code || "",
        debitCard_code: user?.payment?.debitCard_code || "",
        accountIdentifier: user?.payment?.accountIdentifier || "",
      });
    }
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      <div className={styles.form}>
        <div className={styles.field}>
          <div className={styles.inputWrapper}>
            <input
              {...register("shaba_code")}
              placeholder="شماره شبا"
              type="tel"
              className={`${styles.input} ${
                errors.shaba_code ? styles.errorInput : ""
              }`}
            />
            {errors.shaba_code && (
              <span className={styles.errorMessage}>
                {errors.shaba_code.message}
              </span>
            )}
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.inputWrapper}>
            <input
              {...register("accountIdentifier")}
              placeholder="شماره حساب"
              type="tel"
              className={`${styles.input} ${
                errors.accountIdentifier ? styles.errorInput : ""
              }`}
            />
            {errors.accountIdentifier && (
              <span className={styles.errorMessage}>
                {errors.accountIdentifier.message}
              </span>
            )}
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.inputWrapper}>
            <input
              {...register("debitCard_code")}
              placeholder="شماره کارت"
              type="tel"
              className={`${styles.input} ${
                errors.debitCard_code ? styles.errorInput : ""
              }`}
              maxLength={16}
            />
            {errors.debitCard_code && (
              <span className={styles.errorMessage}>
                {errors.debitCard_code.message}
              </span>
            )}
          </div>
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

export default BankInfoForm;
