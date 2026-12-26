import type {Metadata} from "next";
import "./globals.css";
import profile from "../content/profile.json";
const origin=(process.env.NEXT_PUBLIC_SITE_URL||process.env.RENDER_EXTERNAL_URL)?.replace(/\/$/,"");
const title="Md Rabby Hasan — AI & Software Development";
const description="Final-year CSE undergraduate, AI and computer vision enthusiast, full-stack developer and AI Innovation Hackathon 2026 finalist.";
export const metadata:Metadata={...(origin?{metadataBase:new URL(origin),alternates:{canonical:"/"}}:{}),title,description,authors:[{name:profile.name}],icons:{icon:"/images/icon.png"},openGraph:{title,description,type:"website",siteName:profile.name,...(origin?{url:origin}:{}),images:[{url:"/images/og.png",width:1200,height:630,alt:"Md Rabby Hasan — AI & Software Development"}]},twitter:{card:"summary_large_image",title,description,images:["/images/og.png"]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><a className="skip-link" href="#top">Skip to content</a>{children}</body></html>}
