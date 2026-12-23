import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--body" });
const head = Space_Grotesk({ subsets: ["latin"], variable: "--head" });

export const metadata = { title: "Pass It to 2027", description: "Leave a line for a stranger. Get one back." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${body.variable} ${head.variable}`}><body>{children}</body></html>;
}
