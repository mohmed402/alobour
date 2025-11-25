"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navigation.module.css";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          العبور الجديد
        </Link>
        <ul className={styles.menu}>
          <li>
            <Link
              href="/"
              className={pathname === "/" ? styles.active : ""}
            >
              الرئيسية
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              className={pathname === "/products" ? styles.active : ""}
            >
              المنتجات
            </Link>
          </li>
          <li>
            <Link
              href="/services"
              className={pathname === "/services" ? styles.active : ""}
            >
              الخدمات
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={pathname === "/about" ? styles.active : ""}
            >
              عن الشركة
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className={pathname === "/contact" ? styles.active : ""}
            >
              اتصل بنا
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

