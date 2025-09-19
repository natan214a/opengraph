import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import React from 'react';
import { Header } from '../components/Header';

export const metadata: Metadata = {
  title: "Pare de Apostar – Retome o Controle",
  description:
    "Aprenda a controlar seus impulsos e pare de perder dinheiro com apostas. Método prático em 7 dias + ferramentas de apoio e comunidade.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.paredeapostar.com"),
  openGraph: {
    title: "Pare de Apostar – Retome o Controle",
    description:
      "Método prático em 7 dias para reduzir impulsos e recuperar sua liberdade financeira.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.paredeapostar.com",
    siteName: "Pare de Apostar",
    images: [
      {
        url: "/images/opengraph-default.webp",
        width: 1200,
        height: 630,
        alt: "Pare de Apostar – Recupere sua liberdade financeira",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pare de Apostar – Retome o Controle",
    description:
      "Método prático em 7 dias para reduzir impulsos e recuperar sua liberdade financeira.",
    images: ["/images/opengraph-default.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        {/* JSON-LD Schema.org */}
        <Script
          id="ld-json-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Pare de Apostar",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.paredeapostar.com",
              description:
                "Aprenda a controlar seus impulsos e pare de perder dinheiro com apostas. Curso e comunidade de apoio para quem quer retomar o controle financeiro e emocional.",
              inLanguage: "pt-BR",
              publisher: {
                "@type": "Organization",
                name: "Pare de Apostar",
                url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.paredeapostar.com",
                logo: {
                  "@type": "ImageObject",
                  url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.paredeapostar.com"}/images/logo.png`,
                },
              },
              potentialAction: {
                "@type": "SearchAction",
                target: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.paredeapostar.com"}/?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
