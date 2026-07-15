import { useState } from "react";

import UserInfoForm from "../forms/UserInfoForm";
import LoadingSpinner from "components/LoadingSpinner";

import Edit from "@/icons/Edit";

import styles from "./UserInfoCard.module.css";

function UserInfoCard({ user }) {
  const [isEditing, setIsEditing] = useState(false);

  const cancelHandler = () => {
    setIsEditing(false);
  };

  const successHandler = () => {
    setIsEditing(false);
  };

  if (!user) {
    return (
      <section className={styles.card}>
        <div className={styles.header}>
          <p>اطلاعات حساب کاربری</p>
        </div>
        <div >
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <p>اطلاعات حساب کاربری</p>
      </div>
      
      {!isEditing ? (
        <div className={styles.body}>
          <div className={styles.field}>
            <label>شماره موبایل</label>
            <p>{user?.mobile || "-"}</p>
          </div>

          <div className={styles.field}>
            <label>ایمیل</label>
            <p>{user?.email || "-"}</p>
          </div>
           <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
          <Edit />
          افزودن
        </button>
        </div>
      ) : (
        <UserInfoForm
          user={user}
          onCancel={cancelHandler}
          onSuccess={successHandler}
        />
      )}
    </section>
  );
}

export default UserInfoCard;
