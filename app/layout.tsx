import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LuxeMarket | Premium Ecommerce",
  description: "Discover premium products for your lifestyle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
