const path = require(`path`)
const { writeOgImage } = require(`./src/og/og-image`)

// "/my-post/" becomes "/og/blog/my-post.png"
const postImagePath = slug => `/og/blog${slug.replace(/\/$/, ``)}.png`

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions
  const blogPostTemplate = path.resolve(`src/templates/blog-post.jsx`)

  const result = await graphql(`
    query {
      allMarkdownRemark {
        nodes {
          id
          fields {
            slug
          }
        }
      }
    }
  `)

  if (result.errors) {
    throw result.errors
  }

  result.data.allMarkdownRemark.nodes.forEach(node => {
    createPage({
      path: `/blog${node.fields.slug}`,
      component: blogPostTemplate,
      context: {
        id: node.id,
        ogImage: postImagePath(node.fields.slug),
      },
    })
  })
}

// Draws the image that search engines and social networks show for each page.
exports.onPostBuild = async ({ graphql, store }) => {
  const result = await graphql(`
    query {
      allMarkdownRemark {
        nodes {
          fields {
            slug
          }
          frontmatter {
            title
          }
        }
      }
    }
  `)

  if (result.errors) {
    throw result.errors
  }

  const images = [
    {
      path: `/og/home.png`,
      title: `Turning business challenges into working technology.`,
      label: `iantusil.com`,
    },
    {
      path: `/og/blog.png`,
      title: `Thoughts on systems, automation, and building things that work.`,
      label: `iantusil.com/blog`,
    },
    ...result.data.allMarkdownRemark.nodes.map(node => ({
      path: postImagePath(node.fields.slug),
      title: node.frontmatter.title,
      label: `iantusil.com/blog`,
    })),
  ]

  const publicDir = path.join(store.getState().program.directory, `public`)
  await Promise.all(
    images.map(({ path: imagePath, title, label }) =>
      writeOgImage(publicDir, imagePath, { title, label, seed: imagePath })
    )
  )
}
