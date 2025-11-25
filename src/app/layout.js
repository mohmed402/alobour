import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

export const metadata = {
  title: "العبور الجديد - استيراد الأجهزة الإلكترونية والكهربائية",
  description:
    "شركة العبور الجديد - متخصصون في استيراد الأجهزة الإلكترونية والكهربائية عالية الجودة",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
