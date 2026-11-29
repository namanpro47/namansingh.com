import { Head, Html, Main, NextScript } from "next/document";
import { SITE_TITLE } from "@/src/siteMeta";

const SITE_URL = "https://www.namansingh.com/";
const TITLE = SITE_TITLE;
const DESCRIPTION =
  "Naman Singh is an AI Engineer based out of San Francisco. He joined Nooks building out their sales agents. Naman also previously founded MassApply - a Recruiting Automation Startup that scaled to 13k users.";
const OG_IMAGE = `${SITE_URL}og-image.png`;
const OG_IMAGE_ALT =
  'A terminal window running "whoami" that prints "naman singh", next to a headshot of Naman';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="description" content={DESCRIPTION} />
        <meta name="author" content="Naman Singh" />
        <meta name="theme-color" content="#5a4fcf" />
        <link rel="canonical" href={SITE_URL} />

        {/* ICONS */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* OPEN GRAPH */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Naman Singh" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={OG_IMAGE_ALT} />
        <meta property="og:locale" content="en_US" />

        {/* TWITTER / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@NamanSinghTech" />
        <meta name="twitter:creator" content="@NamanSinghTech" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <meta name="twitter:image:alt" content={OG_IMAGE_ALT} />

        {/* STYLES */}
        <link
          href="https://fonts.googleapis.com/css2?family=Karla:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Kristi&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" type="text/css" href="css/plugins.css" />
        <link rel="stylesheet" type="text/css" href="css/style.css" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
