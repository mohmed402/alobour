"use client";

import styles from "./page.module.css";
import { 
  FiTruck, 
  FiPackage, 
  FiShield, 
  FiZap, 
  FiDollarSign,
  FiPhone,
  FiCheckCircle,
  FiFileText,
  FiLock
} from "react-icons/fi";
import { HiOutlinePaperAirplane } from "react-icons/hi";
import { FaShip } from "react-icons/fa";

const processSteps = [
  {
    number: "01",
    title: "التشاور والاستشارة",
    description:
      "نبدأ بفهم احتياجاتك بدقة من خلال جلسة استشارية شاملة لتحديد أفضل المنتجات التي تناسب متطلباتك",
  },
  {
    number: "02",
    title: "اختيار المنتجات",
    description:
      "نقوم باختيار المنتجات من أفضل المصانع العالمية بناءً على معايير الجودة والسعر والموثوقية",
  },
  {
    number: "03",
    title: "التفاوض والشراء",
    description:
      "نفاوض على أفضل الأسعار ونتأكد من جميع الشروط والضمانات قبل إتمام عملية الشراء",
  },
  {
    number: "04",
    title: "الشحن والتخليص",
    description:
      "نتولى جميع إجراءات الشحن والتخليص الجمركي بسرعة وكفاءة عالية",
  },
  {
    number: "05",
    title: "التسليم والضمان",
    description:
      "نسلم المنتجات في الوقت المحدد مع ضمانات رسمية وخدمة ما بعد البيع",
  },
];

const shippingOptions = [
  {
    icon: FaShip,
    title: "الشحن البحري",
    description: "خيار اقتصادي للمنتجات الكبيرة والكميات الكبيرة",
    duration: "30-45 يوم",
  },
  {
    icon: HiOutlinePaperAirplane,
    title: "الشحن الجوي",
    description: "أسرع طريقة للتسليم للمنتجات العاجلة",
    duration: "7-14 يوم",
  },
  {
    icon: FiTruck,
    title: "الشحن البري",
    description: "حل متوازن بين السرعة والتكلفة للدول المجاورة",
    duration: "15-25 يوم",
  },
];

export default function Services() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>الخدمات</h1>
          <p className={styles.subtitle}>
            نقدم حلولاً متكاملة لاستيراد الأجهزة الإلكترونية والكهربائية
          </p>
        </div>

        <section className={styles.processSection}>
          <h2 className={styles.sectionTitle}>عملية الاستيراد</h2>
          <p className={styles.sectionDescription}>
            نتبع عملية منظمة وشفافة لضمان أفضل النتائج لعملائنا
          </p>

          <div className={styles.stepsContainer}>
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                className={styles.stepCard}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={styles.stepNumber}>{step.number}</div>
                <div className={styles.stepContent}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className={styles.stepConnector}></div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className={styles.shippingSection}>
          <h2 className={styles.sectionTitle}>خيارات الشحن والتسليم</h2>
          <p className={styles.sectionDescription}>
            نوفر خيارات شحن متنوعة تناسب احتياجاتك وميزانيتك
          </p>

          <div className={styles.shippingGrid}>
            {shippingOptions.map((option, index) => {
              const IconComponent = option.icon;
              return (
                <div
                  key={option.title}
                  className={styles.shippingCard}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.shippingIcon}>
                    <IconComponent />
                  </div>
                  <h3 className={styles.shippingTitle}>{option.title}</h3>
                  <p className={styles.shippingDescription}>
                    {option.description}
                  </p>
                  <div className={styles.shippingDuration}>
                    <span>مدة التوصيل:</span>
                    <strong>{option.duration}</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.featuresSection}>
          <h2 className={styles.sectionTitle}>مميزات خدماتنا</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiFileText />
              </div>
              <h3>إدارة كاملة</h3>
              <p>نتولى جميع الإجراءات من البداية حتى التسليم</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiLock />
              </div>
              <h3>أمان وموثوقية</h3>
              <p>ضمانات كاملة على جميع المنتجات والخدمات</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiZap />
              </div>
              <h3>سرعة التنفيذ</h3>
              <p>إجراءات سريعة وفعالة لتوفير الوقت</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiDollarSign />
              </div>
              <h3>أسعار شفافة</h3>
              <p>لا توجد تكاليف مخفية، كل شيء واضح من البداية</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiPhone />
              </div>
              <h3>دعم مستمر</h3>
              <p>فريق متاح على مدار الساعة لدعمك</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiCheckCircle />
              </div>
              <h3>ضمان الجودة</h3>
              <p>جميع المنتجات معتمدة ومختبرة قبل التسليم</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

