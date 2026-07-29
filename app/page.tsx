import { SalesPage } from "./components/SalesPage";
import { salesConfig } from "../lib/sales-config";

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: salesConfig.product.name,
  description: salesConfig.product.promise,
  image: "/capa.png",
  brand: { "@type": "Brand", name: salesConfig.creator.name },
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    price: salesConfig.product.price.toFixed(2),
    availability: "https://schema.org/InStock",
    url: salesConfig.product.checkoutUrl,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: salesConfig.faq.map(({ question: name, answer: text }) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

export default function Home() {
  return <>
    <SalesPage />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  </>;
}
