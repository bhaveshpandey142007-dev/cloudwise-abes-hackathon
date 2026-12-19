import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title:"CloudWise | ABES Cloud Advisor", description:"Cloud service model, cost and elasticity advisor" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
