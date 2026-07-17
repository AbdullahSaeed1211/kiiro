import "./globals.css";
import { anton, boldonse, interTight } from "./fonts";

export const metadata = {
  metadataBase: new URL("https://withkiiro.com"),
  title: {
    default: "Kiiro — Websites, sculpted to sell",
    template: "%s",
  },
  description:
    "Kiiro builds conversion-first websites with the craft of a studio and the speed of a freelancer. One flat fee. Brand, ads, and business setup under one roof.",
  openGraph: {
    type: "website",
    siteName: "Kiiro",
    images: ["/imagery/neo-classical-field.webp"],
  },
};

export const viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${boldonse.variable} ${interTight.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
