import Image from "next/image";
import Link from "next/link";
import styles from "../styles/NotFound.module.css";

function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.text}>
        <h1>صفحه مورد نظـر یافت نشد!</h1>
        <Link href="/" className={styles.button}>
          بازگشت به صفحه اصلی
        </Link>
      </div>

      <Image
        src="/images/Error TV.png"
        width={555}
        height={555}
        alt="error-photo"
        className={styles.photo}
      />
    </div>
  );
}

export default NotFound;
