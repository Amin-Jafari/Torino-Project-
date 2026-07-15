import Image from "next/image";
import Link from "next/link";

import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.links}>
          <div className={styles.column}>
            <h3>تورینو</h3>

            <Link href="/about-us">درباره ما</Link>
            <Link href="/contact-us">تماس با ما</Link>
            <Link href="/">چرا تورینو</Link>
            <Link href="/">بیمه مسافرتی</Link>
          </div>

          <div className={styles.column}>
            <h3>خدمات مشتریان</h3>

            <Link href="/">پشتیبانی آنلاین</Link>
            <Link href="/">راهنمای خرید</Link>
            <Link href="/">راهنمای استرداد</Link>
            <Link href="/">پرسش و پاسخ</Link>
          </div>
        </div>

        <div className={styles.info}>
          <div className={styles.badges}>
            <Image
              src="/images/aira.png"
              alt=""
              width={68}
              height={74}
              style={{ height: "auto"}}
            />
            <Image
              src="/images/samandehi.png"
              alt=""
              width={67}
              height={74}
              style={{ height: "auto"}}
            />
            <Image
              src="/images/ecunion.png"
              alt=""
              width={68}
              height={74}
              style={{ height: "auto"}}
            />
            <Image
              src="/images/passenger-rights.png"
              alt=""
              width={71}
              height={74}
              style={{ height: "auto"}}

            />
            <Image
              src="/images/state-airline.png"
              alt=""
              width={78}
              height={74}
              style={{ height: "auto"}}

            />
          </div>

          <div className={styles.brand}>
            <Image
              src="/images/Torino.png"
              alt="Torino"
              width={146}
              height={44}
            />

            <div className={styles.phone}>
              <span>تلفن پشتیبانی</span>
              <span>۰۲۱-۸۵۷۴</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.copyRight}>
        کلیه حقوق این وب‌سایت متعلق به تورینو می‌باشد.
      </div>
    </footer>
  );
}

export default Footer;
