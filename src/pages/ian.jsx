import React from "react"
import { Link, graphql, useStaticQuery } from "gatsby"
import Header from "../components/header"
import mulatThumb from "../images/mulat.jpg"
import placecheckThumb from "../images/placecheck.jpg"
import statscentralThumb from "../images/statscentral.jpg"
import cesafiThumb from "../images/cesafi.jpg"
import ucsaThumb from "../images/ucsa.jpg"
import walkthroughThumb from "../images/walkthrough.jpg"

const EMAIL_URL = "mailto:hello@iantusil.com"

// Opens an email until there is a booking page. Replace with its link.
const BOOK_A_CALL_URL = `${EMAIL_URL}?subject=${encodeURIComponent(
  "Book a call"
)}`

function FadeIn({ children, className = "", direction, delay }) {
  return <div className={className}>{children}</div>
}

const cardAccents = [
  "from-zinc-900 to-zinc-700",
  "from-emerald-700 to-zinc-800",
  "from-zinc-800 to-zinc-500",
]

export default function PersonalWebsiteLayout() {
  const { allMarkdownRemark } = useStaticQuery(graphql`
    query LatestPosts {
      allMarkdownRemark(sort: { frontmatter: { date: DESC } }, limit: 3) {
        nodes {
          id
          excerpt(pruneLength: 140)
          timeToRead
          fields {
            slug
          }
          frontmatter {
            title
            description
            date(formatString: "MMM D, YYYY")
          }
        }
      }
    }
  `)

  const posts = allMarkdownRemark.nodes

  const projects = [
    {
      type: "Company",
      title: "StatsCentral",
      category: "Sports Data / SaaS Platform",
      summary:
        "Leagues lose hours to spreadsheets and chasing teams. StatsCentral runs fixtures, rosters, payments, and live stream overlays from one platform, for 750+ teams and 7,500+ members across 22 sports.",
      image: statscentralThumb,
      imagePosition: "object-top",
      url: "https://statscentral.ph",
    },
    {
      type: "Open Source",
      title: "Mulat",
      category: "Education / Free Lessons",
      summary:
        "Children need lessons without a fee or an account in the way. Mulat gives Filipino children free lessons and practice exams, Kindergarten to Grade 6, in English, Filipino, and Cebuano.",
      image: mulatThumb,
      url: "https://mulat.ph",
    },
    {
      type: "Open Source",
      title: "PlaceCheck",
      category: "Civic Tech / Open Data",
      summary:
        "Checking an area before you move means digging through scattered public data. PlaceCheck puts schools, transport, flood risk, and more in one report for any address in the Philippines.",
      image: placecheckThumb,
      url: "https://placecheck.bettergov.ph",
    },
    {
      type: "Open Source",
      title: "Walkthrough",
      category: "Developer Tools / Video Automation",
      summary:
        "Tutorial videos take time to record and go stale when the product changes. Walkthrough turns a feature brief into a narrated, captioned video of your running web app, with sensitive fields redacted.",
      image: walkthroughThumb,
      url: "https://exiscosoft.github.io/walkthrough/",
    },
    {
      type: "Client",
      title: "CESAFI",
      category: "Collegiate Sports / League Website",
      summary:
        "Fans of 14 school sports need one place to follow the season. The official site of the Cebu Schools Athletic Foundation brings together live scores, schedules, standings, athlete profiles, and highlights.",
      image: cesafiThumb,
      url: "https://cesafi.ph",
    },
    {
      type: "Client",
      title: "UCSA",
      category: "Grassroots Sports / League Website",
      summary:
        "A new league needs one place that teams and fans can trust. The official site of United Collegiate and Schools Athletics covers schedules, standings, stats, and news for its 14U, 18U, and 23U basketball divisions.",
      image: ucsaThumb,
      url: "https://ucsa.ph",
    },
  ]

  const selectedWork = [
    { type: "Company", label: "Sports technology" },
    { type: "Open Source", label: "Open-source products" },
    { type: "Client", label: "Client work" },
  ].map(group => ({
    ...group,
    projects: projects.filter(project => project.type === group.type),
  }))

  const services = [
    {
      title: "Strategy",
      text: "You see what a problem costs today in hours, errors, and delays, and whether AI or software is worth the investment. Sometimes the answer is no.",
    },
    {
      title: "Build",
      text: "Your team gets a working system inside the tools they already use. Your people approve the decisions that matter.",
    },
    {
      title: "Production",
      text: "Your system stays in daily use. You get a monthly report against the starting numbers, and when something breaks, I fix it.",
    },
  ]

  const values = [
    {
      step: "01",
      title: "Start with the business result",
      text: "We agree on the number that should move before anything gets built.",
    },
    {
      step: "02",
      title: "Fit the operation you have",
      text: "New technology connects to the systems and people you already have.",
    },
    {
      step: "03",
      title: "Prove it before you scale",
      text: "One team uses it first. You decide whether to expand based on what changed.",
    },
    {
      step: "04",
      title: "Build it to last",
      text: "You get a clear, maintainable system that can grow without starting over.",
    },
  ]

  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <Header />

      <main id="home">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,0,0,0.04),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(0,0,0,0.05),_transparent_28%)]" />
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12 lg:px-8 lg:py-32">
            <FadeIn
              className="relative lg:col-span-7"
              direction="up"
              delay={100}
            >
              <div className="mb-6 inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600">
                Technology Leader · Engineer · Product Builder
              </div>
              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-6xl">
                Turning business challenges into working technology.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
                I help business leaders find where AI and software create value,
                then design, build, and run the systems that deliver it.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={BOOK_A_CALL_URL}
                  className="rounded-full bg-zinc-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                  {" "}
                  Book a call
                </a>
                <a
                  href="#work"
                  className="rounded-full border border-zinc-300 px-6 py-3 text-center text-sm font-medium text-zinc-900 transition hover:border-zinc-900"
                >
                  {" "}
                  Explore my work
                </a>
              </div>
            </FadeIn>

            <FadeIn
              className="relative lg:col-span-5"
              direction="up"
              delay={300}
            >
              <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-6 shadow-sm">
                <div className="rounded-[1.5rem] border border-zinc-200 bg-white p-6">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <div>
                      <p className="text-sm font-medium text-zinc-500">
                        Selected work
                      </p>
                      <p className="mt-1 text-lg font-semibold text-zinc-950">
                        Strategy to production
                      </p>
                    </div>
                    <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  </div>

                  <ul className="divide-y divide-zinc-100 pt-2">
                    {selectedWork.map(group => (
                      <li key={group.type} className="py-5 last:pb-0">
                        <p className="flex flex-wrap gap-x-5 gap-y-2">
                          {group.projects.map(project => (
                            <a
                              key={project.title}
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-1 text-base font-semibold text-zinc-950 transition hover:text-zinc-500"
                            >
                              {project.title}
                              <span
                                aria-hidden="true"
                                className="ml-1 font-normal text-zinc-400"
                              >
                                ↗
                              </span>
                            </a>
                          ))}
                        </p>
                        <p className="mt-1 text-sm text-zinc-500">
                          {group.label}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Tag line strip */}
        <section className="border-y border-zinc-200 bg-zinc-50/60">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 md:grid-cols-3 lg:px-8">
            {[
              "The strategy is clear, but nothing has shipped",
              "The AI pilot looked good, then stalled",
              "No one can show what the technology is worth",
            ].map((item, i) => (
              <FadeIn key={item} direction="up" delay={i * 100}>
                <div className="text-sm font-medium text-zinc-600">{item}</div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <FadeIn direction="up">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Services
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
                One technology lead, from strategy to production.
              </h2>
              <p className="mt-6 text-base leading-8 text-zinc-600">
                Plans stall when one group advises and another builds. You get
                one person who answers for both, starting with one part of the
                business and the number it should move.
              </p>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((service, i) => (
              <FadeIn key={service.title} direction="up" delay={i * 100}>
                <div className="h-full rounded-[1.75rem] border border-zinc-200 p-7">
                  <h3 className="text-xl font-semibold text-zinc-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {service.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn direction="up">
            <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="max-w-xl text-sm leading-7 text-zinc-600">
                Launching a product for your own customers? The same three steps
                apply.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={BOOK_A_CALL_URL}
                  className="rounded-full bg-zinc-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                  Book a call
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-zinc-300 px-6 py-3 text-center text-sm font-medium text-zinc-900 transition hover:border-zinc-900"
                >
                  Contact me
                </a>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Work */}
        <section id="work" className="bg-zinc-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
            <FadeIn direction="up">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Selected work
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                  Each one started as a problem. Each one is live today.
                </h2>
              </div>
            </FadeIn>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => {
                const Card = project.url ? "a" : "div"
                const linkProps = project.url
                  ? {
                      href: project.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {}
                return (
                  <FadeIn
                    key={`${project.title}-${index}`}
                    direction="up"
                    delay={index * 150}
                  >
                    <Card
                      {...linkProps}
                      className={`group flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-white/5 p-7 ${
                        project.url
                          ? "transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/10"
                          : ""
                      }`}
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} website`}
                          loading="lazy"
                          className={`mb-8 h-44 w-full rounded-[1.25rem] border border-white/10 object-cover ${
                            project.imagePosition || "object-left-top"
                          }`}
                        />
                      ) : (
                        <div className="mb-8 flex h-44 items-center justify-center rounded-[1.25rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/0">
                          <span className="text-5xl font-semibold tracking-tight text-white/25">
                            {project.title.slice(0, 1)}
                          </span>
                        </div>
                      )}
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                        {project.category}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold">
                        {project.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-zinc-300">
                        {project.summary}
                      </p>
                      {project.url && (
                        <span className="mt-6 inline-flex text-sm font-medium text-white transition group-hover:text-zinc-300">
                          Visit {new URL(project.url).hostname} →
                        </span>
                      )}
                    </Card>
                  </FadeIn>
                )
              })}
            </div>
          </div>
        </section>

        {/* Approach */}
        <section id="approach" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4" direction="left">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Approach
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
                How a challenge becomes working technology.
              </h2>
            </FadeIn>

            <div className="grid gap-6 lg:col-span-8 md:grid-cols-2">
              {values.map((item, i) => (
                <FadeIn key={item.step} direction="up" delay={i * 100}>
                  <div className="rounded-[1.75rem] border border-zinc-200 p-7">
                    <div className="text-sm font-semibold text-zinc-400">
                      {item.step}
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-600">
                      {item.text}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-zinc-200">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12 lg:px-8">
            <FadeIn className="lg:col-span-4" direction="left" delay={0}>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
                About
              </p>
            </FadeIn>
            <FadeIn className="lg:col-span-8" direction="right" delay={150}>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
                You work with a technology leader who ships.
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-600">
                I'm Ian Tusil, an engineer and product builder. I have taken
                products from idea to daily use for sports leagues, education,
                public data, and software teams. You get that same path for your
                business: a clear decision on what to build, a system your
                people use, and someone who stays to improve it.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="border-t border-zinc-200">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
            <FadeIn direction="up">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    Writing
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
                    Notes for leaders on technology that holds up in production.
                  </h2>
                </div>
                <Link
                  to="/blog"
                  className="shrink-0 self-start rounded-full md:self-auto border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:border-zinc-900"
                >
                  All articles →
                </Link>
              </div>
            </FadeIn>

            {posts.length === 0 ? (
              <p className="mt-14 text-zinc-500">No posts yet.</p>
            ) : (
              <div className="mt-14 grid gap-6 md:grid-cols-3">
                {posts.map((post, i) => (
                  <FadeIn key={post.id} direction="up" delay={i * 120}>
                    <Link
                      to={`/blog${post.fields.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <div
                        className={`relative h-40 bg-gradient-to-br ${
                          cardAccents[i % cardAccents.length]
                        }`}
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),_transparent_60%)]" />
                        <span className="absolute bottom-4 left-5 rounded-full bg-white/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                          Article
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-7">
                        <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                          <time>{post.frontmatter.date}</time>
                          <span aria-hidden="true">·</span>
                          <span>{post.timeToRead} min read</span>
                        </div>
                        <h3 className="mt-3 text-lg font-semibold leading-snug text-zinc-950 transition group-hover:text-zinc-600">
                          {post.frontmatter.title}
                        </h3>
                        <p className="mt-3 line-clamp-4 text-sm leading-7 text-zinc-600">
                          {post.frontmatter.description || post.excerpt}
                        </p>
                        <span className="mt-6 inline-flex text-sm font-medium text-zinc-900 transition group-hover:text-zinc-500">
                          Read more →
                        </span>
                      </div>
                    </Link>
                  </FadeIn>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <FadeIn direction="up">
            <div className="rounded-[2rem] bg-zinc-950 px-8 py-14 text-white md:px-12">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Contact
              </p>
              <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
                    Which business challenge comes first?
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
                    Tell me which part of the business costs you the most time
                    or money. On a call, we can work out whether technology can
                    fix it and what to do first.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={BOOK_A_CALL_URL}
                    className="rounded-full bg-white px-6 py-3 text-center text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
                  >
                    Book a call
                  </a>
                  <a
                    href={EMAIL_URL}
                    className="rounded-full border border-white/20 px-6 py-3 text-center text-sm font-medium text-white transition hover:border-white"
                  >
                    Email me
                  </a>
                  <a
                    href="https://www.linkedin.com/in/iyanski/"
                    className="rounded-full border border-white/20 px-6 py-3 text-center text-sm font-medium text-white transition hover:border-white"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>
    </div>
  )
}
