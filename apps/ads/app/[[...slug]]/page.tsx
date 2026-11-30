import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageMetadata, getStaticRoutes, normalizePath, renderPageBody } from "../../site-data.mjs";

type PageProps = { params: Promise<{ slug?: string[] }> };

function routeFromSegments(slug?: string[]) {
  return normalizePath(slug?.join("/") || "/");
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticRoutes().map((route) => ({ slug: route === "/" ? [] : route.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = routeFromSegments(slug);
  const page = getPageMetadata(route);
  return { title: page.title, description: page.description, alternates: { canonical: page.canonical }, openGraph: page.openGraph };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const route = routeFromSegments(slug);
  if (!getStaticRoutes().includes(route)) notFound();
  return <div dangerouslySetInnerHTML={{ __html: renderPageBody(route) }} />;
}
