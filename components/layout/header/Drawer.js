import Link from "next/link";
import { useRouter } from "next/router";

import styles from "./Header.module.css";
import Cross from "@/icons/Cross";
import Home from "@/icons/Home";
import Airplane from "@/icons/myTour/Airplane";
import Volume from "@/icons/VolumeLow";
import Call from "@/icons/Call";

function Drawer({ open, onClose }) {
  const router = useRouter();

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.show : ""}`}
        onClick={onClose}
      />

      <aside className={`${styles.drawer} ${open ? styles.open : ""}`}>
        <div className={styles.drawerHeader}>
          <button className={styles.closeButton} onClick={onClose}>
            <Cross />
          </button>
        </div>

        <nav>
          <ul className={styles.drawerMenu}>
            <li>
              <Link
                href="/"
                className={router.pathname === "/" ? styles.active : ""}
                onClick={onClose}
              >
                <Home />
                صفحه اصلی
              </Link>
            </li>

            <li>
              <Link
                href="/services"
                className={router.pathname === "/services" ? styles.active : ""}
                onClick={onClose}
              >
                <Airplane />
                خدمات گردشگری
              </Link>
            </li>

            <li>
              <Link
                href="/about-us"
                className={router.pathname === "/about-us" ? styles.active : ""}
                onClick={onClose}
              >
                <Volume />
                درباره ما
              </Link>
            </li>

            <li>
              <Link
                href="/contact-us"
                className={
                  router.pathname === "/contact-us" ? styles.active : ""
                }
                onClick={onClose}
              >
                <Call />
                تماس با ما
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Drawer;
