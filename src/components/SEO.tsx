import { Helmet } from 'react-helmet-async';
import { SITE_NAME } from '@/src/constants/site';

interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
}

export default function SEO({ title, description, canonical }: SEOProps) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const defaultDescription = "משרד עורכי דין המתמחה בחדלות פירעון, הוצאה לפועל והסדרי חובות. ליווי מקצועי ואישי ליציאה לדרך כלכלית חדשה.";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="he_IL" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
    </Helmet>
  );
}
