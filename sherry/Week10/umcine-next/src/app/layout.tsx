import type { Metadata } from "next";
import Header from "../components/layout/header";
import Providers from "./providers";
import "../index.css";
export const metadata: Metadata = { title: {default:"UMCine | 영화",template:"%s | UMCine"},description:"영화를 검색하고 상세 정보를 확인하세요.",openGraph:{title:"UMCine",description:"영화를 검색하고 상세 정보를 확인하세요."} };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ko"><body className="min-h-screen bg-[#f5f6f8] text-gray-900"><Header/><Providers>{children}</Providers><footer className="border-t border-gray-200 bg-white px-6 py-6 text-center text-xs text-gray-500">This product uses the TMDB API but is not endorsed or certified by TMDB.</footer></body></html>;
}
