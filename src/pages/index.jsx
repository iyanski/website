import React from "react"
import Seo from "../components/seo"
import { imageMeta } from "../og/image-meta"
import PersonalWebsiteLayout from "./ian"

export const Head = () => (
  <>
    <Seo
      title="Turning business challenges into working technology"
      description="For leaders with a business challenge that technology should solve. From strategy to production, with numbers before and after."
      twitterCard="summary_large_image"
    />
    <meta name="theme-color" content="#0f172a" />
    <meta
      property="og:title"
      content="Ian Tusil: Turning business challenges into working technology"
    />
    <meta
      property="og:description"
      content="For leaders with a business challenge that technology should solve. From strategy to production, with numbers before and after."
    />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://iantusil.com" />
    {imageMeta(
      "/og/home.png",
      "Ian Tusil: Turning business challenges into working technology"
    )}
    <meta
      name="twitter:title"
      content="Turning business challenges into working technology"
    />
    <meta
      name="twitter:description"
      content="For leaders with a business challenge that technology should solve. From strategy to production, with numbers before and after."
    />
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Ian Tusil",
        description:
          "Technology leader, engineer, and product builder who takes ideas from strategy to production.",
        url: "https://iantusil.com",
        sameAs: [
          "https://www.linkedin.com/in/iyanski",
          "https://github.com/iyanski",
          "https://x.com/iyanski",
        ],
        jobTitle: "Systems & Automation Engineer",
        worksFor: { "@type": "Organization", name: "OrcaSoft" },
      })}
    </script>
  </>
)

export default PersonalWebsiteLayout
