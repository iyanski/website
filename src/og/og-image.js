/**
 * Generates the 1200x630 image that search engines and social networks show
 * for a page. Runs at build time only (see gatsby-node.js).
 */
const fs = require("fs")
const path = require("path")
const crypto = require("crypto")
const sharp = require("sharp")
const satori = require("satori").default

const WIDTH = 1200
const HEIGHT = 630
const PADDING = 72

const COLORS = {
  title: "#09090b", // zinc-950
  muted: "#71717a", // zinc-500
  dot: "#d4d4d8", // zinc-300
  line: "#18181b", // zinc-900
  accent: "#10b981", // emerald-500
}

const font = (weight, subset) => ({
  name: subset === "latin" ? "Figtree" : "Figtree Ext",
  weight,
  style: "normal",
  data: fs.readFileSync(
    require.resolve(
      `@fontsource/figtree/files/figtree-${subset}-${weight}-normal.woff`
    )
  ),
})

let fonts
const loadFonts = () =>
  (fonts = fonts || [
    font(600, "latin"),
    font(700, "latin"),
    font(600, "latin-ext"),
    font(700, "latin-ext"),
  ])

const h = (type, style, children) => ({
  type,
  props: { style: { display: "flex", ...style }, children },
})

const titleSize = title => {
  if (title.length <= 40) return 76
  if (title.length <= 65) return 64
  return 56
}

/**
 * Draws one path through a grid of dots. The seed picks the route, so every
 * page gets its own drawing and keeps it from one build to the next.
 */
const motif = seed => {
  const bytes = crypto.createHash("sha256").update(seed).digest()
  const columns = 5
  const rows = 7
  const gap = 64
  const pad = 16
  const at = (column, row) => [pad + column * gap, pad + row * gap]

  const dots = []
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const [cx, cy] = at(column, row)
      dots.push(`<circle cx="${cx}" cy="${cy}" r="3.5" fill="${COLORS.dot}"/>`)
    }
  }

  // Go up one row at a time, and move sideways to a new column on each row.
  const points = []
  let column = bytes[0] % columns
  for (let row = rows - 1; row >= 0; row--) {
    points.push(at(column, row))
    const next = (column + 1 + (bytes[rows - row] % (columns - 1))) % columns
    if (row > 0) {
      points.push(at(next, row))
      column = next
    }
  }

  const [startX, startY] = points[0]
  const [endX, endY] = points[points.length - 1]
  const width = pad * 2 + (columns - 1) * gap
  const height = pad * 2 + (rows - 1) * gap

  return {
    width,
    height,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      ${dots.join("")}
      <polyline points="${points
        .map(p => p.join(","))
        .join(" ")}" fill="none" stroke="${
      COLORS.line
    }" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${startX}" cy="${startY}" r="9" fill="${COLORS.line}"/>
      <circle cx="${endX}" cy="${endY}" r="13" fill="${COLORS.accent}"/>
    </svg>`,
  }
}

const renderOgImage = async ({ title, label, seed }) => {
  const drawing = motif(seed)
  const small = { fontSize: 24, fontWeight: 600, color: COLORS.muted }

  const svg = await satori(
    h(
      "div",
      {
        width: WIDTH,
        height: HEIGHT,
        boxSizing: "border-box",
        padding: PADDING,
        alignItems: "center",
        backgroundColor: "#ffffff",
        fontFamily: "Figtree, Figtree Ext",
      },
      [
        h(
          "div",
          {
            width: 700,
            height: HEIGHT - PADDING * 2,
            flexDirection: "column",
            justifyContent: "space-between",
          },
          [
            h(
              "div",
              { ...small, color: COLORS.title, letterSpacing: "0.2em" },
              "IAN TUSIL"
            ),
            h(
              "div",
              {
                fontSize: titleSize(title),
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: COLORS.title,
              },
              title
            ),
            h("div", small, label),
          ]
        ),
      ]
    ),
    { width: WIDTH, height: HEIGHT, fonts: loadFonts() }
  )

  return sharp(Buffer.from(svg))
    .composite([
      {
        input: Buffer.from(drawing.svg),
        left: WIDTH - PADDING - drawing.width,
        top: Math.round((HEIGHT - drawing.height) / 2),
      },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

const writeOgImage = async (publicDir, imagePath, options) => {
  const file = path.join(publicDir, imagePath)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, await renderOgImage(options))
}

module.exports = { writeOgImage }
