import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Users, Download, BadgePlus, Github, ShieldCheck, ChevronRight } from "lucide-react";

/**
 * GD Community Helpers — Single-file React app
 * Stack: React + TailwindCSS + Framer Motion (+ shadcn/ui components)
 * Notes:
 * - Dark theme, minimal, with subtle neon accents.
 * - Four sections: Home, Become a Helper, Download Mod, Helpers Team.
 * - The Home page contains a segmented toggle with animated copy.
 * - Fully responsive.
 */

const LINKS = {
  form:
    "https://docs.google.com/forms/d/e/1FAIpQLSeXyJ5RbA42KAd7RwIVN9By6nWt_5SiUYIVHwzq_JX8H1IXwg/viewform?usp=sharing&ouid=115950728674425922230",
  mod: "https://geode-sdk.org/mods/dankmeme.globed2",
  geode: "https://geode-sdk.org",
  globed: "https://globed.dev",
} as const;

const HELPER_TEXT = {
  Helpers:
    "Helpers are users that have been chosen by Elder Helpers and other Helpers on the team by suggestions. Their task is to help creators by writing reviews and give feedbacks and more!",
  "Elder Helpers":
    "Elder Helpers are the pillar of the Helper team, their first task is to help creators by sending levels to in-game Moderators, write reviews and give feedbacks and more! But they also have the power to promote or demote new Helpers.",
} as const;

const PAGES = [
  { key: "home", label: "Home", icon: Sparkles },
  { key: "become", label: "Become a Helper", icon: BadgePlus },
  { key: "download", label: "Download Mod", icon: Download },
  { key: "team", label: "Helpers Team", icon: Users },
] as const;

type PageKey = (typeof PAGES)[number]["key"];

// --- Simple runtime DEV tests (acts as lightweight test cases) ---
function runDevTests() {
  // URL tests
  console.assert(LINKS.form.startsWith("https://"), "[TEST] Google Form URL should be HTTPS");
  console.assert(LINKS.mod.startsWith("https://"), "[TEST] Mod URL should be HTTPS");

  // Data shape tests
  console.assert("Helpers" in HELPER_TEXT, "[TEST] HELPER_TEXT should contain 'Helpers'");
  console.assert("Elder Helpers" in HELPER_TEXT, "[TEST] HELPER_TEXT should contain 'Elder Helpers'");
  console.assert(PAGES.map((p) => p.key).join(",").includes("home,become,download,team"), "[TEST] PAGES should include required keys");

  // Render smoke tests (run after mount)
  setTimeout(() => {
    const bodyText = (document?.body?.innerText || "").toLowerCase();
    console.assert(bodyText.includes("gd community helpers"), "[TEST] Main title text not found in DOM");
    console.assert(bodyText.includes("become a helper"), "[TEST] CTA text not found in DOM");
  }, 0);
}

export default function App() {
  const [page, setPage] = useState<PageKey>("home");

  useEffect(() => {
    if (typeof window !== "undefined") runDevTests();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0b10] text-white selection:bg-cyan-500/30 selection:text-white">
      <SiteChrome page={page} onNavigate={setPage} />
      <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-24 md:pt-28">
        <AnimatePresence mode="wait">
          {page === "home" && (
            <motion.section
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-10"
            >
              <Hero />
              <HelperSwitcher />
              <ReferenceStrip />
            </motion.section>
          )}

          {page === "become" && (
            <motion.section
              key="become"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-10"
            >
              <BecomeHelper />
            </motion.section>
          )}

          {page === "download" && (
            <motion.section
              key="download"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-10"
            >
              <DownloadMod />
            </motion.section>
          )}

          {page === "team" && (
            <motion.section
              key="team"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-10"
            >
              <Team />
            </motion.section>
          )}
        </AnimatePresence>
      </main>
      <Footer />
      <BGGlow />
    </div>
  );
}

function SiteChrome({
  page,
  onNavigate,
}: {
  page: PageKey;
  onNavigate: (p: PageKey) => void;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0a0b10]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <a href="#" className="group inline-flex items-center gap-2">
          <div className="relative">
            <span className="absolute inset-0 rounded-xl bg-cyan-500/30 blur-md" />
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-[0_0_40px_-10px_rgba(34,211,238,0.7)]">
              <ShieldCheck className="h-5 w-5" />
            </span>
          </div>
          <div className="leading-tight">
            <div className="text-lg font-semibold">GD Community Helpers</div>
          </div>
        </a>
        <nav className="hidden gap-1 md:flex">
          {PAGES.map(({ key, label, icon: Icon }) => (
            <Button
              key={key}
              variant={page === key ? "default" : "secondary"}
              onClick={() => onNavigate(key)}
              className={
                "relative overflow-hidden rounded-2xl px-4 py-2 text-sm transition-all data-[state=on]:shadow-xl " +
                (page === key
                  ? "bg-cyan-500 text-black hover:bg-cyan-400"
                  : "bg-white/5 text-white hover:bg-white/10")
              }
            >
              <Icon className="mr-2 h-4 w-4" />
              {label}
            </Button>
          ))}
        </nav>
        <div className="md:hidden">
          <select
            className="rounded-xl bg-white/5 px-3 py-2 text-sm outline-none ring-1 ring-white/10"
            value={page}
            onChange={(e) => onNavigate(e.target.value as PageKey)}
          >
            {PAGES.map(({ key, label }) => (
              <option key={key} value={key} className="bg-[#0a0b10]">
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold tracking-tight md:text-5xl"
        >
          GD Community Helpers
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mx-auto mt-4 max-w-2xl text-balance text-white/60"
        >
          GD Community Helpers is a community-driven team supporting creators with constructive feedback, level reviews, and promotion pathways through experienced Elder Helpers.
        </motion.p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href={LINKS.form} target="_blank" rel="noreferrer">
            <Button className="group rounded-2xl bg-cyan-500 px-5 py-5 text-black hover:bg-cyan-400">
              Become a Helper
              <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </a>
          <a href={LINKS.mod} target="_blank" rel="noreferrer">
            <Button variant="secondary" className="rounded-2xl bg-white/5 px-5 py-5 text-white hover:bg-white/10">
              Download Mod
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

function HelperSwitcher() {
  const [active, setActive] = useState<keyof typeof HELPER_TEXT>("Helpers");
  const text = HELPER_TEXT[active];

  return (
    <Card className="relative overflow-hidden rounded-3xl border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03]">
      <CardHeader className="border-b border-white/5 pb-2">
        <CardTitle className="flex items-center gap-2 text-lg text-white">
          <Sparkles className="h-5 w-5 text-cyan-400" />
          Roles Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* Segmented Control */}
        <div className="flex items-center gap-1 p-2">
          {Object.keys(HELPER_TEXT).map((k) => (
            <button
              key={k}
              onClick={() => setActive(k as keyof typeof HELPER_TEXT)}
              className={`relative flex-1 rounded-2xl px-4 py-2 text-sm transition-all ${
                active === k
                  ? "bg-cyan-500 text-black shadow-[0_10px_40px_-10px_rgba(34,211,238,0.7)]"
                  : "bg-white/5 text-white hover:bg-white/10"
              }`}
            >
              <span className="relative z-10 font-medium">{k}</span>
            </button>
          ))}
        </div>

        {/* Animated Copy */}
        <div className="relative overflow-hidden p-4 md:p-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="text-pretty text-base leading-relaxed text-white/80 md:text-lg"
            >
              {text}
            </motion.p>
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}

function ReferenceStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Card className="rounded-3xl border-white/10 bg-white/[0.03]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-white">
            <Github className="h-5 w-5 text-white/60" />
            Inspiration — Geode SDK
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/60">
            Explore the Geode SDK ecosystem powering mods in Geometry Dash.
          </p>
          <div className="mt-4">
            <a href={LINKS.geode} target="_blank" rel="noreferrer">
              <Button variant="secondary" className="rounded-2xl bg-white/5 hover:bg-white/10">
                Visit Geode
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-white/10 bg-white/[0.03]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-white">
            <Users className="h-5 w-5 text-white/60" />
            Inspiration — Globed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-white/60">
            See how community-driven features connect GD players worldwide.
          </p>
          <div className="mt-4">
            <a href={LINKS.globed} target="_blank" rel="noreferrer">
              <Button variant="secondary" className="rounded-2xl bg-white/5 hover:bg-white/10">
                Visit Globed
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function BecomeHelper() {
  return (
    <Card className="overflow-hidden rounded-3xl border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03]">
      <CardHeader>
        <CardTitle className="text-2xl text-white">Become a Helper</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="max-w-2xl text-white/70">
          Ready to support creators, write thoughtful reviews, and help shape the GD community? Apply now and join the team.
        </p>
        <div className="mt-6">
          <a href={LINKS.form} target="_blank" rel="noreferrer">
            <Button className="group rounded-2xl bg-cyan-500 px-6 py-6 text-base text-black hover:bg-cyan-400">
              Open Google Form
              <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

function DownloadMod() {
  return (
    <Card className="overflow-hidden rounded-3xl border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03]">
      <CardHeader>
        <CardTitle className="text-2xl text-white">Download the Mod</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="max-w-2xl text-white/70">
          Get the latest build via Geode. Install and start collaborating with Helpers right away.
        </p>
        <div className="mt-6">
          <a href={LINKS.mod} target="_blank" rel="noreferrer">
            <Button className="rounded-2xl bg-cyan-500 px-6 py-6 text-base text-black transition hover:bg-cyan-400">
              Go to Geode Mod Page
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

function Team() {
  const members = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        name: `Helper ${i + 1}`,
        role: i % 4 === 0 ? "Elder Helper" : "Helper",
        bio: "Focused on constructive feedback and creator support.",
      })),
    []
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white">Helpers Team</h2>
        <p className="mt-1 max-w-2xl text-white/60">
          A dedicated group of community members improving GD levels through reviews, curation, and mentorship.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {members.map((m, idx) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.35, delay: idx * 0.03 }}
          >
            <Card className="group rounded-3xl border-white/10 bg-white/[0.03] transition hover:border-cyan-500/30 hover:bg-white/[0.05]">
              <CardContent className="p-5">
                <div className="mb-4 h-24 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 ring-1 ring-inset ring-white/10" />
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-base font-medium">{m.name}</div>
                    <div className="text-xs uppercase tracking-wide text-cyan-300/90">{m.role}</div>
                  </div>
                </div>
                <p className="mt-3 line-clamp-3 text-sm text-white/60">{m.bio}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-white/60 md:flex-row">
        <div>
          © {new Date().getFullYear()} GD Community Helpers • Built with ❤ for the GD community
        </div>
        <div className="flex items-center gap-4">
          <a href={LINKS.form} className="hover:text-white">Apply</a>
          <a href={LINKS.mod} className="hover:text-white">Mod</a>
          <a href={LINKS.geode} className="hover:text-white">Geode</a>
          <a href={LINKS.globed} className="hover:text-white">Globed</a>
        </div>
      </div>
    </footer>
  );
}

function BGGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-48 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-40 w-60 rounded-full bg-cyan-400/10 blur-3xl" />
    </div>
  );
}
