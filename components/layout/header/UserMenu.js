"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import { removeUser, removeCookie } from "@/utils/cookie";
import Frame from "@/icons/Frame";
import ArrowDown from "@/icons/ArrowDown";

import styles from "./UserMenu.module.css";
import Logout from "@/icons/Logout";
import ProfileBold from "@/icons/ProfileBold";
import Profile from "@/icons/Profile";

function UserMenu({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logoutHandler = () => {
    removeUser();
    removeCookie("accessToken");
    removeCookie("refreshToken");
    setIsOpen(false);
    router.push("/");
     window.location.reload();
  };

  return (
    <div className={styles.userMenuWrapper} ref={menuRef}>
      <button
        className={styles.userMenuButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Frame />
        <span>{user.name || user.mobile || "کاربر"}</span>
        <ArrowDown className={isOpen ? styles.arrowUp : styles.arrowDown} />
      </button>

      {isOpen && (
        <div className={styles.userDropdown}>
          <ul className={styles.dropdownMenu}>
            <li>
              <Link href="/user/profile" onClick={() => setIsOpen(false)}>
                <ProfileBold />
                <span>{user.mobile || user.name || "کاربر"}</span>
              </Link>
            </li>
            <li>
              <Link href="/user/profile" onClick={() => setIsOpen(false)}>
                <Profile />
                اطلاعات حساب کاربری
              </Link>
            </li>
            <li className={styles.divider}></li>
            <li>
              <button className={styles.logoutBtn} onClick={logoutHandler}>
                <Logout />
                خروج از حساب کاربری
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
