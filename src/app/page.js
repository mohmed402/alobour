"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";
import { 
  FiZap, 
  FiGlobe, 
  FiCheckCircle, 
  FiDollarSign, 
  FiTruck, 
  FiTool,
  FiCpu,
  FiHome,
  FiSettings,
  FiPackage,
  FiTrendingUp,
  FiUsers,
  FiAward,
  FiClock,
  FiShield
} from "react-icons/fi";
import { HiOutlineLightningBolt, HiOutlineOfficeBuilding } from "react-icons/hi";
import Link from "next/link";

export default function Home() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    // Create animated background lines
    const container = backgroundRef.current;
    if (!container) return;

    const lines = [];
    const glowSegments = [];
    
    // Create lines with varying visibility
    for (let i = 0; i < 25; i++) {
      const line = document.createElement("div");
      line.className = styles.animatedLine;
      line.style.left = `${Math.random() * 100}%`;
      line.style.height = `${150 + Math.random() * 300}px`;
      line.style.animationDelay = `${Math.random() * 20}s`;
      line.style.animationDuration = `${15 + Math.random() * 10}s`;
      
      // Make some lines more visible (30% chance)
      if (Math.random() > 0.7) {
        line.style.opacity = "0.25";
        line.classList.add(styles.moreVisible);
      } else {
        line.style.opacity = "0.1";
      }
      
      container.appendChild(line);
      lines.push(line);
      
      // Create glow segments for scroll effect
      if (Math.random() > 0.5) {
        const glow = document.createElement("div");
        glow.className = styles.glowSegment;
        glow.style.left = line.style.left;
        glow.style.width = "2px";
        glow.style.height = `${30 + Math.random() * 50}px`;
        glow.style.opacity = "0";
        container.appendChild(glow);
        glowSegments.push({
          element: glow,
          baseLeft: parseFloat(line.style.left),
          speed: 0.5 + Math.random() * 0.5
        });
      }
    }

    // Scroll effect for glow segments
    let ticking = false;

    const updateGlow = () => {
      const scrollY = window.scrollY;
      const viewportCenter = scrollY + window.innerHeight / 2;
      
      glowSegments.forEach((glow, index) => {
        // Create a pattern where glows appear at different scroll positions
        const scrollOffset = scrollY * glow.speed;
        const glowPosition = (index * 300 + scrollOffset) % (window.innerHeight * 3);
        const glowTop = scrollY + glowPosition;
        const glowHeight = parseFloat(glow.element.style.height);
        const glowCenter = glowTop + glowHeight / 2;
        
        // Calculate distance from viewport center
        const distanceFromCenter = Math.abs(glowCenter - viewportCenter);
        const maxDistance = window.innerHeight * 0.8;
        
        // Calculate opacity based on proximity to viewport center
        let opacity = 0;
        if (distanceFromCenter < maxDistance) {
          opacity = Math.max(0, 0.9 * (1 - distanceFromCenter / maxDistance));
          opacity = Math.pow(opacity, 1.5); // Smooth falloff
        }
        
        glow.element.style.top = `${glowTop}px`;
        glow.element.style.opacity = opacity.toString();
        glow.element.style.transform = `scaleY(${0.8 + opacity * 0.4})`;
      });
      
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateGlow);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateGlow(); // Initial call

    return () => {
      lines.forEach((line) => line.remove());
      glowSegments.forEach((glow) => glow.element.remove());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
      <main className={styles.main}>
      <div ref={backgroundRef} className={styles.animatedBg}></div>
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              العبور الجديد
            </h1>
            <p className={styles.heroSubtitle}>
              متخصصون في استيراد الأجهزة الإلكترونية والكهربائية عالية الجودة
            </p>
            <p className={styles.heroDescription}>
              نقدم حلولاً متكاملة لاستيراد أحدث الأجهزة من أفضل المصانع العالمية، 
              مع ضمان الجودة والكفاءة في كل منتج نقدمه. خبرة تزيد عن 10 سنوات في 
              مجال الاستيراد والتوزيع تجعلنا شريكك المثالي في نجاح أعمالك.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/products" className={styles.primaryBtn}>
                تصفح المنتجات
              </Link>
              <Link href="/contact" className={styles.secondaryBtn}>
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className={styles.overview}>
        <div className={styles.container}>
          <div className={styles.overviewContent}>
            <div className={styles.overviewText}>
              <h2 className={styles.sectionTitle}>من نحن</h2>
              <p className={styles.overviewDescription}>
                شركة العبور الجديد هي شركة رائدة في مجال استيراد وتوزيع الأجهزة 
                الإلكترونية والكهربائية في ليبيا. تأسست الشركة 
                بهدف توفير أفضل المنتجات التقنية من مصادر موثوقة عالمياً، مع التركيز 
                على الجودة والموثوقية والخدمة المتميزة.
              </p>
              <p className={styles.overviewDescription}>
                نحن نتعامل مع أكثر من 50 مصنعاً وشركة عالمية من مختلف أنحاء العالم، 
                مما يمكننا من تقديم مجموعة واسعة من المنتجات بأسعار تنافسية. فريقنا 
                المختص يضمن اختيار أفضل المنتجات التي تلبي احتياجات عملائنا وتتجاوز 
                توقعاتهم.
              </p>
              <Link href="/about" className={styles.learnMoreBtn}>
                اعرف المزيد عنا
              </Link>
            </div>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <FiUsers className={styles.statIcon} />
                <div className={styles.statNumber}>500+</div>
                <div className={styles.statLabel}>عميل راضٍ</div>
              </div>
              <div className={styles.statCard}>
                <FiPackage className={styles.statIcon} />
                <div className={styles.statNumber}>1000+</div>
                <div className={styles.statLabel}>منتج مستورد</div>
              </div>
              <div className={styles.statCard}>
                <FiGlobe className={styles.statIcon} />
                <div className={styles.statNumber}>15+</div>
                <div className={styles.statLabel}>دولة شريكة</div>
              </div>
              <div className={styles.statCard}>
                <FiAward className={styles.statIcon} />
                <div className={styles.statNumber}>10+</div>
                <div className={styles.statLabel}>سنوات خبرة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>خدماتنا</h2>
          <p className={styles.sectionSubtitle}>
            نقدم مجموعة شاملة من الخدمات المتخصصة في مجال الاستيراد والتوزيع
          </p>
          
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FiPackage />
              </div>
              <h3>استيراد الأجهزة</h3>
              <p>
                نستورد الأجهزة الإلكترونية والكهربائية من أفضل المصانع العالمية 
                مع ضمان الجودة والموثوقية. نتعامل مع أكثر من 50 مصنعاً معتمداً 
                من مختلف أنحاء العالم.
              </p>
            </div>
            
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FiTruck />
              </div>
              <h3>الشحن والتوصيل</h3>
              <p>
                نقدم حلول شحن متكاملة تشمل الشحن البحري والجوي والبري. نضمن 
                وصول منتجاتك بأمان وسرعة مع إدارة كاملة لجميع إجراءات التخليص 
                الجمركي.
              </p>
            </div>
            
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FiShield />
              </div>
              <h3>ضمان الجودة</h3>
              <p>
                جميع منتجاتنا معتمدة ومختبرة قبل التسليم. نقدم ضمانات رسمية من 
                المصانع الأصلية مع خدمة صيانة احترافية لضمان رضا عملائنا.
              </p>
            </div>
            
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FiTool />
              </div>
              <h3>خدمة ما بعد البيع</h3>
              <p>
                فريق دعم فني متخصص متاح على مدار الساعة لمساعدتك. نقدم خدمات 
                الصيانة والإصلاح مع قطع الغيار الأصلية لضمان استمرارية عمل أجهزتك.
              </p>
            </div>
            
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FiTrendingUp />
              </div>
              <h3>استشارات تقنية</h3>
              <p>
                نقدم استشارات مجانية لمساعدتك في اختيار أفضل المنتجات التي تناسب 
                احتياجاتك وميزانيتك. خبرتنا الواسعة تضمن حصولك على أفضل الحلول.
              </p>
            </div>
            
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <HiOutlineOfficeBuilding />
              </div>
              <h3>حلول الشركات</h3>
              <p>
                نقدم حلولاً مخصصة للشركات والمؤسسات الكبيرة مع عروض أسعار خاصة 
                وخطط دفع مرنة. نتعامل مع المشاريع الكبيرة والصغيرة بنفس الاحترافية.
              </p>
            </div>
          </div>
          
          <div className={styles.servicesCta}>
            <Link href="/services" className={styles.servicesBtn}>
              اكتشف المزيد من الخدمات
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className={styles.highlights}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>نقاط قوتنا</h2>
          <p className={styles.sectionSubtitle}>
            ما يميزنا في السوق يجعلنا الخيار الأمثل لعملائنا
          </p>
          
          <div className={styles.highlightsGrid}>
            <div className={styles.highlightCard}>
              <div className={styles.icon}>
                <FiCpu />
              </div>
              <h3>أنواع الأجهزة</h3>
              <p>
                نستورد مجموعة واسعة من الأجهزة تشمل الأجهزة الكهربائية، الإلكترونيات، 
                الأجهزة المنزلية، والمعدات الصناعية. نغطي جميع احتياجاتك من منتج واحد.
              </p>
            </div>
            
            <div className={styles.highlightCard}>
              <div className={styles.icon}>
                <FiGlobe />
              </div>
              <h3>شراكات عالمية</h3>
              <p>
                تعاون استراتيجي مع أفضل المصانع والشركات من الصين، ألمانيا، اليابان، 
                كوريا، الولايات المتحدة، وتايوان. علاقات قوية تضمن أفضل الأسعار والجودة.
              </p>
            </div>
            
            {/* <div className={styles.highlightCard}>
              <div className={styles.icon}>
                <FiCheckCircle />
              </div>
              <h3>ضمان الجودة</h3>
              <p>
                جميع منتجاتنا معتمدة من هيئات الجودة الدولية ومضمونة بضمانات رسمية. 
                نختبر كل منتج قبل التسليم لضمان الجودة والموثوقية.
              </p>
            </div> */}
            
            <div className={styles.highlightCard}>
              <div className={styles.icon}>
                <FiDollarSign />
              </div>
              <h3>أسعار تنافسية</h3>
              <p>
                علاقاتنا المباشرة مع المصانع تمكننا من تقديم أفضل الأسعار في السوق. 
                لا توجد وسطاء، مما يعني توفير أكبر لعملائنا.
              </p>
            </div>
          
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className={styles.categories}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>فئات المنتجات</h2>
          <p className={styles.sectionSubtitle}>
            نقدم منتجات متنوعة تغطي جميع احتياجاتك
          </p>
          
          <div className={styles.categoriesGrid}>
            <div className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <FiZap />
              </div>
              <h3>أجهزة كهربائية</h3>
              <p>
                مكيفات هواء، مولدات كهربائية، أجهزة التكييف المركزي، وأنظمة الطاقة 
                الشمسية. منتجات عالية الكفاءة وموفرة للطاقة.
              </p>
              <Link href="/products?category=أجهزة كهربائية" className={styles.categoryLink}>
                تصفح الفئة
              </Link>
            </div>
            
            <div className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <FiCpu />
              </div>
              <h3>إلكترونيات</h3>
              <p>
                هواتف ذكية، أجهزة لوحية، شاشات LED وOLED، كاميرات مراقبة، وأنظمة 
                صوتية. أحدث التقنيات من أفضل العلامات التجارية.
              </p>
              <Link href="/products?category=إلكترونيات" className={styles.categoryLink}>
                تصفح الفئة
              </Link>
            </div>
            
            <div className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <FiHome />
              </div>
              <h3>أجهزة منزلية</h3>
              <p>
                ثلاجات، غسالات، أفران، أجهزة طبخ، ومكانس كهربائية. أجهزة ذكية 
                تجعل حياتك أسهل وأكثر راحة.
              </p>
              <Link href="/products?category=أجهزة منزلية" className={styles.categoryLink}>
                تصفح الفئة
              </Link>
            </div>
            
            <div className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <FiSettings />
              </div>
              <h3>معدات صناعية</h3>
              <p>
                معدات تصنيع، أجهزة قياس، أنظمة تحكم صناعية، ومعدات أتمتة. حلول 
                متكاملة للمصانع والمنشآت الصناعية.
              </p>
              <Link href="/products?category=معدات صناعية" className={styles.categoryLink}>
                تصفح الفئة
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section className={styles.countries}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>دول الشراكة</h2>
          <p className={styles.sectionSubtitle}>
            نتعاون مع مصانع وشركات رائدة من مختلف أنحاء العالم
          </p>
          <div className={styles.countriesGrid}>
            <div className={styles.countryCard}>
              <FiGlobe className={styles.countryIcon} />
              <div className={styles.countryName}>الصين</div>
              <div className={styles.countryDesc}>أكبر شريك تجاري</div>
            </div>
            <div className={styles.countryCard}>
              <FiGlobe className={styles.countryIcon} />
              <div className={styles.countryName}>ألمانيا</div>
              <div className={styles.countryDesc}>جودة ألمانية</div>
            </div>
            <div className={styles.countryCard}>
              <FiGlobe className={styles.countryIcon} />
              <div className={styles.countryName}>اليابان</div>
              <div className={styles.countryDesc}>تقنيات متقدمة</div>
            </div>
            <div className={styles.countryCard}>
              <FiGlobe className={styles.countryIcon} />
              <div className={styles.countryName}>كوريا الجنوبية</div>
              <div className={styles.countryDesc}>ابتكارات حديثة</div>
            </div>
            <div className={styles.countryCard}>
              <FiGlobe className={styles.countryIcon} />
              <div className={styles.countryName}>الولايات المتحدة</div>
              <div className={styles.countryDesc}>تقنيات رائدة</div>
            </div>
            <div className={styles.countryCard}>
              <FiGlobe className={styles.countryIcon} />
              <div className={styles.countryName}>تايوان</div>
              <div className={styles.countryDesc}>إلكترونيات متطورة</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={styles.whyChoose}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>لماذا تختارنا؟</h2>
          <div className={styles.whyGrid}>
            <div className={styles.whyCard}>
              <HiOutlineLightningBolt className={styles.whyIcon} />
              <h3>سرعة التنفيذ</h3>
              <p>
                إجراءات سريعة وفعالة. نضمن معالجة طلباتك في أقصر وقت ممكن مع 
                الحفاظ على أعلى معايير الجودة.
              </p>
            </div>
            <div className={styles.whyCard}>
              <FiShield className={styles.whyIcon} />
              <h3>الموثوقية</h3>
              <p>
                أكثر من 10 سنوات من الخبرة في السوق. آلاف العملاء الراضين يشهدون 
                بجودة خدماتنا وموثوقيتنا.
              </p>
            </div>
            <div className={styles.whyCard}>
              <FiClock className={styles.whyIcon} />
              <h3>دعم مستمر</h3>
              <p>
                فريق دعم متاح على مدار الساعة. نحن معك في كل خطوة من رحلة الشراء 
                وحتى ما بعد البيع.
              </p>
            </div>
            <div className={styles.whyCard}>
              <FiAward className={styles.whyIcon} />
              <h3>الجودة المضمونة</h3>
              <p>
                جميع منتجاتنا معتمدة ومختبرة. نقدم ضمانات رسمية من المصانع الأصلية 
                لضمان رضاك التام.
              </p>
            </div>
          </div>
        </div>
      </section>
      </main>
  );
}
