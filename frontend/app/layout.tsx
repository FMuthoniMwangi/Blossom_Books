import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: {
    template: "%s | Blossom Books",
    default: "Blossom Books — Your Online Bookstore",
  },
  description:
    "Curated reads for bookworms, students and curious minds across Kenya. Pay with M-Pesa and get delivery countrywide.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        { /* Wrap everything in cart context so any page can access cart state */ }
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
