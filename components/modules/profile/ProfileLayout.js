import Link from "next/link";
import { useRouter } from "next/router";

import MyTour from "@/icons/MyTour";
import ProfileBold from "@/icons/ProfileBold";
import Transaction from "@/icons/Transaction";

import styles from "./ProfileLayout.module.css";

function ProfileLayout({ children }) {
  const router = useRouter();

  const menuItems = [
    {
      id: "profile",
      icon: <ProfileBold />,
      label: "پروفایل",
      href: "/user/profile",
    },
    {
      id: "tours",
      icon: <MyTour />,
      label: "تورهای من",
      href: "/user/tours",
    },
    {
      id: "transactions",
      icon: <Transaction />,
      label: "تراکنش ها",
      href: "/user/transactions",
    },
  ];

  const isActive = (href) => {
    if (href === "/user/profile") {
      return router.pathname === href;
    }
    return router.pathname === href;
  };

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`${styles.navItem} ${
                isActive(item.href) ? styles.active : ""
              }`}
            >
              <span className={styles.iconWrapper}>{item.icon}</span>
              <span className={styles.label}>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className={styles.content}>{children}</main>
    </div>
  );
}

export default ProfileLayout;