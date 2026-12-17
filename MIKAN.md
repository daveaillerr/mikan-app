# Project Overview: Mikan

**Tagline:** *"Never Miss a Drop"*  
**Positioning:** Your Classroom, Perfectly Pounce-able.

---

## 1. Mission & Vision

* **Mission:** To eliminate missed deadlines and buried class updates by giving students and teachers a fast, clutter-free, mobile-first classroom that works reliably even on weak campus connections.
* **Vision:** To replace clunky, desktop-era school portals and chaotic group chats with a lightweight pocket classroom that students actually enjoy opening every day.

---

## 2. What We Do (The Core Experience)

Traditional university Learning Management Systems (like Canvas or Moodle) bury urgent updates behind slow desktop menus, while class Messenger group chats drown lecture slides under hundreds of replies. **Mikan** bridges that gap by combining the structure of an LMS with the speed and instant alerts of a modern consumer mobile app:

* **Zero-Clutter Class Feed:** A chronological, mobile-first feed where students see announcements, lecture materials, and exercises in one tap—without bloated menus or threaded noise.
* **Pinned Urgent Alerts:** Teachers can flag critical updates (like room changes or deadline shifts) with an **Urgent** toggle, pinning a high-visibility tangerine banner to the top of the feed while sending instant push notifications to enrolled students.
* **Effortless File Pass-Through:** Teachers share `.ppt`, `.pptx`, `.pdf`, `.doc`, `.docx`, or external links (Canva, Google Slides), and students open them directly in their phone's native viewers with local caching to save mobile data.
* **Snap-and-Submit Exercises:** Students submit handwritten work or documents in seconds via automatic on-device photo compression, while teachers review and grade submissions directly from their phones.
* **One-Tap Messenger Bridge:** A built-in **Share** button formats any class announcement into a clean, copy-ready snippet so teachers and students can echo updates straight into their class Messenger group chats.

---

## 3. Brand Identity & Design System

Mikan breaks away from the sterile blue-and-grey corporate look of legacy education software in favor of a warm, energetic, student-first personality.

### Mascot & Personality
* **Mikan the Ginger Cat:** A friendly, 2D flat lineless vector ginger cat wearing a graduation cap (inspired by Duolingo's clean geometric vector style).
* **Role in the Product:** Mikan greets users on the onboarding landing page (*"Your Classroom, Perfectly Pounce-able"*), brings warmth to empty states and push notifications, and steps aside inside the main class feed so the interface stays sharp and distraction-free.

### Aesthetic Direction: "Tactile Warm Minimalist"
* **Design Philosophy:** Merges Notion-level readability with Duolingo-inspired tactile depth. Cards and primary action buttons feature crisp `2px` borders with a `4px` 3D bottom lip (`borderBottomWidth: 4`) that makes every tap feel physical and responsive.
* **Interface Architecture:**
  * **Onboarding Screen:** Set on a soft, welcoming cream canvas featuring Mikan the mascot and tactile sign-in buttons (`Get Started with Google` and `I have a class code`).
  * **Class Feed Dashboard:** Set on a crisp pure-white canvas with a floating pill header (`Settings`, `Class Name`, `Notification Bell`), a solid tangerine pinned urgent banner, color-coded file attachment pills, and rounded progress bars for exercises.

### Color Palette ("Mikan Sunbeam")

| Token Role | Color Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | Mikan Tangerine | `#FF6B2C` | Primary CTAs, active tabs, pinned urgent banners, Mikan's fur |
| **Tactile Shadow** | Burnt Marmalade | `#D1480F` | 3D button bottom lips and active press states |
| **Urgent Highlight** | Citrus Glow | `#FFF0E6` | Soft alert backgrounds and notification badges |
| **Onboarding Canvas** | Warm Cream | `#FFFBF7` | Landing page and onboarding screen background |
| **App Surface & Cards** | Pure Milk | `#FFFFFF` | Main class feed background and tactile content cards |
| **Card Borders** | Warm Stone | `#E6E0DA` | `2px` card outlines and `4px` card bottom lips |
| **Primary Ink** | Espresso Charcoal | `#1E1B18` | Headings, class titles, and primary body text |
| **Secondary Ink** | Warm Slate | `#6E655F` | Timestamps, professor names, and file sizes |
| **Submitted / Graded** | Matcha Green | `#2E9E6B` | Completed exercise pills and positive status indicators |
| **Due Soon / Warning** | Marigold Amber | `#D9820B` | Upcoming deadline badges |
| **Overdue / Alert** | Crimson Berry | `#D9383A` | Overdue indicators and PDF file badges |

### Typography
* **Headings & Class Titles:** `Plus Jakarta Sans` (Bold / ExtraBold) — Modern, geometric, and approachable.
* **Announcements & Body Copy:** `Inter` (Regular / Medium / SemiBold) — High legibility for multi-paragraph instructions.
* **Join Codes & File Tags:** `JetBrains Mono` (Bold) — Crisp monospace rendering for 6-character class join codes (`MIK409`) and file badges (`PPTX`, `PDF`, `DOCX`).