import "./globals.css";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export const metadata = {
  title: "ELintz Pvt. Ltd. | EV Mobility Platform",
  description: "Production-ready EV startup website for ELintz Pvt. Ltd."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
