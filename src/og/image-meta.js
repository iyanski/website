import * as React from "react"

const SITE_URL = "https://iantusil.com"

export const imageUrl = path => `${SITE_URL}${path}`

/**
 * Tags that give a page its preview image. Returns an array, not a component,
 * because react-helmet only accepts plain tags as children.
 */
export const imageMeta = (path, alt) => [
  // Lets Google show the full-size image in search and Discover.
  <meta key="robots" name="robots" content="max-image-preview:large" />,
  <meta key="og:image" property="og:image" content={imageUrl(path)} />,
  <meta key="og:image:type" property="og:image:type" content="image/png" />,
  <meta key="og:image:width" property="og:image:width" content="1200" />,
  <meta key="og:image:height" property="og:image:height" content="630" />,
  <meta key="og:image:alt" property="og:image:alt" content={alt} />,
  <meta key="twitter:image" name="twitter:image" content={imageUrl(path)} />,
  <meta key="twitter:image:alt" name="twitter:image:alt" content={alt} />,
]
