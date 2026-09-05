# DESIGN.md

# Rizki Kudeng — Portfolio Design Specification

## 1. Purpose

This document defines the visual direction, information architecture, interaction principles, and UI requirements for the redesign of the Rizki Kudeng personal portfolio.

The goal is not to create a visually impressive generic developer portfolio.

The goal is to communicate, quickly and clearly:

> Who Rizki is, what he builds, what engineering problems he solves, and why his work is credible.

The portfolio should position Rizki as a **Full Stack Developer / Software Engineer who builds real-world software systems**, rather than simply presenting a list of technologies.

---

# 2. Design Philosophy

## Core Principles

The interface must be:

* technical
* modern
* professional
* minimal
* intentional
* readable
* slightly experimental
* performance-conscious

The visual language should communicate engineering quality.

Avoid designs that feel:

* template-like
* overly corporate
* excessively colorful
* overly futuristic
* crypto/web3-like
* overloaded with gradients
* overloaded with glass effects
* AI-generated
* visually noisy

---

# 3. Primary Design Direction

## Concept

### "Engineering Portfolio / Digital Workshop"

The website should feel like entering a developer's workspace.

The visual language should combine:

* strong typography
* editorial layouts
* subtle technical details
* restrained glass surfaces
* monochrome / neutral foundations
* carefully selected accent color
* structured grids
* subtle motion

The interface should not depend on decorative effects to look good.

If all animation and blur effects are disabled, the layout should still look professional.

---

# 4. Information Architecture

The primary page should follow this hierarchy:

```text
Navigation
    ↓
Hero
    ↓
Engineering Snapshot
    ↓
Selected Work
    ↓
Experience
    ↓
Technical Capabilities
    ↓
About
    ↓
Contact
    ↓
Footer
```

The exact sections may be implemented as separate components.

Recommended component structure:

```text
Navbar
HeroSection
EngineeringSnapshot
ProjectsSection
ExperienceSection
CapabilitiesSection
AboutSection
ContactSection
Footer
```

---

# 5. Navigation

## Purpose

Navigation should provide orientation without occupying excessive screen space.

## Requirements

Desktop:

```text
[RIZKI / KUDENG]       ABOUT  WORK  EXPERIENCE  CONTACT       EN | ID
```

Mobile:

```text
[RIZKI]                                      [MENU]
```

The navigation should remain visually lightweight.

Do not use a huge glass container.

A subtle translucent or blurred background is acceptable when the navigation becomes sticky.

---

# 6. Hero Section

The hero is the most important section.

It must immediately communicate:

1. name
2. role
3. engineering positioning
4. primary actions

## Recommended Structure

```text
--------------------------------------------------

HELLO, I'M RIZKI KUDENG

FULL STACK
DEVELOPER.

I build reliable web applications and
software systems that solve real-world
business problems.

[ VIEW MY WORK ]   [ GITHUB ]

                    [Profile image / visual]
--------------------------------------------------
```

The exact copy may be refined during implementation.

Avoid:

> Welcome to my portfolio website!

This communicates almost no professional value.

Prefer a concise engineering-oriented statement.

---

# 7. Hero Typography

The hero role/title should be visually dominant.

Recommended hierarchy:

```text
Eyebrow
small / uppercase / tracked

Name
medium-large

Role
very large

Description
medium

Actions
compact buttons
```

The role should be one of the strongest visual elements on the page.

Avoid excessive font-size on mobile.

---

# 8. Profile Image

The existing:

```text
/public/IMG_7257.jpg
```

may be reused.

Do not force the image into a circular avatar if the new composition benefits from a different treatment.

Possible treatments:

* rounded portrait
* editorial crop
* asymmetric card
* framed image
* subtle grayscale treatment
* image with technical metadata

The image should support the hero rather than dominate it.

---

# 9. Engineering Snapshot

Add a short section immediately after the hero.

Purpose:

Show engineering breadth before the visitor reaches the project details.

Example:

```text
ENGINEERING

BACKEND
Laravel · Node.js · Rust · Go

FRONTEND
React · Next.js · TypeScript

DATA
PostgreSQL · MySQL · Redis

SYSTEMS
REST API · Authentication · Real-time · SaaS

ENGINEERING
Architecture · Security · Performance
```

Do not represent this as a giant logo wall.

Textual categorization is preferred.

---

# 10. Selected Work

This is the core of the portfolio.

The project section should be treated as a **case-study preview**, not merely a list of cards.

Recommended heading:

```text
SELECTED WORK

Systems I've designed and built.
```

Each project should communicate:

```text
Project
Category
Problem / purpose
Technical approach
Technology
Links
```

---

# 11. Project Card Design

Do not use four identical glass cards.

Projects should have visual hierarchy.

The first / most important project may use a larger feature layout.

Example:

```text
┌─────────────────────────────────────────────┐
│                                             │
│  01                                         │
│                                             │
│  INSPAGE                                    │
│  SaaS Platform                              │
│                                             │
│  Link-in-Bio platform with analytics,       │
│  customization and Redis-backed caching.   │
│                                             │
│  Next.js   Redis   Prisma   PostgreSQL      │
│                                             │
│  LIVE ↗        SOURCE ↗                     │
│                                             │
└─────────────────────────────────────────────┘
```

The project number may be used as a subtle visual anchor.

---

# 12. Project Content Rules

Descriptions should focus on:

* what the system does
* the problem it addresses
* interesting engineering decisions
* architecture
* important technical constraints

Avoid generic statements such as:

> A modern and scalable application built using Next.js.

Prefer:

> A SaaS platform with analytics, drag-and-drop customization, and Redis-backed caching designed around high-frequency public page access.

Technical claims must remain truthful.

Do not invent metrics.

---

# 13. Project Priority

Recommended project priority based on the production professional systems:

### 01 — SIMOLI v2

Position as:

```text
Maritime Logistics / Enterprise Modular Monolith & CQRS
```

Highlight:

* Laravel 13 & PHP 8.4
* Tactical DDD & CQRS
* PostgreSQL
* Finpay / Multi-channel Payment Gateway
* Inaportnet (Kemenhub) Integration
* Vessel clearance (PKK/SPOG) & PNBP Tariff Engine
* Live link: https://simoli.pelabuhan.id

### 02 — Penjualan Material Bangunan

Position as:

```text
B2B & B2C E-Commerce / Multi-Branch & Multi-Tenant Supply Chain
```

Highlight:

* Laravel 12 & PHP 8.2+
* Multi-Branch Inventory Tracking & Stock Adjustments
* Quantity-based Tiered Wholesale Pricing
* B2B Price Negotiation Workflow
* Xendit Payment Gateway & Webhook Reconciliation
* Live link: https://material.zonakreatif.id

---

# 14. Experience Section

Add an experience section if reliable experience information is available.

The section should use a timeline or editorial list.

Example:

```text
EXPERIENCE

202X — PRESENT
Software Developer
Company / Organization

Description of responsibilities
and engineering scope.

202X — 202X
Previous Role

...
```

Do not fabricate dates, companies, titles, or achievements.

If accurate experience information is not available in the repository, keep this section minimal or omit it until real content is provided.

---

# 15. Technical Capabilities

Instead of presenting every technology equally, group technologies by engineering capability.

Recommended categories:

```text
BACKEND
Laravel
Node.js
Rust
Go
Express

FRONTEND
React
Next.js
TypeScript
Vue

DATABASE
PostgreSQL
MySQL
Redis

ENGINEERING
REST API
Authentication
Authorization
Real-time Systems
Caching
SaaS
Database Design
Security

TOOLS
Git
Docker
Postman
```

The goal is to communicate capability rather than collect logos.

---

# 16. Technology Visualization

Technology logos may still be used.

However:

* do not display 20 logos with equal visual importance
* do not require hover to discover basic information
* do not create a huge wall of icons
* use text labels where appropriate
* group technologies logically

Primary technologies should receive more visual emphasis than secondary tools.

---

# 17. About Section

The current About section should be rewritten to communicate professional identity.

Avoid generic copy such as:

> I am an adaptable Fullstack Developer...

The new section should answer:

* What kind of developer is Rizki?
* What type of systems does he enjoy building?
* What makes his background useful?
* How does he approach engineering problems?

The existing Sales & Marketing background may be retained if factually accurate because it differentiates the profile.

Position it as a strength:

```text
technical understanding
+
business understanding
=
better product decisions
```

Do not over-emphasize the previous career unless relevant to the target audience.

---

# 18. Contact Section

Contact should be simpler than the current four-card layout.

Recommended structure:

```text
LET'S BUILD SOMETHING

Have a project, opportunity, or
technical problem worth discussing?

[ EMAIL ME ]

GitHub
LinkedIn
Instagram
```

Email should be the primary CTA.

Social profiles should be secondary.

Avoid four large glass cards.

---

# 19. Language Switcher

The portfolio currently supports:

```text
EN
ID
```

This functionality must remain.

Recommended placement:

Desktop:

```text
EN / ID
```

inside navigation.

Mobile:

inside mobile navigation or menu.

Do not place the language switcher as a floating control over the bottom-right of the page unless there is a strong reason.

---

# 20. Color System

The new design should move away from excessive translucent white surfaces.

Use a neutral base.

Recommended conceptual system:

```text
Background
Near-black / deep neutral OR warm off-white

Surface
Slightly elevated neutral

Primary text
High contrast

Secondary text
Muted neutral

Border
Low contrast

Accent
One restrained technical accent
```

The exact colors should be finalized during implementation.

Do not introduce multiple unrelated accent colors.

---

# 21. Glassmorphism

The existing project uses:

```text
@creativoma/liquid-glass
```

The redesign does NOT require removing it.

However, glass should become a supporting visual technique rather than the primary layout system.

Use glass selectively for:

* navigation
* featured project surfaces
* floating controls
* small UI surfaces

Do not wrap the entire page in one large `LiquidGlass`.

Do not make every section a `LiquidGlass`.

The page must remain visually strong without glass.

---

# 22. Background

The existing:

```text
/public/bg2.jpg
```

may be retained if it supports the new design.

However, it should not determine the entire visual identity.

Possible treatment:

* heavily blurred background
* low-opacity texture
* cropped visual accent
* section-specific background
* subtle image layer

Avoid a large photographic background that reduces text contrast.

If the image makes typography difficult to read, prioritize readability.

---

# 23. Typography

The existing Geist font is appropriate and may be retained.

Use typography to create hierarchy rather than relying on decorative effects.

Recommended:

```text
Display
large / bold

Section title
large / bold

Body
comfortable reading size

Metadata
small / uppercase / tracked

Technology tags
compact
```

Avoid using too many font weights.

---

# 24. Spacing

Use generous spacing between major sections.

The page should feel editorial rather than compressed.

Suggested conceptual rhythm:

```text
Hero
large vertical spacing

Section
large top/bottom spacing

Heading → content
medium spacing

Card content
small/medium spacing
```

Avoid excessive padding inside every card.

---

# 25. Borders

Borders should be subtle.

Use borders primarily to:

* define interactive surfaces
* separate sections
* create hierarchy
* frame important content

Avoid visible borders around every text element.

---

# 26. Border Radius

Use a consistent radius system.

Recommended:

```text
small UI elements
medium radius

cards
medium / large radius

hero visual
large radius
```

Avoid mixing many unrelated corner radii.

---

# 27. Buttons

Primary CTA:

```text
VIEW MY WORK
```

Secondary CTA:

```text
GITHUB
```

Buttons should have:

* clear affordance
* visible hover state
* keyboard focus state
* adequate touch target
* concise labels

Do not use icon-only buttons when the meaning is ambiguous.

---

# 28. Icons

Existing libraries:

* lucide-react
* @tabler/icons-react

may be used.

Prefer one icon style consistently.

Icons should support meaning.

Do not use icons merely as decoration.

External links should have clear accessible labels.

---

# 29. Animation

Animation should be subtle.

Preferred:

* fade
* slight translate
* opacity
* scale on interaction
* underline transitions
* navigation transitions

Avoid:

* excessive zoom animations
* large parallax
* constant floating elements
* distracting particle effects
* large layout shifts

The user should notice the interface, not the animation library.

---

# 30. AOS / Framer Motion

The repository currently contains both AOS and Framer Motion.

The redesign should avoid unnecessary overlap.

Prefer:

* Framer Motion for component-level interaction and animation
* CSS transitions for simple hover states

AOS may be removed if it no longer provides enough value.

Do not keep a dependency purely because it already exists.

Any dependency removal must be validated against the repository before implementation.

---

# 31. Particles

The existing repository includes tsParticles.

Do not automatically retain particle effects.

Particles should only remain if they meaningfully support the final visual direction.

If particles create visual noise or performance cost, remove them.

---

# 32. Responsive Design

The design must be intentionally responsive.

### Mobile

Prioritize:

* readable typography
* simple navigation
* single-column project presentation
* large touch targets
* minimal decoration

### Tablet

Use:

* balanced spacing
* two-column layouts where appropriate

### Desktop

Use:

* strong editorial grid
* asymmetric layouts
* larger project presentations
* more whitespace

Do not simply scale the desktop design down to mobile.

---

# 33. Mobile Hero

Mobile hero should prioritize:

```text
Name
Role
Description
CTA
Portrait
```

Avoid overly large typography that causes:

* horizontal overflow
* awkward line breaks
* excessive scrolling

---

# 34. Accessibility

The redesign must maintain:

* semantic HTML
* accessible links
* keyboard navigation
* visible focus states
* sufficient contrast
* descriptive image alt text
* reduced-motion consideration

Do not rely on:

* hover-only content
* color alone
* animation alone

to communicate essential information.

---

# 35. Performance

Performance is part of the design.

Avoid:

* unnecessary client components
* huge background assets when avoidable
* excessive animation
* unnecessary JavaScript
* unnecessary third-party libraries

The portfolio is itself evidence of engineering quality.

A visually complex portfolio that performs poorly is a design failure.

---

# 36. SEO

Preserve and improve:

* title
* description
* Open Graph
* social preview
* semantic heading hierarchy
* canonical URL where appropriate
* image alt text

The H1 should communicate the primary professional identity.

---

# 37. Content Strategy

Content should be:

* concise
* specific
* technically credible
* easy to scan

Avoid:

```text
Passionate
Innovative
Creative
Hardworking
Problem solver
Tech enthusiast
```

unless supported by specific evidence.

Prefer describing:

* systems
* responsibilities
* engineering decisions
* technologies
* outcomes

---

# 38. Visual Hierarchy Rules

Every section must have one primary visual focal point.

Do not make:

* every card equally large
* every heading huge
* every technology equally prominent
* every link look like a CTA

Use contrast in:

* size
* spacing
* position
* typography
* density

to create hierarchy.

---

# 39. Anti-Patterns

Do NOT implement:

* giant gradient text everywhere
* excessive glassmorphism
* excessive neon
* crypto-style interfaces
* excessive particles
* animated background everywhere
* huge technology logo walls
* generic developer slogans
* fake statistics
* fake testimonials
* fake company logos
* fake experience
* fake project metrics
* excessive rounded cards
* every section inside a card
* unnecessary dependency installation

---

# 40. Existing Asset Policy

Potentially reusable assets:

```text
/public/IMG_7257.jpg
/public/bg2.jpg
/public/og-image.png
/public/icon.svg
```

Existing technology assets may be reused when useful.

Do not duplicate assets unnecessarily.

If an asset is visually incompatible with the new design, prefer changing its treatment before immediately replacing it.

---

# 41. Existing Functionality

The redesign must preserve:

* English / Indonesian switching
* project links
* GitHub links
* external links
* metadata
* responsive behavior
* existing project data

Unless explicitly requested, redesigning the visual layer does not authorize removing working functionality.

---

# 42. Data Architecture

Project and technology data should remain separated from presentation logic.

Prefer:

```text
src/app/data/
```

for reusable static portfolio data.

Consider creating:

```text
projects.ts
experience.ts
technologies.ts
socials.ts
```

if the data volume justifies it.

Do not duplicate English and Indonesian project definitions when only the text differs.

Prefer a structured bilingual data model where practical.

---

# 43. Design Tokens

If repeated values appear across the design, centralize them.

Potential tokens:

```text
--background
--foreground
--muted
--surface
--border
--accent
--radius
```

Tailwind configuration may be extended where appropriate.

Avoid scattering arbitrary color values throughout components.

---

# 44. Component Strategy

Recommended components:

```text
src/app/components/

Navbar.tsx
HeroSection.tsx
EngineeringSnapshot.tsx
ProjectsSection.tsx
ProjectCard.tsx
ExperienceSection.tsx
CapabilitiesSection.tsx
AboutSection.tsx
ContactSection.tsx
Footer.tsx
SectionHeading.tsx
LanguageSwitcher.tsx
```

Do not create components merely for abstraction.

Create them when they represent:

* reusable UI
* meaningful sections
* isolated interaction
* independent data rendering

---

# 45. Implementation Order

The redesign should be implemented in this order:

### Phase 1

Establish:

* global background
* typography
* colors
* spacing
* layout container
* navigation

### Phase 2

Implement:

* hero
* CTA
* profile visual

### Phase 3

Implement:

* engineering snapshot
* selected projects

### Phase 4

Implement:

* experience
* technical capabilities

### Phase 5

Implement:

* about
* contact
* footer

### Phase 6

Add:

* animation
* micro-interactions
* glass effects
* visual polish

Do not begin with animation.

---

# 46. Quality Gate

Before declaring the redesign complete:

```text
[ ] Visual hierarchy is clear
[ ] Hero communicates professional identity immediately
[ ] Projects communicate engineering capability
[ ] Technology section is not merely a logo wall
[ ] Contact CTA is obvious
[ ] Mobile layout is intentional
[ ] No horizontal overflow
[ ] Language switching works
[ ] External links work
[ ] Accessibility is acceptable
[ ] No fabricated information
[ ] No unnecessary dependencies
[ ] No excessive visual effects
[ ] npm run lint succeeds
[ ] npm run build succeeds
```

---

# 47. Definition of Success

A successful redesign should make a visitor understand within approximately 10–15 seconds:

```text
WHO?
Rizki Kudeng

WHAT?
Full Stack Developer / Software Engineer

WHAT DOES HE BUILD?
Real-world web applications, SaaS platforms,
business systems, and operational software.

WHAT DOES HE KNOW?
Modern frontend, backend, databases,
real-time systems, APIs, security, and SaaS architecture.

WHERE CAN I SEE THE WORK?
Selected projects.

HOW DO I CONTACT HIM?
Clear CTA.
```

If the visitor cannot understand these points quickly, visual polish should not be considered a success.

---

# 48. Final Design Principle

The portfolio should demonstrate the same qualities expected from the software Rizki builds:

> **Clear architecture.
> Useful functionality.
> Good engineering judgment.
> Minimal unnecessary complexity.
> Strong attention to detail.**

The website itself is part of the portfolio.

Therefore, the implementation should be treated as an engineering product, not merely a visual landing page.
