# Components

Lightweight notes for components that need context beyond their source. Copy lives in `lib/data.ts` (mirrored in `sitetext.yml`); components read from `siteContent`.

## Shared

| Component | Used on | Notes |
| --- | --- | --- |
| `components/Navbar.tsx` | all pages | Reads `siteContent.navigation` (typed `NavItem[]`). The item with `cta: true` renders as the orange button. |
| `components/Footer.tsx` | all pages | Quick links also come from `siteContent.navigation`. |
| `components/sections/HeroSection.tsx` | home | One static photo (`/assets/hero/2-together.png`) under a navy tint; all-caps headline split per sentence (second line orange), subline, single CTA, scroll cue to `#clients`. Copy from `siteContent.hero`. |
| `components/sections/PrimaryCTASection.tsx` | end of every page | "Start with a conversation." Copy from `siteContent.primaryCTA`. |
| `components/sections/ClientsSection.tsx` | Craig Stuart profile | Card-style client carousel. The home page uses the lighter `home/LogoStrip` instead. |

## Home (`components/sections/home/`)

| Component | Notes |
| --- | --- |
| `LogoStrip` | Greyscale logo marquee. Uses `public/assets/clients/strip/<name>.png` (trimmed, normalised to equal visual weight, 128px tall). Add a processed copy there for any new client logo. |
| `SignsTeaser` | The five sign titles from `siteContent.fiveSigns`, linking to `/signs-your-team-needs-coaching`. |
| `ServicesTeaser` | Three core services from `siteContent.homePage.services`, linking to `/services`. |
| `Steps` | "How it works" from `siteContent.process`. Has `id="process"` for the hero's "See how it works" link. |
| `FeaturedQuote` | One quote from `siteContent.successOutcomes`, linking to `/about#testimonials`. |

## About (`components/sections/about/`)

`AboutIntro` (page `h1`), `Approach` (how we work + accreditation logos), `ClientStories` (all testimonials, `id="testimonials"`). Copy from `siteContent.aboutPage` and `siteContent.testimonials`.

## Signs (`components/sections/signs/`)

`SignsArticle` renders the `/signs-your-team-needs-coaching` page: navy header with `h1`, then one row per sign (`siteContent.fiveSigns`).

## Coach pages

`CoachHero` and `Coach2TextColumnSection` are **locked** (see `AGENTS.md`). `Coach3Card` and `CoachCTA` support the individual coach profile pages.

## Kept for upcoming work

- `ContactFormSection`: reusable contact form; not wired to email yet.
- `SubscribeSection`: email capture; candidate for the lead magnet once delivery is automated.
- `2ColumnLImageRTextCards` (locked) and `ThreeRowTTextM3CardsBText`: not currently used on any page.
