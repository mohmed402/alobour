"use client";

import styles from "./page.module.css";
import { 
  FiTarget, 
  FiUsers, 
  FiZap, 
  FiAward
} from "react-icons/fi";
import { FaRocket, FaLightbulb } from "react-icons/fa";

const values = [
  {
    icon: FiTarget,
    title: "الجودة",
    description: "نلتزم بأعلى معايير الجودة في كل منتج نقدمه",
  },
  {
    icon: FiUsers,
    title: "الثقة",
    description: "بناء علاقات طويلة الأمد مبنية على الثقة والشفافية",
  },
  {
    icon: FiZap,
    title: "الكفاءة",
    description: "إجراءات سريعة وفعالة لتوفير الوقت والجهد",
  },
  {
    icon: FaLightbulb,
    title: "الابتكار",
    description: "نواكب أحدث التقنيات والابتكارات في السوق",
  },
];

const partners = [
  { name: "شركة التقنيات المتقدمة", country: "الصين" },
  { name: "مصنع الأجهزة الذكية", country: "ألمانيا" },
  { name: "شركة الإلكترونيات الحديثة", country: "اليابان" },
  { name: "مجموعة المعدات الصناعية", country: "كوريا الجنوبية" },
  { name: "شركة الأجهزة المنزلية", country: "تايوان" },
  { name: "مصنع الطاقة الكهربائية", country: "الولايات المتحدة" },
];

export default function About() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>عن الشركة</h1>
          <p className={styles.subtitle}>
            رحلة نجاح بدأت بالالتزام بالجودة والتميز
          </p>
        </div>

        <section className={styles.storySection}>
          <div className={styles.storyContent}>
            <h2 className={styles.sectionTitle}>قصتنا</h2>
            <div className={styles.storyText}>
              <p>
                تأسست شركة العبور الجديد بهدف توفير أفضل الأجهزة الإلكترونية
                والكهربائية في السوق المحلي. بدأنا رحلتنا بفريق صغير من
                المحترفين المتحمسين الذين يؤمنون بأهمية الجودة والموثوقية.
              </p>
              <p>
                على مر السنين، نمت شركتنا وأصبحت واحدة من الشركات الرائدة في
                مجال الاستيراد والتوزيع. نحن فخورون بعلاقاتنا القوية مع أفضل
                المصانع والشركات العالمية، مما يمكننا من تقديم منتجات عالية
                الجودة بأسعار تنافسية.
              </p>
              <p>
                اليوم، نخدم مئات العملاء من مختلف القطاعات، من الأفراد إلى
                الشركات الكبيرة، ونواصل التزامنا بتقديم أفضل الخدمات والحلول
                المتكاملة.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.missionVisionSection}>
          <div className={styles.missionCard}>
            <div className={styles.cardIcon}>
              <FiTarget />
            </div>
            <h2 className={styles.cardTitle}>رؤيتنا</h2>
            <p className={styles.cardText}>
              أن نكون الشركة الرائدة في مجال استيراد وتوزيع الأجهزة
              الإلكترونية والكهربائية في المنطقة، من خلال تقديم منتجات عالية
              الجودة وخدمات متميزة تلبي احتياجات عملائنا وتتجاوز توقعاتهم.
            </p>
          </div>

          <div className={styles.visionCard}>
            <div className={styles.cardIcon}>
              <FaRocket />
            </div>
            <h2 className={styles.cardTitle}>مهمتنا</h2>
            <p className={styles.cardText}>
              توفير أفضل الأجهزة الإلكترونية والكهربائية من مصادر موثوقة
              عالمياً، مع ضمان الجودة والكفاءة في كل منتج نقدمه. نهدف إلى بناء
              شراكات طويلة الأمد مع عملائنا من خلال الشفافية والالتزام
              والتميز في الخدمة.
            </p>
          </div>
        </section>

        <section className={styles.valuesSection}>
          <h2 className={styles.sectionTitle}>قيمنا</h2>
          <p className={styles.sectionDescription}>
            القيم التي نؤمن بها ونتعامل بها في كل ما نقوم به
          </p>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={value.title}
                  className={styles.valueCard}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.valueIcon}>
                    <IconComponent />
                  </div>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueDescription}>{value.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.partnersSection}>
          <h2 className={styles.sectionTitle}>شركاؤنا</h2>
          <p className={styles.sectionDescription}>
            نفتخر بشراكاتنا مع أفضل المصانع والشركات العالمية
          </p>
          <div className={styles.partnersGrid}>
            {partners.map((partner, index) => (
              <div
                key={partner.name}
                className={styles.partnerCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.partnerName}>{partner.name}</div>
                <div className={styles.partnerCountry}>{partner.country}</div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.achievementsSection}>
          <h2 className={styles.sectionTitle}>إنجازاتنا</h2>
          <div className={styles.achievementsGrid}>
            <div className={styles.achievementCard}>
              <div className={styles.achievementNumber}>500+</div>
              <div className={styles.achievementLabel}>عميل راضٍ</div>
            </div>
            <div className={styles.achievementCard}>
              <div className={styles.achievementNumber}>1000+</div>
              <div className={styles.achievementLabel}>منتج مستورد</div>
            </div>
            <div className={styles.achievementCard}>
              <div className={styles.achievementNumber}>15+</div>
              <div className={styles.achievementLabel}>دولة شريكة</div>
            </div>
            <div className={styles.achievementCard}>
              <div className={styles.achievementNumber}>10+</div>
              <div className={styles.achievementLabel}>سنوات خبرة</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

