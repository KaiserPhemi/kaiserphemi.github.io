import { Helmet } from "react-helmet-async";

/**
 * Component for managing SEO metadata
 * @param param0 
 * @returns 
 */
export default function SEO({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const fullTitle = `${title} — OluwaPhemi`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta name="twitter:card" content="summary" />
    </Helmet>
  );
}
