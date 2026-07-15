import { useState } from "react";

import BankInfoForm from "../forms/BankInfoForm";
import LoadingSpinner from "components/LoadingSpinner";

import Edit from "@/icons/Edit";
import styles from "./BankInfoCard.module.css";

function BankInfoCard({ user }) {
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
          <h3>اطلاعات حساب بانکی</h3>
        </div>
        <div>
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  const payment = user?.payment || {};

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>اطلاعات حساب بانکی</h3>

        {!isEditing && (
          <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
            <Edit />
            ویرایش اطلاعات
          </button>
        )}
      </div>

      {!isEditing ? (
        <div className={styles.body}>
          <div className={styles.field}>
            <label>شماره شبا</label>
            <p className={styles.fieldValue}>{payment?.shaba_code || "-"}</p>
          </div>

          <div className={styles.field}>
            <label>شماره کارت</label>
            <p className={styles.fieldValue}>
              {payment?.debitCard_code || "-"}
            </p>
          </div>
          <div className={styles.field}>
            <label>شماره حساب</label>
            <p className={styles.fieldValue}>
              {payment?.accountIdentifier || "-"}
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.editForm}>
          <BankInfoForm
            user={user}
            onCancel={cancelHandler}
            onSuccess={successHandler}
          />
        </div>
      )}
    </section>
  );
}

export default BankInfoCard;
