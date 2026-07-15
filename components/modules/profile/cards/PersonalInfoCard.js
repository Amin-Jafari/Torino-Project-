import { useState } from "react";

import PersonalInfoForm from "../forms/PersonalInfoForm";
import { formatPersianDate } from "@/utils/date";
import LoadingSpinner from "components/LoadingSpinner";

import Edit from "@/icons/Edit";

import styles from "./PersonalInfoCard.module.css";
import toast from "react-hot-toast";

function PersonalInfoCard({ user }) {
  const [isEditing, setIsEditing] = useState(false);

  const cancelHandler = () => {
    setIsEditing(false);
  };

  const successHandler = () => {
    setIsEditing(false);
    toast.success("تغییرات پروفایل با موفقیت انجام شد")
  };

  const getGenderLabel = (gender) => {
    if (gender === "male") return "مرد";
    if (gender === "female") return "زن";
    return "-";
  };

  if (!user) {
    return (
      <section className={styles.card}>
        <div className={styles.header}>
          <h3>اطلاعات شخصی </h3>
        </div>
        <div>
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>اطلاعات شخصی</h3>

        {!isEditing && (
          <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
            <Edit />
            ویرایش اطلاعات
          </button>
        )}
      </div>

      {!isEditing ? (
        <div className={styles.body}>
          <div className={styles.item}>
            <label>نام و نام خانوادگی</label>
            <p>
              {user?.firstName && user?.lastName
                ? `${user.firstName} ${user.lastName}`
                : "-"}
            </p>
          </div>

          <div className={styles.item}>
            <label>کدملی</label>
            <p>{user?.nationalCode || "-"}</p>
          </div>

          <div className={styles.item}>
            <label>جنسیت</label>
            <p>{getGenderLabel(user?.gender)}</p>
          </div>

          <div className={styles.item}>
            <label>تاریخ تولد</label>
            <p>{formatPersianDate(user?.birthDate)}</p>
          </div>
        </div>
      ) : (
        <div className={styles.editForm}>
          <PersonalInfoForm
            user={user}
            onCancel={cancelHandler}
            onSuccess={successHandler}
            submitText="تایید"
            showCancel={true}
          />
        </div>
      )}
    </section>
  );
}

export default PersonalInfoCard;
