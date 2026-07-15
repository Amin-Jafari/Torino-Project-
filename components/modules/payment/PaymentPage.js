import { useRouter } from "next/router";
import Link from "next/link";
import styles from "./paymentPage.module.css";
import Tick from "@/icons/Tick";
import Cross from "@/icons/Cross";

function PaymentPage() {
  const router = useRouter();

  if (router.query.status === "failed") {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={`${styles.icon} ${styles.failedIcon}`}><Cross/></div>
          <h2 className={styles.failed}>پرداخت شما با شکست مواجه شد</h2>
          <Link href="/" className={`${styles.backLink} ${styles.failedLink}`}>
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={`${styles.icon} ${styles.successIcon}`}><Tick/></div>
        <h2 className={styles.success}>پرداخت شما با موفقیت انجام شد</h2>
        <Link href="/user/tours" className={styles.backLink}>
          مشاهده تور های من
        </Link>
      </div>
    </div>
  );
}

export default PaymentPage;