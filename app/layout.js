import "./globals.css";
import { anton, boldonse, interTight } from "./fonts";

export const metadata = {
  metadataBase: new URL("https://withkiiro.com"),
  title: {
    default: "Kiiro — The open-source CRM your AI agents can work in",
    template: "%s",
  },
  description:
    "Kiiro is an open-source CRM and project workspace for service teams, with a built-in MCP gateway for AI agents.",
  openGraph: {
    type: "website",
    siteName: "Kiiro",
    images: ["/product/dashboard.webp?v=2"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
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
