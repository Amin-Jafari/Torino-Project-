import Image from "next/image";
import Link from "next/link";
import styles from "./ServerError.module.css";

function ServerError() {
  return (
    <div className={styles.container}>
      <div className={styles.text}>
        <h1>اتصال با سرور برقرار نیست!</h1>
        <p>لطفاً بعداً دوباره امتحان کنید.</p>

        <Link href="/" className={styles.button}>
          بازگشت به صفحه اصلی
        </Link>
      </div>

      <div className={styles.imageWrapper}>
        <Image
          src="/images/Error Lamp Robot.png"
          width={555}
          height={555}
          alt="Server Error"
          className={styles.photo}
          priority
        />
      </div>
    </div>
  );
}
export default ServerError;
