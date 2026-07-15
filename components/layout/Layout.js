import { useState } from "react";

import Header from "./header/Header";
import Footer from "./footer/Footer";

import LoginModal from "@/modules/modals/LoginModal";

import styles from "./Layout.module.css";

function Layout({ children }) {
  
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className={styles.layout}>
      <Header
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      <main className={styles.main}>
        {children}
      </main>

      <Footer />

      <LoginModal
        open={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </div>
  );
}

export default Layout;