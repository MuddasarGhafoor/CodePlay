import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "CODEPLAY",
  description: "Personal Project and Blogs created by Muddasar Ali Ghafoor",
  keywords: [
    "Muddasar Ali Ghafoor",
    "Next.js Projects",
    "Website",
    "Portfolio Website",
    "Blog Website",
    "Blogs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <link rel="stylesheet" type='text/css' href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body className="body">
        <ScrollProgress />
        <Navbar />
        <div className="content">
          {children}
        </div>
        <ScrollToTop />
      </body>
    </html>
  );
}
