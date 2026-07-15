// modules/basket/BasketCard.js
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import { useCheckout } from "hooks/mutations/useCheckout";
import { calculateDuration } from "@/utils/date";
import styles from "./BasketCard.module.css";

function BasketCard({ basket }) {
  const router = useRouter();
  const { checkout, isPending } = useCheckout();

  if (!basket) return null;

  const duration =
    basket.duration || calculateDuration(basket.startDate, basket.endDate);

  const handleFinalCheckout = () => {
    if (!basket.user) {
      toast.error("اطلاعات کاربر یافت نشد. لطفا مجدداً وارد شوید.");
      router.push("/");
      return;
    }

    const fullName =
      `${basket.user.firstName} ${basket.user.lastName || ""}`.trim();
    const userData = {
      fullName: fullName,
      firstName: basket.user.firstName,
      lastName: basket.user.lastName || "",
      nationalCode: basket.user.nationalCode,
      gender: basket.user.gender || "",
      birthDate: basket.user.birthDate || "",
    };

    checkout(userData);
  };

  return (
    <section className={styles.card}>
      <div className={styles.content}>
        <div className={styles.tourInfo}>
          <h2 className={styles.title}>{basket.title || "تور"}</h2>
          <p className={styles.duration}>{duration}</p>
        </div>
        <div className={styles.price}>
          <span className={styles.priceLabel}>قیمت نهایی</span>
          <span className={styles.priceAmount}>
            {(basket.price || 0).toLocaleString("fa-IR")}{" "}
            <span className={styles.priceCurrency}>تومان</span>
          </span>
        </div>

        <button
          className={styles.checkoutBtn}
          onClick={handleFinalCheckout}
          disabled={isPending}
        >
          {isPending ? "در حال ثبت..." : "ثبت و خرید نهایی"}
        </button>
      </div>
    </section>
  );
}

export default BasketCard;
