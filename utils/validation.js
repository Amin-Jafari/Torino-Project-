import * as yup from "yup";

export const phoneSchema = yup.object({
  mobile: yup
    .string()
    .required("شماره موبایل الزامی است")
    .matches(/^09[0-9]{9}$/, "شماره موبایل معتبر نیست (مثال: 09123456789)")
    .transform((value) => value?.trim()),
});

export const userInfoSchema = yup.object({
  email: yup
    .string()
    .nullable()
    .transform((value) => (value === "" ? null : value))
    .email("ایمیل نامعتبر است"),
});



export const personalInfoSchema = yup.object({
  fullName: yup
    .string()
    .required("نام و نام خانوادگی الزامی است")
    .min(3, "نام و نام خانوادگی معتبر نیست"),

  nationalCode: yup
    .string()
    .matches(/^\d{10}$/, "کد ملی معتبر نیست")
    .required("کد ملی الزامی است"),

  birthDate: yup
    .string()
    .required("تاریخ تولد الزامی است"),

  gender: yup
    .string()
    .required("جنسیت را انتخاب کنید"),
});

export const bankInfoSchema = yup.object({
  shaba_code: yup
    .string()
    .matches(/^IR[0-9]{24}$/, "شماره شبا معتبر نیست (با IR شروع شود)")
    .nullable()
    .transform((value) => (value === "" ? null : value)),
  debitCard_code: yup
    .string()
    .matches(/^[0-9]{16}$/, "شماره کارت باید ۱۶ رقم باشد")
    .nullable()
    .transform((value) => (value === "" ? null : value)),
  accountIdentifier: yup
    .string()
    .matches(/^[0-9]{10,20}$/, "شماره حساب معتبر نیست")
    .nullable()
    .transform((value) => (value === "" ? null : value)),
});
