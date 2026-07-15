import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { DatePicker } from "zaman";
import { yupResolver } from "@hookform/resolvers/yup";

import { useUpdateUser } from "hooks/mutations/useUpdateUser";
import { personalInfoSchema } from "@/utils/validation";

import Calendar from "@/icons/Calendar";
import styles from "./PersonalInfoForm.module.css";

function PersonalInfoForm({
  user,
  onSubmit,
  onCancel,
  onSuccess,
  submitText = "تایید",
  showCancel = true,
  hideButtons = false,

}) {
  const { mutate, isPending } = useUpdateUser();
  const [birthDate, setBirthDate] = useState(null);

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(personalInfoSchema),
    defaultValues: {
      fullName: "",
      nationalCode: "",
      birthDate: "",
      gender: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        fullName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
        nationalCode: user.nationalCode || "",
        birthDate: user.birthDate || "",
        gender: user.gender || "",
      });
      if (user.birthDate) {
        setBirthDate(new Date(user.birthDate));
      }
    }
  }, [user, reset]);

  const dateChangeHandler = (date) => {
    if (!date) {
      setValue("birthDate", "");
      return;
    }

    const d = new Date(date.value || date);

    const formatted = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate(),
    ).padStart(2, "0")}`;

    setValue("birthDate", formatted);
  };

  const submitHandler = (data) => {
    const names = data.fullName.trim().split(/\s+/);

    const formData = {
      ...user,
      firstName: names[0] || "",
      lastName: names.slice(1).join(" "),
      nationalCode: data.nationalCode,
      birthDate: data.birthDate,
      gender: data.gender,
    };

    if (onSubmit) {
      onSubmit(formData);
      return;
    }

    mutate(formData, {
      onSuccess: () => {
        onSuccess();
      },
      onError: (error) => {
        console.error(error);
      },
    });
  };
  const cancelHandler = () => {
    if (user) {
      reset({
        fullName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
        nationalCode: user.nationalCode || "",
        birthDate: user.birthDate || "",
        gender: user.gender || "",
      });
      if (user.birthDate) {
        setBirthDate(new Date(user.birthDate));
      }
    }
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      <div className={styles.editGrid}>
        <div className={styles.fieldGroup}>
          <input
            className={`${styles.input} ${errors.fullName ? styles.errorInput : ""}`}
            placeholder="نام و نام خانوادگی"
            {...register("fullName")}
          />
          {errors.fullName && (
            <span className={styles.errorMessage}>
              {errors.fullName.message}
            </span>
          )}
        </div>

        <div className={styles.fieldGroup}>
          <input
            className={`${styles.input} ${errors.nationalCode ? styles.errorInput : ""}`}
            placeholder="کدملی"
            {...register("nationalCode")}
          />
          {errors.nationalCode && (
            <span className={styles.errorMessage}>
              {errors.nationalCode.message}
            </span>
          )}
        </div>

        <div className={styles.fieldGroup}>
          <div className={styles.dateWrapper}>
            <Calendar className={styles.dateIcon} />
            <DatePicker
              value={birthDate}
              onChange={dateChangeHandler}
              accentColor="#28a745"
              inputAttributes={{
                placeholder: "تاریخ",
                className: `${styles.input} ${errors.birthDate ? styles.errorInput : ""}`,
              }}
            />
          </div>
          {errors.birthDate && (
            <span className={styles.errorMessage}>
              {errors.birthDate.message}
            </span>
          )}
        </div>

        <div className={styles.fieldGroup}>
          <select
            className={`${styles.select} ${errors.gender ? styles.errorInput : ""}`}
            {...register("gender")}
          >
            <option value="">جنسیت</option>
            <option value="male">مرد</option>
            <option value="female">زن</option>
          </select>
          {errors.gender && (
            <span className={styles.errorMessage}>{errors.gender.message}</span>
          )}
        </div>
      </div>

      {!hideButtons && (
        <div className={styles.actions}>
          {showCancel && (
            <button
              className={styles.cancelBtn}
              type="button"
              onClick={cancelHandler}
              disabled={isPending}
            >
              انصراف
            </button>
          )}
          <button className={styles.saveBtn} type="submit" disabled={isPending}>
            {isPending ? "درحال ذخیره..." : submitText}
          </button>
        </div>
      )}
    </form>
  );
}

export default PersonalInfoForm;
