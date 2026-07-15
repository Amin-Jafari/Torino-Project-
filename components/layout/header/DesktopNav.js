import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

import styles from "./Header.module.css";
import Frame from "public/icons/Frame";

import UserMenu from "./UserMenu";

function DesktopNav({ onOpenLogin, isLoading, user }) {
  const router = useRouter();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/images/Torino.png"
            alt="Torino"
            width={146}
            height={44}
            priority
          />
        </Link>

        <nav className={styles.nav}>
          <ul className={styles.menu}>
            <li>
              <Link
                href="/"
                className={router.pathname === "/" ? styles.active : ""}
              >
                صفحه اصلی
              </Link>
            </li>

            <li>
              <Link
                href="/services"
                className={router.pathname === "/services" ? styles.active : ""}
              >
                خدمات گردشگری
              </Link>
            </li>

            <li>
              <Link
                href="/about-us"
                className={router.pathname === "/about-us" ? styles.active : ""}
              >
                درباره ما
              </Link>
            </li>

            <li>
              <Link
                href="/contact-us"
                className={
                  router.pathname === "/contact-us" ? styles.active : ""
                }
              >
                تماس با ما
              </Link>
            </li>
          </ul>
        </nav>

        {isLoading ? (
          <div className={styles.loginBtn} style={{ opacity: 0.5 }}>
            <Frame />
            <span>...</span>
          </div>
        ) : user ? (
          <UserMenu user={user} />
        ) : (
          <button className={styles.loginBtn} onClick={onOpenLogin}>
            <Frame />
            <span>ورود | ثبت نام</span>
          </button>
        )}
      </div>
    </header>
  );
}

export default DesktopNav;
