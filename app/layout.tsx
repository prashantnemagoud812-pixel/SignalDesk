import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"SignalDesk — Discover what comes next",description:"An evidence-first discovery workspace.",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
