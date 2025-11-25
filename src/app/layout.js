import "./globals.css";
import Navigation from "./components/Navigation";

export const metadata = {
  title: "العبور الجديد - استيراد الأجهزة الإلكترونية والكهربائية",
  description: "شركة العبور الجديد - متخصصون في استيراد الأجهزة الإلكترونية والكهربائية عالية الجودة",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
