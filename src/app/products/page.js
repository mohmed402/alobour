"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { 
  FiZap, 
  FiHome, 
  FiSmartphone, 
  FiDroplet, 
  FiSettings, 
  FiMonitor,
  FiVideo,
  FiWind,
  FiCamera,
  FiBattery
} from "react-icons/fi";

const categories = [
  "الكل",
  "أجهزة كهربائية",
  "إلكترونيات",
  "أجهزة منزلية",
  "معدات صناعية",
];

const products = [

  {
    id: 3,
    name: "هاتف ذكي",
    category: "إلكترونيات",
    icon: FiSmartphone,
    description: "أحدث الهواتف الذكية بمواصفات عالية",
  },
  {
    id: 6,
    name: "شاشة LED",
    category: "إلكترونيات",
    icon: FiMonitor,
    description: "شاشة LED عالية الدقة بتقنية 4K",
  },
  {
    id: 7,
    name: "طائرة بدون طيار",
    category: "إلكترونيات",
    icon: FiCamera,
    description: "طائرة بدون طيار احترافية بكاميرا عالية الدقة وتقنيات متقدمة",
  },
  {
    id: 8,
    name: "كاميرا مراقبة",
    category: "إلكترونيات",
    icon: FiVideo,
    description: "نظام كاميرات مراقبة ذكي عالي الجودة",
  },
  {
    id: 9,
    name: "مكيف مركزي",
    category: "أجهزة كهربائية",
    icon: FiSettings,
    description: "نظام تكييف مركزي للمباني الكبيرة",
  },
  {
    id: 10,
    name: "شاحن وبطارية احتياطية",
    category: "إلكترونيات",
    icon: FiBattery,
    description: "شاحن وبطارية احتياطية عالية السعة للأجهزة الإلكترونية",
  },
];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "الكل" || product.category === selectedCategory;
    const matchesSearch =
      product.name.includes(searchQuery) ||
      product.description.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>المنتجات</h1>
          <p className={styles.subtitle}>
            تصفح مجموعتنا الواسعة من الأجهزة الإلكترونية والكهربائية عالية الجودة
          </p>
        </div>

        <div className={styles.filters}>
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.categories}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`${styles.categoryBtn} ${
                  selectedCategory === category ? styles.active : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.productsGrid}>
          {filteredProducts.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <div
                key={product.id}
                className={styles.productCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.productImage}>
                  <IconComponent />
                </div>
                <div className={styles.productInfo}>
                  <span className={styles.productCategory}>
                    {product.category}
                  </span>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productDescription}>{product.description}</p>
                  <button className={styles.productBtn}>عرض التفاصيل</button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className={styles.noResults}>
            <p>لم يتم العثور على منتجات</p>
          </div>
        )}
      </div>
    </main>
  );
}

