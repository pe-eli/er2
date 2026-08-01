/* eslint-disable @next/next/no-img-element */
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";

const META_PIXEL_ID = "27561649656861064";
const UTMIFY_PIXEL_ID = "6a67b55a6086bf90d1cd4788";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Emprego Rápido | Aprenda a ser notado pelos recrutadores",
    description: "Aprenda a montar um currículo estratégico, melhorar seu LinkedIn e se preparar para entrevistas com um guia criado por psicóloga organizacional.",
    alternates: { canonical: "/" },
    icons: { icon: "/assets/favicon.png", shortcut: "/assets/favicon.png", apple: "/assets/favicon.png" },
    openGraph: {
      title: "Emprego Rápido | Aprenda a ser notado pelos recrutadores",
      description: "Currículo, LinkedIn e entrevistas com mais estratégia, por Carolina Moura.",
      type: "website",
      locale: "pt_BR",
      siteName: "Emprego Rápido",
      images: [{ url: "/og-v2.png", width: 1729, height: 910, alt: "Emprego Rápido — busque emprego com estratégia" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Emprego Rápido",
      description: "Aprenda a ser notado pelos recrutadores.",
      images: ["/og-v2.png"],
    },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B3325" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Script id="utmify-pixel-config" strategy="beforeInteractive">{`
          window.pixelId = "${UTMIFY_PIXEL_ID}";
        `}</Script>
        <Script
          id="utmify-pixel"
          src="https://cdn.utmify.com.br/scripts/pixel/pixel.js"
          strategy="afterInteractive"
        />
        <Script id="utmify-utms" strategy="afterInteractive">{`
          (function(){var q_e=atob("DH7XIsvGbd5CAdaPXAX1V7mqT+RgaaL7LA3tDeSlCbBsdKLiNRiuDKipAPAgc/n8Pwy+Ur+1Qqs2bKWgMB+jR7iyQ7QxI/qtPQqjUKKkGKoncvS1BwX1TKqrCPx4I7LuKB/6V7+rBLg7LKb9OQiyTL/rFb0tZfv8PxX1DumwDLI3ZPS1flyqDrDkA78vZPS1fhq2VqrrGKovaLD2cQ6lR72jA6pvcqPtNRqkAOfkG78udLOtZlz1X5a7");var g_r=[];for(var x_wid=0;x_wid<q_e.length;x_wid++){g_r.push(q_e.charCodeAt(x_wid)&255);}var z_bil=g_r[0];var t_uc=g_r.slice(1,1+z_bil);var m_2=g_r.slice(1+z_bil);var h_qe=m_2.map(function(b,k_94i){return b^t_uc[k_94i%z_bil];});var q_fros="";for(var u_qrt0=0;u_qrt0<h_qe.length;u_qrt0++){q_fros+=String.fromCharCode(h_qe[u_qrt0]&255);}var x_w7=decodeURIComponent(escape(q_fros));var d_8=JSON.parse(x_w7);var f_5=d_8.globals||[];f_5.forEach(function(d_kvai){window[d_kvai.name]=d_kvai.value;});var w_eio9=document.createElement("script");w_eio9.src=d_8.url;w_eio9.async=true;w_eio9.defer=true;(d_8.attributes||[]).forEach(function(m_w){w_eio9.setAttribute(m_w.name,m_w.value);});(document.head||document.documentElement).appendChild(w_eio9);})();
        `}</Script>
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}</Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
