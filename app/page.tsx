import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BarChart3,
  Kanban,
  Shield,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900">
          <div className="container relative mx-auto px-4 py-32 lg:py-40">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                Your job search command center
              </div>
              <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white lg:text-7xl">
                Land Your Dream Job,{" "}
                <span className="bg-linear-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">
                  Faster
                </span>
              </h1>
              <p className="mb-10 text-lg text-slate-300 max-w-xl mx-auto">
                Stop losing track of applications. CareerPilot gives you a
                visual command center to organize, track, and manage every
                opportunity from first click to offer letter.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/sign-up">
                  <Button
                    size="lg"
                    className="h-12 rounded-full bg-indigo-500 px-8 text-base font-semibold hover:bg-indigo-400"
                  >
                    Start Tracking Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/sign-in">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full border-slate-600 px-8 text-base text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <svg
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
                fill="white"
              />
            </svg>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="border-b bg-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { value: "10k+", label: "Applications Tracked" },
                { value: "2.5k+", label: "Active Users" },
                { value: "85%", label: "Interview Rate Boost" },
                { value: "100%", label: "Free Forever" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-indigo-600">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-slate-50 py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold text-slate-900">
                Everything you need to manage your job search
              </h2>
              <p className="text-muted-foreground text-lg">
                Powerful features designed to keep you organized and ahead of
                the competition.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  icon: <Kanban className="h-6 w-6" />,
                  title: "Visual Kanban Boards",
                  description:
                    "Drag and drop applications between stages. See your entire pipeline at a glance with an intuitive board view.",
                },
                {
                  icon: <Target className="h-6 w-6" />,
                  title: "Smart Organization",
                  description:
                    "Tag, filter, and sort applications. Add notes, salary info, and job URLs to keep everything in one place.",
                },
                {
                  icon: <Zap className="h-6 w-6" />,
                  title: "Real-Time Updates",
                  description:
                    "Instantly move applications between stages with drag-and-drop. Changes sync in real-time across your board.",
                },
                {
                  icon: <Shield className="h-6 w-6" />,
                  title: "Secure & Private",
                  description:
                    "Your data is yours. End-to-end secure authentication keeps your job search information completely private.",
                },
                {
                  icon: <BarChart3 className="h-6 w-6" />,
                  title: "Track Every Detail",
                  description:
                    "Company, position, salary range, job URL, custom tags — capture every detail that matters for each application.",
                },
                {
                  icon: <Sparkles className="h-6 w-6" />,
                  title: "Free Forever",
                  description:
                    "No trials, no credit cards, no premium tiers. CareerPilot is completely free for individual job seekers.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-100">
                    {feature.icon}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-linear-to-r from-indigo-600 to-indigo-500 py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              Ready to take control of your job search?
            </h2>
            <p className="mb-8 text-indigo-100 text-lg max-w-xl mx-auto">
              Join thousands of job seekers who use CareerPilot to stay
              organized and land interviews faster.
            </p>
            <Link href="/sign-up">
              <Button
                size="lg"
                className="h-12 rounded-full bg-white px-8 text-base font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                Create Free Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t bg-white py-8">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            &copy; 2026 CareerPilot. Built for job seekers, by job seekers.
          </div>
        </footer>
      </main>
    </div>
  );
}
