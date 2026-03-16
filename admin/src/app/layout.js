import { Poppins } from "next/font/google";
import "./globals.css";
import { BaseLayout } from "../components/BaseLayout";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata = {
  title: "Triada Admin",
  description: "Admin dashboard for Triada",
};

export default function RootLayout({ children }) {
  return (
    <html lang="el">
      <body className={poppins.className} suppressHydrationWarning={true}>
        <BaseLayout>{children}</BaseLayout>
      </body>
    </html>
  );
}
