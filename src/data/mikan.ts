export type FeatureRole = "Teacher" | "Student" | "Both";
export type FeatureArea = "Auth & Classes" | "Feed & Alerts" | "Files & Work" | "Reliability";
export type BuildStatus = "Prototype" | "TBC";

export interface Feature {
  slug: string;
  title: string;
  hook: string;
  role: FeatureRole;
  area: FeatureArea;
  status: BuildStatus;
  behavior: string;
  constraints: string;
  numbers: string[];
  stack: string[];
  sourceFolder: string;
}

export const SITE = {
  name: "Mikan",
  tagline: "Never Miss a Drop.",
  status: "Prototype — Android mobile only (iOS and web not available)",
  developer: "Dave Aillerr Rivas",
  email: "drivas.aillerr@gmail.com",
  repo: "https://github.com/daveaillerr/mikan-app.git",
  demoApk: "TBC",
  license: "MIT",
  budget: "$0 (free-tier infrastructure)",
  timeline: "2–4 week solo-developer MVP",
  problem:
    "LMS portals bury urgent updates behind desktop-first mobile interfaces. Class group chats bury lecture files and deadlines under hundreds of replies.",
  mission:
    "Eliminate missed deadlines and buried updates with a fast, clutter-free classroom that holds up on weak campus connections.",
  vision:
    "A lightweight pocket classroom students enjoy opening every day, in place of desktop-era portals and chaotic group chats.",
};

export const FEATURES: Feature[] = [
  {
    slug: "google-auth-role",
    title: "Google sign-in & one-time role",
    hook: "One-tap Google OAuth via Supabase with a permanent student or teacher role.",
    role: "Both",
    area: "Auth & Classes",
    status: "Prototype",
    behavior:
      "Users sign in exclusively with Google OAuth through Supabase. On first launch, they choose either Student or Teacher once.",
    constraints: "Role is fixed in v1. Email/password login and role switching are not supported.",
    numbers: ["1-tap OAuth", "2 roles", "0 passwords"],
    stack: ["Supabase Auth", "Expo Router", "TypeScript"],
    sourceFolder: "src/features/auth",
  },
  {
    slug: "classes-join-codes",
    title: "Classes & 6-character join codes",
    hook: "Teachers generate unambiguous 6-character codes; students join in seconds.",
    role: "Both",
    area: "Auth & Classes",
    status: "Prototype",
    behavior:
      "Teachers create a class and receive a unique 6-character code (e.g. MIK409) with 0/O and 1/I excluded. Teachers can view the roster and regenerate codes. Users can belong to multiple classes.",
    constraints: "Estimated 2–4 active classes per term per user on free-tier limits.",
    numbers: ["6-char code", "4 ambiguous chars excluded", "2–4 classes/term est."],
    stack: ["Supabase Postgres", "Row Level Security", "TanStack Query"],
    sourceFolder: "src/features/classes",
  },
  {
    slug: "class-feed",
    title: "Class feed",
    hook: "Newest-first stream separating announcements, materials, and exercises.",
    role: "Both",
    area: "Feed & Alerts",
    status: "Prototype",
    behavior:
      "Displays class posts newest first with pull-to-refresh. Distinct visual types separate announcements, lecture materials, and exercises.",
    constraints: "Only a class's teacher can post. Threaded comments are not in v1.",
    numbers: ["3 post types", "1st-load cache", "0 threaded replies"],
    stack: ["TanStack Query", "Supabase Postgres", "React Native"],
    sourceFolder: "src/features/feed",
  },
  {
    slug: "urgent-alerts",
    title: "Urgent alerts",
    hook: "Teacher toggle pins the latest urgent post as a top banner for up to 7 days.",
    role: "Teacher",
    area: "Feed & Alerts",
    status: "Prototype",
    behavior:
      "A teacher can flag a post as urgent, pinning it as a prominent banner at the top of the class feed until un-flagged or expired.",
    constraints: "Expires automatically after 7 days or when manually un-flagged.",
    numbers: ["1 pinned banner", "7-day expiry"],
    stack: ["Supabase Postgres", "React Native", "TypeScript"],
    sourceFolder: "src/features/feed",
  },
  {
    slug: "file-pass-through",
    title: "File pass-through",
    hook: "Download once, cache locally, and open in the phone's native viewer.",
    role: "Both",
    area: "Files & Work",
    status: "Prototype",
    behavior:
      "Supports .ppt, .pptx, .pdf, .doc, .docx, or one external link. Files are downloaded once, cached on-device, and opened in the phone's own viewer.",
    constraints: "10 MB max per file. In-app document rendering is not in v1; 1 GB total project storage limit.",
    numbers: ["10 MB max", "5 file types", "1 GB storage cap"],
    stack: ["Supabase Storage", "Expo FileSystem", "TypeScript"],
    sourceFolder: "src/features/files",
  },
  {
    slug: "exercises-submissions",
    title: "Exercises & photo submission",
    hook: "On-device photo compression under 350 KB with clear 5-state tracking.",
    role: "Student",
    area: "Files & Work",
    status: "Prototype",
    behavior:
      "One submission per exercise: either a photo compressed on-device to under 350 KB or a document under 10 MB. Replaceable until due; late work is flagged. States: Not Submitted, Due Soon (within 24 h), Overdue, Submitted, Graded.",
    constraints: "Multi-file submissions and auto-graded quizzes are not in v1.",
    numbers: ["< 350 KB photo", "5 states", "24 h due-soon window"],
    stack: ["expo-image-manipulator", "Supabase Storage", "Row Level Security"],
    sourceFolder: "src/features/submissions",
  },
  {
    slug: "manual-grading",
    title: "Manual grading",
    hook: "Roster of submitted and missing work with a grade and short written feedback.",
    role: "Teacher",
    area: "Files & Work",
    status: "Prototype",
    behavior:
      "Teachers view a class roster showing who submitted and who is missing, then assign a grade and short written feedback per student.",
    constraints: "Only the class's teacher can grade; students read and write only their own submissions.",
    numbers: ["2 roster states", "1 grade + note"],
    stack: ["Supabase Postgres", "Row Level Security", "TanStack Query"],
    sourceFolder: "src/features/grading",
  },
  {
    slug: "share-to-messenger",
    title: "Share to Messenger",
    hook: "Native share sheet with preformatted class text and clipboard fallback.",
    role: "Both",
    area: "Feed & Alerts",
    status: "Prototype",
    behavior:
      "Opens the Android native share sheet with preformatted update text so teachers or students can drop it into Messenger, with a clipboard fallback.",
    constraints: "Direct Messenger API integration is not in v1.",
    numbers: ["1-tap share", "100% clipboard fallback"],
    stack: ["React Native Share", "Expo Clipboard", "TypeScript"],
    sourceFolder: "src/features/share",
  },
  {
    slug: "push-offline-resilience",
    title: "Push notifications & offline resilience",
    hook: "Batched webhook push alerts and readable cached feeds on weak connections.",
    role: "Both",
    area: "Reliability",
    status: "TBC",
    behavior:
      "Push covers new posts, high-priority urgent posts, new exercises, and graded work with per-class mute. Offline keeps loaded feeds readable and cached files open while disabling writes with a clear message.",
    constraints: "Build status is TBC. Push is triggered by a database webhook into an Edge Function, batched up to 100 per request. Unreliable in Expo Go; requires a development build. Offline-first sync is not in v1.",
    numbers: ["100/batch push", "4 alert types", "TBC status"],
    stack: ["Expo Push Notifications", "Supabase Edge Functions", "TanStack Query"],
    sourceFolder: "src/features/notifications",
  },
];

export const ROLES = [
  {
    title: "Teacher",
    summary: "Runs the class without fighting a desktop portal.",
    actions: [
      "Create classes and share or regenerate 6-character join codes",
      "View class roster of enrolled students",
      "Post announcements, materials (.ppt/.pptx/.pdf/.doc/.docx or link), and exercises",
      "Toggle urgent banner (auto-expires in 7 days)",
      "Review submitted vs. missing work and enter grades + short feedback",
    ],
  },
  {
    title: "Student",
    summary: "Checks updates and submits work in under a minute.",
    actions: [
      "Join multiple classes using a 6-character code",
      "Read newest-first feed with urgent banner pinned at top",
      "Download materials once and open in native phone viewer",
      "Submit one compressed photo (< 350 KB) or document (< 10 MB) per exercise",
      "Track 5 clear states: Not Submitted, Due Soon, Overdue, Submitted, Graded",
    ],
  },
  {
    title: "Solo Developer",
    summary: "Dave Aillerr Rivas — designed, scoped, and built on $0 free-tier infrastructure.",
    actions: [
      "Architected React Native + Expo (~58) + Expo Router + TypeScript app",
      "Built Supabase schema (profiles, push_tokens, classes, enrollments, posts, submissions) with RLS",
      "Implemented on-device image compression and webhook-batched Edge Function push",
      "Maintains strict v1 scope and honest documentation of free-tier limits",
    ],
  },
];

export const STACK = [
  "React Native",
  "Expo (~58)",
  "Expo Router",
  "TypeScript",
  "TanStack Query",
  "Supabase Auth",
  "Supabase Postgres",
  "Row Level Security",
  "Supabase Storage",
  "Supabase Edge Functions",
  "Expo Push Notifications",
  "expo-image-manipulator",
];

export const CONSTRAINTS = [
  "1 GB total Supabase Storage limit on free tier",
  "Free-tier Supabase projects pause after ~1 week of inactivity",
  "Bandwidth is a risk for large lecture files",
  "Roughly 2–4 active classes per term (estimate)",
  "Google OAuth and Push Notifications are unreliable in Expo Go and require a development build",
];

export const PILOT_TARGETS = [
  { metric: "70%", label: "of enrolled students open weekly (target, not result)" },
  { metric: "60%", label: "of urgent posts opened within 1 hour (target, not result)" },
  { metric: "80%", label: "of submissions completed in under 60 seconds (target, not result)" },
  { metric: "< 70%", label: "of 1 GB storage used (target, not result)" },
];

export const NOT_IN_V1 = [
  "Messenger API integration",
  "Offline-first sync",
  "In-app document rendering",
  "Auto-graded quizzes",
  "Multi-file submissions",
  "Threaded comments",
  "Email/password login",
  "Role switching",
  "Parent accounts",
];

export const BUILD_PLAN = [
  {
    week: "Week 1",
    status: "Planned",
    items: "Setup, dev build, schema + RLS, Google auth, role onboarding, design tokens, landing screen",
  },
  {
    week: "Week 2",
    status: "Planned",
    items: "Classes, feed, urgent banner, files",
  },
  {
    week: "Week 3",
    status: "Planned",
    items: "Exercises, submissions, grading",
  },
  {
    week: "Week 4",
    status: "Planned",
    items: "Push, offline banner, calendar list, polish, pilot QA, release APK",
  },
];

export const OPEN_DECISIONS = [
  "iOS support",
  "Share link destination",
  "Grade format",
  "Calendar and bell scope",
  '"Guide" chip purpose',
];

export const PRESS_COPY = {
  short35:
    "Mikan is a mobile-first, zero-clutter pocket classroom for university and school students and teachers. Built on free-tier infrastructure as an Android prototype, it replaces buried LMS updates and chaotic group chats. Never Miss a Drop.",
  long100:
    "Mikan is a mobile-first, zero-clutter pocket classroom app built for university and school students and their teachers. Designed as a 2–4 week solo-developer MVP on $0 free-tier infrastructure, Mikan eliminates missed deadlines and buried updates caused by desktop-era LMS portals and noisy class group chats. Teachers create classes with 6-character join codes, pin urgent alerts, share lecture files, and grade submissions. Students join via Google OAuth, read a clean newest-first feed, and submit on-device compressed photos in seconds. Currently an Android prototype (MIT licensed), Mikan is built with React Native, Expo, TypeScript, and Supabase. Never Miss a Drop.",
};
