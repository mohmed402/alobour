"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { 
  FiPhone, 
  FiMail, 
  FiMapPin, 
  FiTwitter, 
  FiFacebook, 
  FiInstagram, 
  FiLinkedin,
  FiCheckCircle
} from "react-icons/fi";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: FiPhone,
      title: "الهاتف",
      details: ["+218 921001001", "+218 910001010"],
    },
    {
      icon: FiMail,
      title: "البريد الإلكتروني",
      details: ["info@alobour.com", "sales@alobour.com"],
    },
    {
      icon: FiMapPin,
      title: "العنوان",
      details: ["طرابلس، ليبيا"],
    },
  ];

  const socialLinks = [
    { name: "تويتر", icon: FiTwitter, url: "#" },
    { name: "فيسبوك", icon: FiFacebook, url: "#" },
    { name: "إنستغرام", icon: FiInstagram, url: "#" },
    { name: "لينكد إن", icon: FiLinkedin, url: "#" },
  ];

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>اتصل بنا</h1>
          <p className={styles.subtitle}>
            نحن هنا لمساعدتك. تواصل معنا لأي استفسار أو طلب
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>أرسل رسالة</h2>
            {submitted ? (
              <div className={styles.successMessage}>
                <div className={styles.successIcon}>
                  <FiCheckCircle />
                </div>
                <p>تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">الاسم</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">البريد الإلكتروني</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone">رقم الهاتف</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+218 92100100"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="subject">الموضوع</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="موضوع الرسالة"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">الرسالة</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="اكتب رسالتك هنا..."
                  ></textarea>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  إرسال الرسالة
                </button>
              </form>
            )}
          </div>

          <div className={styles.infoSection}>
            <h2 className={styles.sectionTitle}>معلومات الاتصال</h2>

            <div className={styles.contactInfo}>
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div
                    key={info.title}
                    className={styles.infoCard}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={styles.infoIcon}>
                      <IconComponent />
                    </div>
                    <h3 className={styles.infoTitle}>{info.title}</h3>
                    <div dir="ltr" className={styles.infoDetails}>
                      {info.details.map((detail, idx) => (
                        <p key={idx}>{detail}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.socialSection}>
              <h3 className={styles.socialTitle}>تابعنا على</h3>
              <div className={styles.socialLinks}>
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      className={styles.socialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={styles.socialIcon}>
                        <IconComponent />
                      </span>
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

