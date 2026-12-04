import Script from "next/script";

export const GTM_ID = "GTM-5NDG85R";
export const HUBSPOT_SRC = "https://js-na2.hs-scripts.com/46362123.js";

/** Google Tag Manager plus the gtag() stub. Place inside <head> of a root layout. */
export function GoogleTagManager() {
  return (
    <Script id="gtm" strategy="beforeInteractive">{`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
`}</Script>
  );
}

/** GTM fallback for visitors without JavaScript. First thing inside <body>. */
export function GoogleTagManagerNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}

/** HubSpot tracking code. */
export function HubSpot() {
  return <Script id="hs-script-loader" src={HUBSPOT_SRC} strategy="afterInteractive" />;
}
