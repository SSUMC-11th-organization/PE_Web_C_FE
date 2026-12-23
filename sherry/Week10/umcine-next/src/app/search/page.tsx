import { Suspense } from "react";
import { SearchPage } from "../../screens/movies/search-page";
export const metadata = {title:"영화 검색",description:"원하는 영화를 제목으로 검색하세요."};
export default function Page(){return <Suspense fallback={<p role="status">검색 화면을 준비하고 있어요.</p>}><SearchPage/></Suspense>;}
