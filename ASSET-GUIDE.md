# Asset Replacement Guide

This portfolio uses a centralized, local dummy asset system inside `public/assets/` so nothing depends on external URLs. Replace any file below with your own artwork, photography, or brand logo.

## Folder Structure

```text
public/
  assets/
    images/
      profile/
        profile-placeholder.svg    # Designer portrait / studio avatar
      projects/
        noir-cover.svg             # Project 1: NOIR — Brand Identity
        monochrome-cover.svg       # Project 2: MONOCHROME — Editorial Design
        form-cover.svg             # Project 3: FORM — Packaging Design
        object-cover.svg           # Project 4: OBJECT — Product Visual Identity
        offgrid-cover.svg          # Project 5: OFFGRID — Poster Campaign
        atelier-cover.svg          # Project 6: ATELIER — Digital Art Direction
        void-cover.svg             # Project 7: VOID — Experimental Typography
        common-cover.svg           # Project 8: COMMON — Visual Identity System
      about/
        about-placeholder.svg      # Studio / workspace / editorial visual
      journal/
        journal-1.svg              # Creative Experiment 1
        journal-2.svg              # Creative Experiment 2
        journal-3.svg              # Creative Experiment 3
        journal-4.svg              # Creative Experiment 4
    logos/
      logo-placeholder.svg         # Brand emblem / monogram
    icons/                         # Custom SVG icons (if needed)
    videos/                        # Optional motion reels (.mp4 / .webm)
    fonts/                         # Optional self-hosted font files (.woff2)
```

## Recommended Dimensions & Aspect Ratios

| Asset | Section | Recommended Size | Aspect Ratio |
|---|---|---|---|
| `logo-placeholder.svg` | Preloader, Navigation, Footer, CTA | `120 × 120 px` (or vector SVG) | `1:1` |
| `profile-placeholder.svg` | About / Designer Intro | `1000 × 1250 px` | `4:5` (Portrait) |
| `about-placeholder.svg` | Studio Showcase / Mockup | `1600 × 1000 px` | `16:10` (Landscape) |
| `*-cover.svg` (Projects) | Selected Work Cards & Modal | `1400 × 1000 px` | `7:5` or `16:10` |
| `journal-*.svg` | Creative Experiments Carousel | `1200 × 800 px` | `3:2` |

## How to Replace Placeholders

1. **Replace Logo**: Overwrite `public/assets/logos/logo-placeholder.svg` with your own SVG logo, or update `brandLogo` in `src/data/siteConfig.ts`.
2. **Replace Profile & About Photos**: Drop your `.jpg`, `.png`, or `.webp` into `public/assets/images/profile/` or `about/` and update the path in `src/data/siteConfig.ts`.
3. **Replace Project Covers**: Place your `.jpg`, `.png`, or `.webp` inside `public/assets/images/projects/` and update the `coverImage` field in `src/data/projects.ts`.
4. **Add a New Project**: Open `src/data/projects.ts`, duplicate one of the project objects in the `PROJECTS` array, give it a unique `id` and `slug`, and point `coverImage` to your new file in `public/assets/images/projects/`.
5. **Update Personal Identity**: Edit `src/data/siteConfig.ts` to change `name`, `profession`, `location`, `email`, `headline`, `description`, and social links in one place.
