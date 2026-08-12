import { findFilm } from "../../data";
import TitleClient from "./title-client";

export default async function TitlePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { slug } = await params;
  const { tab } = await searchParams;
  const initialTab=tab==="rights"?"Rights":tab==="chain"?"Chain of title":"Overview";
  return <TitleClient film={findFilm(slug)} initialTab={initialTab}/>;
}
