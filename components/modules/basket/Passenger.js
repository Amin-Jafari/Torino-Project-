import { useUser } from "hooks/queries/useUser";
import LoadingSpinner from "components/LoadingSpinner";
import PersonalInfoForm from "../profile/forms/PersonalInfoForm";
import ProfileBold from "@/icons/ProfileBold";
import styles from "./Passenger.module.css";

function PassengerCard() {
  const { data, isLoading, isError } = useUser();

  const user = data?.data || data?.user || data;


  if (isLoading) {
    return (
      <section className={styles.card}>
        <LoadingSpinner />
      </section>
    );
  }

  if (isError) {
    return (
      <section className={styles.card}>
        <div className={styles.error}>
          <p>خطا در دریافت اطلاعات کاربر</p>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className={styles.card}>
        <div className={styles.error}>
          <p>اطلاعات کاربر یافت نشد.</p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>
        <ProfileBold /> مشخصات مسافر
      </h2>
      <PersonalInfoForm
        user={user}
        showCancel={false}
        readOnly={true} 
        hideButtons={true} 
      />
    </section>
  );
}

export default PassengerCard;