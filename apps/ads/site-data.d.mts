export const siteUrl: string;
export const adsSubmissionFormPlaceholder: string;
export const adsSubmissionLayoutPlaceholder: string;
export const quoteServiceOptions: ReadonlyArray<readonly [string, string]>;
export function getPage(pathname: string): unknown;
export function getPageMetadata(pathname: string): {
  title: string;
  description: string;
  canonical: string;
  openGraph: {
    type: "website";
    siteName: string;
    title: string;
    description: string;
    url: string;
  };
};
export function getStaticRoutes(): string[];
export function getStructuredData(): Record<string, unknown>;
export function normalizePath(pathname: string): string;
export function renderHtml(pathname: string): string;
export function renderPageBody(pathname: string): string;
