import { Inter } from "next/font/google";
import "./globals.css";
import BootSequence from "@/components/core/BootSequence";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CHRONATRACE | Forensic Intelligence OS",
  description: "Advanced forensic analysis and evidence correlation platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} selection:bg-forensic-accent/30 selection:text-black`}>
        <BootSequence>
          {children}
        </BootSequence>
      </body>
    </html>
  );
}
