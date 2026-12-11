import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";
import SocialLinks from "@/components/SocialLinks";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import NewPageAtTop from "@/components/NewPageAtTop";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  /* turns paths such as a project's cover into full links for share previews */
  metadataBase: new URL("https://codeplay-steel.vercel.app"),
  title: "CODEPLAY",
  description:
    "CodePlay is a growing collection of the major projects Muddasar Ali Ghafoor builds: full web and mobile apps, with machine learning and more on the way.",
  keywords: [
    "Muddasar Ali Ghafoor",
    "CodePlay",
    "Next.js Projects",
    "Web Development",
    "App Development",
    "Portfolio Website",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* the theme script sets data-theme before React loads, so the server and
       browser markup differ on purpose here */
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <link rel="stylesheet" type='text/css' href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body className="body">
        <NewPageAtTop />
        <ScrollProgress />
        <ThemeToggle />
        <Navbar />
        <div className="content">
          {children}
        </div>
        <SocialLinks />
        <ScrollToTop />
      </body>
    </html>
  );
}
