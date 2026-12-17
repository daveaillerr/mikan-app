# README Format Specification — Public Variant

This document defines a reusable README structure for public-facing documentation,
extracted from the existing project README. It is intended to be read and applied by an
AI agent when generating new public README files. No emojis are used; tone is formal and
technical. Only public-facing details about Mikan are included.

---

## 1. Overall Structure

A README built with this format follows this sequence:

1. Centered header block (title, tagline, badges, summary line)
2. Project category / table of contents table
3. One section per category, each containing a description and a details table
4. Tools and requirements table
5. Getting started instructions
6. License section
7. Centered footer block

---

## 2. Header Block

Wrapped in an HTML `<div align="center">...</div>` block so it renders centered on GitHub.
Contains, in order:

- A level-1 heading with the project name (no emoji prefix)
- A one-line bolded tagline
- A second descriptive line
- A row of badges (see Section 3)
- A horizontal rule (`---`)
- A blockquote summary line describing scope and compatibility

Template:

```html
<div align="center">

# Project Name

**Short bolded tagline describing the project**
A second line providing additional context.

[badges go here — see Section 3]

</div>
```

---

```markdown
> Contextual summary line describing what the repository contains and any compatibility notes.
```

---

## 3. Badges

Badges are generated using the [shields.io](https://shields.io) service and embedded as Markdown
image links wrapped in a hyperlink. Syntax pattern:

```markdown
[![Label](https://img.shields.io/badge/LEFT_TEXT-RIGHT_TEXT-COLOR?style=for-the-badge&logo=LOGO_NAME&logoColor=white)](TARGET_URL)
```

Rules for constructing a badge:

- `LEFT_TEXT` and `RIGHT_TEXT` use `%20` for spaces and `-` as the internal separator; a literal
  hyphen in the label must be escaped as `--`.
- `COLOR` is a hex code (no `#`) or a named color.
- `style=for-the-badge` produces the large rectangular badge style used throughout this format;
  omit for a smaller flat badge.
- `logo` accepts any [simple-icons](https://simpleicons.org) slug (e.g. `github`, `supabase`,
  `typescript`).
- The badge should link to a relevant external resource (official docs, certification page, license
  file).
- A count or metric badge (e.g. number of files) can be static, without a logo or link:

```markdown
![Label](https://img.shields.io/badge/LABEL-VALUE-COLOR?style=for-the-badge)
```

Place three to five badges in a single row, separated by line breaks or spaces.

---

## 4. Table of Contents / Category Table

Immediately after the header, provide a summary table listing every major section, linked to its
anchor:

```markdown
| # | Category | Topics Covered | Files |
|---|----------|-----------------|-------|
| 1 | [Category Name](#category-anchor) | Short comma-separated topic list | Count |
```

Anchor links use GitHub's auto-generated heading slugs (lowercase, spaces replaced with hyphens).

---

## 5. Section Format

Each category from the table of contents becomes its own section, in the same order. Structure
per section:

```markdown
## Category Name

> Path: [`/Folder Name`](./Folder%20Name/)

One or two sentences describing the purpose and skills covered by this category.

| Project | Description |
|---------|--------------|
| `filename.ext` | One-line description of what this file demonstrates |

[Optional] Reference link: [Supplementary Notes](./Folder%20Name/notes.md)
```

Notes:

- File paths with spaces use `%20` in the link target.
- The description table is the core content unit — one row per file/artifact.
- Keep descriptions factual and specific (what is configured, what protocol, what scenario), not
  promotional.

---

## 6. Tools and Requirements Table

A standard two-to-three column table listing required software and its purpose:

```markdown
## Tools and Requirements

| Tool | Version | Purpose |
|------|---------|---------|
| [Tool Name](URL) | Version constraint | What it is used for |

> Note: any setup caveat or compatibility note.
```

---

## 7. Getting Started

A numbered list of setup steps, using fenced code blocks for commands:

```markdown
## Getting Started

1. Install [Required Tool](URL)
2. Clone this repository
   ```bash
   git clone https://github.com/USERNAME/REPO.git
   cd REPO
   ```
3. Additional setup or usage step
4. Verification step
```

---

## 8. License Section

```markdown
## License

This project is licensed under the [MIT License](LICENSE).
```

Adjust license type as applicable; keep this section brief.

---

## 9. Footer Block

Mirrors the header: a centered `<div align="center">...</div>` block containing a short closing
line and an optional call to action (e.g. requesting the repository be starred).

```html
<div align="center">

Built with [technology/tool names].

Star this repository if it was useful.

</div>
```

---

# Mikan Public README

Generated from the public-facing details of the Mikan mobile classroom application.

## Mikan Icons

![Mikan Logo](assets/images/app-logo.png width=128)
![Mikan Icon](assets/images/icon.png width=64)

---

## 1. Header Block

<div align="center">

# Mikan

**Never Miss a Drop** — positioning: *Your Classroom, At your fingertips.*

[badges go here — see Section 3]

</div>

---

> Mobile-first, zero-clutter pocket-classroom app for students & teachers. Backend: Supabase
> (Postgres + RLS + Storage), free-tier compliant. Frontend: React Native with Expo (Expo
> Router, TypeScript, TanStack Query).

---

## 2. Table of Contents

| # | Category | Topics Covered | Files |
|---|----------|-----------------|-------|
| 1 | Mission & Vision | Project tagline, positioning statement, target audience, problem statement, success metrics | 1 |
| 2 | Core Features | Authentication, class management, feed with urgent banner, file pass-through, exercises & grading, push notifications | 6 |
| 3 | Design System | Color palette ("Mikan Sunbeam"), typography, tactile specs, mascot icon, onboarding experience | 1 |
| 4 | Getting Started | Prerequisites, installation, development server, verification, platform notes | 1 |
| 5 | License | Project licensing terms | 1 |

---

## 3. Badges

[![Mikan](https://img.shields.io/badge/Mikan-1.1-%23FF6B2C?style=for-the-badge&logo=simple-icons&logoColor=white)](https://github.com/USERNAME/mikan)
[![Supabase](https://img.shields.io/badge/Supabase-v2-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-%23FFFFFF?style=for-the-badge)]

---

## 4. Overview

### 4.1 Mission & Vision

**Tagline:** *"Never Miss a Drop"*

**Positioning:** Your Classroom, Perfectly Pounce-able.

**Mission:** To eliminate missed deadlines and buried class updates by giving students and teachers a fast, clutter-free, mobile-first classroom that works reliably even on weak campus connections.

**Vision:** To replace clunky, desktop-era school portals and chaotic group chats with a lightweight pocket classroom that students actually enjoy opening every day.

**Audience:** University and school students (primary) and their teachers/instructors.

**Problem:** University LMS portals bury urgent updates behind desktop-first mobile interfaces. Class group chats (e.g., Messenger) bury lecture files and deadlines under hundreds of replies.

**Value Proposition:** Students can never miss an urgent announcement, open lecture files on their phones in one tap, and submit photo or file assignments in seconds. All of it runs on free-tier infrastructure.

**Success Metrics (first pilot class, 4 weeks after launch):**
- At least 70% of enrolled students open the app weekly.
- At least 60% of urgent posts are opened within 1 hour of the push notification.
- At least 80% of exercise submissions complete in under 60 seconds from tapping "Submit Work."
- Storage usage stays under 70% of the 1 GB free limit.

### 4.2 User Roles

| Role | Can do |
|---|---|
| Teacher | Create classes, post announcements and materials, mark posts urgent, create exercises, view submissions, grade with feedback |
| Student | Join classes by code, read the feed, open and share attachments, submit work, view grades and feedback |

Role is chosen once at first sign-in and cannot be changed in v1. Switching roles requires a new account.

---

## 5. Core Features

### 5.1 Authentication & Role Onboarding

- **Google OAuth only** via Supabase Auth (avoids the free-tier 2 emails/hour limit and password resets).
- On first sign-in the user picks Student or Teacher, and a `profiles` row is created.
- "I have a class code" starts Google sign-in first, then opens join-code entry. A class code alone never grants access.

**Acceptance criteria:**
- A new user reaches the feed or an empty state in 3 taps or fewer.
- A returning user lands directly in their last-viewed class.

### 5.2 Classroom Management

- **Create class (Teacher):** enter a class name (e.g., "BIO 101: Cell Biology"); the system generates a unique 6-character alphanumeric join code (e.g., MIK409). Ambiguous characters (0/O, 1/I) are excluded.
- **Join class (Student):** enter the code and enroll immediately. Invalid codes show an inline error. Re-joining is a no-op.
- Teachers can view the enrolled student list and copy or regenerate the join code.
- A user can belong to multiple classes; the Classes tab switches between them.

### 5.3 Class Feed, Announcements & File Pass-Through

- **Feed:** newest first, pull-to-refresh, with distinct card types for announcements, materials, and exercises.
- **Urgent toggle:** teachers can set `is_urgent = true` on a post.
  - The most recent urgent post pins as the banner.
  - Tapping the banner scrolls to or opens that post.
  - The urgent flag auto-expires after 7 days or when un-flagged by the teacher.
  - Urgent posts also trigger a push notification.
- **Info/"Guide" chip:** opens the full urgent post in v1.
- **Attachments:** `.ppt`, `.pptx`, `.pdf`, `.doc`, `.docx`, or one external URL (Google Slides, Canva, YouTube, etc.).
  - Max size **10 MB**, enforced client-side and at the bucket level.
  - Larger files show an error suggesting a link instead.
- **Native file pass-through:**
  - Tapping an attachment downloads it once to local cache (`expo-file-system`).
  - It opens via the OS share sheet/viewer (`expo-sharing`); no in-app document renderer.
  - Re-opening uses the cached copy; URLs open in the system browser.
  - The attachment chip shows file name, type icon, and size.
- **Share button:** each announcement card uses the native OS Share sheet with pre-formatted text (title, "URGENT" tag if applicable, attachment name, link). Falls back to clipboard copy if the share sheet is unavailable.

### 5.4 Exercises & Manual Grading

- **Create exercise (Teacher):** title, instructions, optional attachment or link, due date and time.
- **Student card state:** status pill (Not Submitted, Due Soon, Overdue, Submitted, Graded) using semantic colors. Due Soon means within 24 hours.
- **Submit work (Student):** one submission per exercise.
  - Photo from camera or gallery, compressed on-device to under 350 KB via `expo-image-manipulator`.
  - Or one document (`.pdf`, `.doc`, `.docx`) under 10 MB.
  - Students can replace their submission until the due date. Late submissions are allowed after that and flagged "Late."
- **Manual grading (Teacher):**
  - View roster with Submitted and Missing states.
  - Open each submission (image preview, or document via share sheet).
  - Enter a grade (e.g., 9.5/10) plus short text feedback.
  - Students see the grade and feedback on the exercise card.

### 5.5 Push Notifications

| Event | Recipients | Priority |
|---|---|---|
| New announcement or material | Enrolled students | Normal |
| New urgent announcement | Enrolled students | High |
| New exercise | Enrolled students | Normal |
| Submission graded | The submitting student only | Normal |

- Sent via Expo Push Notifications (`expo-notifications`).
- Users can mute a class's notifications in Settings.
- The bell opens a simple in-app notification list (last 30 days).

### 5.6 Navigation

- **Home:** feed for the currently selected class.
- **Classes:** list of the user's classes, plus Create (teacher) and Join (student).
- **Calendar:** simple list of upcoming exercise due dates across classes, sorted by date.
- **Profile:** name, role, notification settings, sign out.

---

## 6. Design System

### 6.1 Mascot & Personality

**Mikan the Ginger Cat:** A friendly, 2D flat lineless vector ginger cat wearing a graduation cap
(inspired by Duolingo's clean geometric vector style). Appears only on the onboarding screen,
never inside the class feed.

**Onboarding greeting:** *"Your Classroom, Perfectly Pounce-able"* with the mascot illustration
holding a tablet showing the Mikan icon.

### 6.2 Color Palette ("Mikan Sunbeam")

| Token | Hex | Usage |
|---|---|---|
| Primary Tangerine | `#FF6B2C` | Primary buttons, urgent banner, progress fills |
| Tangerine Lip | `#D1480F` | 3D bottom edge of primary buttons |
| Citrus Glow | `#FFF0E6` | Soft urgent highlight / light tint |
| Warm Cream | `#FFFBF7` | Onboarding canvas |
| Pure Milk | `#FFFFFF` | App canvas & cards |
| Warm Stone | `#E6E0DA` | 3D borders & neutral lips |
| Primary Ink | `#1E1B18` | Headings & body copy |
| Secondary Ink | `#6E655F` | Timestamps, authors, file sizes |
| Matcha Green | `#2E9E6B` | Submitted / Graded |
| Marigold Amber | `#D9820B` | Due Soon (<24h) |
| Crimson Berry | `#D9383A` | Overdue / Critical |

**Accessibility:** White text on tangerine fails WCAG AA at small sizes. Use semibold at 16px or
larger on tangerine surfaces, or Primary Ink on Citrus Glow for small text.

### 6.3 Typography

- **Headings:** PlusJakartaSans (Bold / ExtraBold) — Modern, geometric, and approachable.
- **Body Copy:** Inter (Regular / Medium / SemiBold) — High legibility for multi-paragraph instructions.
- **Join Codes / File Tags:** JetBrainsMono (Bold) — Crisp monospace rendering for 6-character class join codes and file badges.

### 6.4 Tactile 3D-lip Borders (Duolingo-inspired physical depth)

- Card: `borderWidth: 2`, `borderBottomWidth: 4`, `borderColor: warmStone`, `backgroundColor: pureMilk`, `borderRadius: lg`.
- Primary button: `backgroundColor: primaryTangerine`, `borderBottomWidth: 4`, `borderBottomColor: burntMarmalade`, `borderRadius: lg`.
- Secondary button: `backgroundColor: pureMilk`, `borderWidth: 2`, `borderBottomWidth: 4`, `borderColor: warmStone`, `borderBottomColor: #D8D1C9`, `borderRadius: lg`.

---

## 7. Getting Started

### 7.1 Prerequisites

- [Expo](https://expo.dev) — version ~58
- [Node.js](https://nodejs.org) — version >=18
- [bun](https://bun.sh) — version >=1.1 (preferred package manager)
- [TypeScript](https://typescriptlang.org) — latest (strict mode enabled)
- [Supabase](https://supabase.com) — v2 (Auth + Postgres + Storage)

### 7.2 Installation

```bash
bun install
# or
npm install
```

### 7.3 Development Server

```bash
npx expo start --clear
```

### 7.4 Run on iOS

```bash
npx expo run:ios
```

### 7.5 Run on Android

```bash
npx expo run:android
```

### 7.6 Web

```bash
npx expo start --web
```

### 7.7 Verification

Start the development server and verify the onboarding screen renders at
`http://localhost:19002` with the Mikan wordmark centered above the mascot, and Google
OAuth flow initiates via the `mikan://` deep link.

---

## 8. License

This project is licensed under the [MIT License](LICENSE).

---

## 9. Footer Block

<div align="center">

Built with Expo, TypeScript, TanStack Query, and Supabase.

Star this repository if it was useful.

</div>