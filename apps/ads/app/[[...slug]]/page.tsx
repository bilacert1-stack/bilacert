import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdsQuoteForm from "../forms/AdsQuoteForm";
import {
  adsSubmissionFormPlaceholder,
  adsSubmissionLayoutPlaceholder,
  getPageMetadata,
  getStaticRoutes,
  normalizePath,
  quoteServiceOptions,
  renderPageBody,
} from "../../site-data.mjs";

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
  const pageBody = renderPageBody(route);

  if (route === "/request-a-quote/") {
    const mainOpenTag = "<main id='main'>";
    const mainStart = pageBody.indexOf(mainOpenTag);
    const contentStart = mainStart + mainOpenTag.length;
    const mainEnd = pageBody.indexOf("</main>", contentStart);
    if (mainStart < 0 || mainEnd < contentStart) notFound();

    const headerMarkup = pageBody.slice(0, mainStart);
    const mainContent = pageBody.slice(contentStart, mainEnd);
    const footerMarkup = pageBody.slice(mainEnd + "</main>".length);
    const layoutStart = mainContent.indexOf(adsSubmissionLayoutPlaceholder);
    const formStart = mainContent.indexOf(
      adsSubmissionFormPlaceholder,
      layoutStart + adsSubmissionLayoutPlaceholder.length,
    );
    if (layoutStart < 0 || formStart < 0) notFound();

    const introMarkup = mainContent.slice(0, layoutStart);
    const enquiryDetails = mainContent.slice(
      layoutStart + adsSubmissionLayoutPlaceholder.length,
      formStart,
    );
    const layoutEnd = mainContent.slice(
      formStart + adsSubmissionFormPlaceholder.length,
    );
    if (layoutEnd.trim() !== "</div></section>") notFound();

    return (
      <>
        <div dangerouslySetInnerHTML={{ __html: headerMarkup }} />
        <main id="main">
          <div dangerouslySetInnerHTML={{ __html: introMarkup }} />
          <section className="section">
            <div className="container quote-layout">
              <div dangerouslySetInnerHTML={{ __html: enquiryDetails }} />
              <AdsQuoteForm serviceOptions={quoteServiceOptions} />
            </div>
          </section>
        </main>
        <div dangerouslySetInnerHTML={{ __html: footerMarkup }} />
      </>
    );
  }

  return <div dangerouslySetInnerHTML={{ __html: pageBody }} />;
}
