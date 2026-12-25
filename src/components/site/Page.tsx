import { useLayoutEffect, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { scrollToHash } from "@/lib/navigation";

interface Props {
  title: string;
  description?: string;
  /** The page's own path, for the canonical link. Leave out for pages search engines should skip. */
  path?: string;
  children: ReactNode;
}

/** Wraps every page: head tags and the <main> landmark. */
export function Page({ title, description, path, children }: Props) {
  useLayoutEffect(() => { scrollToHash("instant"); }, []);

  const url = path === undefined ? undefined : `https://craviont.com${path}`;
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        {description && <meta name="description" content={description} />}
        {description && <meta property="og:description" content={description} />}
        {url && <link rel="canonical" href={url} />}
        {url && <meta property="og:url" content={url} />}
        {!url && <meta name="robots" content="noindex" />}
      </Helmet>
      <main id="main" tabIndex={-1}>{children}</main>
    </>
  );
}
