"use client";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <p className={styles.footerText}>
          تم تنفيذ هذا الموقع بواسطة فريق أفاق برمجية لتقنية المعلومات
        </p>
      </div>
    </footer>
  );
}
