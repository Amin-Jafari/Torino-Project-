import BurgerMenu from "@/icons/BurgerMenu";
import Login from "@/icons/Login";

import styles from "./Header.module.css";
import UserMenu from "./UserMenu";

function MobileNav({ onOpenDrawer, onOpenLogin, user }) {
  return (
    <header className={styles.mobileHeader}>
      <button className={styles.iconButton} onClick={onOpenDrawer}>
        <BurgerMenu />
      </button>

      {user ? (
        <UserMenu user={user} />
      ) : (
        <button className={styles.iconButton} onClick={onOpenLogin}>
          <Login />
        </button>
      )}
    </header>
  );
}

export default MobileNav;
