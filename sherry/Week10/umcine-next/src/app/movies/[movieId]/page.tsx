import { MovieDetailPage } from "../../../screens/movies/movie-detail-page";
export const metadata = {title:"영화 상세",description:"영화의 줄거리, 개봉일, 장르와 상영 시간을 확인하세요."};
export default async function Page({params}:{params:Promise<{movieId:string}>}){const {movieId}=await params;return <MovieDetailPage movieId={movieId}/>;}
