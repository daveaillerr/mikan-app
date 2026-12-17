<div align="center">

<img src="public/android-icon-foreground.png" alt="Mikan app icon" width="128" />

# Mikan

**Never Miss a Drop** — *Your Classroom, Perfectly Pounce-able.*

[![Mikan](https://img.shields.io/badge/Mikan-v1.1-FF6B2C?style=for-the-badge)](https://github.com/daveaillerr/mikan-app)
[![React Native](https://img.shields.io/badge/React%20Native-Expo-1E1B18?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-FF6B2C?style=for-the-badge)](LICENSE)

</div>

---

> Mobile-first, zero-clutter pocket classroom app for students and teachers. The Mikan app is
> built with React Native and Expo (Expo Router, TypeScript, TanStack Query) on a Supabase
> backend (Postgres, Row Level Security, Storage), designed to stay within free-tier limits.
> This repository hosts the public Mikan website and product documentation.

---

## Table of Contents

- [Overview](#overview)
  - [Mission & Vision](#mission--vision)
  - [User Roles](#user-roles)
- [Core Features](#core-features)
  - [Authentication & Role Onboarding](#authentication--role-onboarding)
  - [Classroom Management](#classroom-management)
  - [Class Feed, Announcements & File Pass-Through](#class-feed-announcements--file-pass-through)
  - [Exercises & Manual Grading](#exercises--manual-grading)
  - [Push Notifications](#push-notifications)
  - [Navigation](#navigation)
- [Design System](#design-system)
  - [Mascot & Personality](#mascot--personality)
  - [Color Palette](#color-palette-mikan-sunbeam)
  - [Typography](#typography)
  - [Tactile 3D-lip Borders](#tactile-3d-lip-borders)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development Server](#development-server)
  - [Production Build](#production-build)
  - [Verification](#verification)
- [License](#license)

---

## Overview

### Mission & Vision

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

### User Roles

| Role | Can do |
|---|---|
| Teacher | Create classes, post announcements and materials, mark posts urgent, create exercises, view submissions, grade with feedback |
| Student | Join classes by code, read the feed, open and share attachments, submit work, view grades and feedback |

Role is chosen once at first sign-in and cannot be changed in v1. Switching roles requires a new account.

---

## Core Features

### Authentication & Role Onboarding

- **Google OAuth only** via Supabase Auth (avoids the free-tier 2 emails/hour limit and password resets).
- On first sign-in the user picks Student or Teacher, and a `profiles` row is created.
- "I have a class code" starts Google sign-in first, then opens join-code entry. A class code alone never grants access.

**Acceptance criteria:**

- A new user reaches the feed or an empty state in 3 taps or fewer.
- A returning user lands directly in their last-viewed class.

### Classroom Management

- **Create class (Teacher):** enter a class name (e.g., "BIO 101: Cell Biology"); the system generates a unique 6-character alphanumeric join code (e.g., MIK409). Ambiguous characters (0/O, 1/I) are excluded.
- **Join class (Student):** enter the code and enroll immediately. Invalid codes show an inline error. Re-joining is a no-op.
- Teachers can view the enrolled student list and copy or regenerate the join code.
- A user can belong to multiple classes; the Classes tab switches between them.

### Class Feed, Announcements & File Pass-Through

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

### Exercises & Manual Grading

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

### Push Notifications

| Event | Recipients | Priority |
|---|---|---|
| New announcement or material | Enrolled students | Normal |
| New urgent announcement | Enrolled students | High |
| New exercise | Enrolled students | Normal |
| Submission graded | The submitting student only | Normal |

- Sent via Expo Push Notifications (`expo-notifications`).
- Users can mute a class's notifications in Settings.
- The bell opens a simple in-app notification list (last 30 days).

### Navigation

- **Home:** feed for the currently selected class.
- **Classes:** list of the user's classes, plus Create (teacher) and Join (student).
- **Calendar:** simple list of upcoming exercise due dates across classes, sorted by date.
- **Profile:** name, role, notification settings, sign out.

---

## Design System

### Mascot & Personality

**Mikan the Ginger Cat:** A friendly, 2D flat lineless vector ginger cat wearing a graduation cap
(inspired by Duolingo's clean geometric vector style). Appears only on the onboarding screen,
never inside the class feed.

**Onboarding greeting:** *"Your Classroom, Perfectly Pounce-able"* with the mascot illustration
holding a tablet showing the Mikan icon.

### Color Palette ("Mikan Sunbeam")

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

### Typography

- **Headings:** PlusJakartaSans (Bold / ExtraBold) — Modern, geometric, and approachable.
- **Body Copy:** Inter (Regular / Medium / SemiBold) — High legibility for multi-paragraph instructions.
- **Join Codes / File Tags:** JetBrainsMono (Bold) — Crisp monospace rendering for 6-character class join codes and file badges.

### Tactile 3D-lip Borders (Duolingo-inspired physical depth)

- Card: `borderWidth: 2`, `borderBottomWidth: 4`, `borderColor: warmStone`, `backgroundColor: pureMilk`, `borderRadius: lg`.
- Primary button: `backgroundColor: primaryTangerine`, `borderBottomWidth: 4`, `borderBottomColor: burntMarmalade`, `borderRadius: lg`.
- Secondary button: `backgroundColor: pureMilk`, `borderWidth: 2`, `borderBottomWidth: 4`, `borderColor: warmStone`, `borderBottomColor: #D8D1C9`, `borderRadius: lg`.

---

## Getting Started

### Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| [Node.js](https://nodejs.org) | 20.9 or newer | Runtime for Next.js |
| [npm](https://www.npmjs.com) | 10 or newer | Dependency management (ships with Node.js) |

### Installation

1. Clone this repository
   ```bash
   git clone https://github.com/daveaillerr/mikan-app.git
   cd mikan-app
   ```
2. Install dependencies
   ```bash
   npm install
   ```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Verification

Run the development server and confirm the landing page renders at
`http://localhost:3000` with the Mikan wordmark and mascot, and that `/showcase`,
`/people`, `/about`, `/pilot`, `/join`, and `/press-kit` resolve.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

Built with Next.js, React, Tailwind CSS, GSAP, and TypeScript.

Star this repository if it was useful.

</div>
