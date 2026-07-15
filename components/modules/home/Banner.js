import Image from "next/image";
import Link from "next/link";

import Call from "@/icons/Call";

import styles from "./Banner.module.css";

function Banner() {
  return (
    <section className={styles.container}>
      <div className={styles.rightSection}>
        <div className={styles.content}>
          <h2 className={styles.title}>
            خرید تلفنی از <span>تورینو</span>
          </h2>

          <p className={styles.subtitle}>به هرکجا که میخواهید!</p>
        </div>

        <Image
          src="/images/professional-cartoon-man.png"
          alt="Banner"
          width={260}
          height={220}
          priority
          className={styles.bannerImage}
        />
      </div>
      <div className={styles.leftSection}>
        <div className={styles.phoneWrapper}>
          <span>۰۲۱-۱۸۴۰</span> <Call />
        </div>

        <Link href="/contact-us" className={styles.link}>
          اطلاعات بیشتر
        </Link>
      </div>

    </section>
  );
}

export default Banner;
