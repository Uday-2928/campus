import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Shield,
  Sparkles
} from 'lucide-react';
import { opportunitiesData } from '../../data/mockData';
import { Hero3DStage } from '../../components/landing/Hero3DStage';
import { Bento3DGrid } from '../../components/landing/Bento3DGrid';
import { Opportunity3DCard } from '../../components/landing/Opportunity3DCard';

export function LandingPage({ onEnterStudentAuth, onEnterAdminAuth, onExploreDirectly }) {
  const featuredOpportunities = opportunitiesData.slice(0, 3);

  return (
    <div
      data-testid="landing-page"
      className="min-h-screen bg-[#faf9f6] text-slate-900 selection:bg-emerald-100 selection:text-emerald-950 overflow-x-hidden font-sans"
    >
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#faf9f6]/95 px-5 backdrop-blur-sm sm:px-8 lg:px-12">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3 group" aria-label="Campus Pilot home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white transition-colors group-hover:bg-emerald-900">
              <GraduationCap className="h-5 w-5" strokeWidth={2} />
            </span>
            <span>
              <span className="block text-base font-semibold tracking-tight text-slate-950 group-hover:text-emerald-900 transition-colors">
                Campus Pilot
              </span>
              <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                Placement & Career OS
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex" aria-label="Main navigation">
            <a href="#how-it-works" className="transition-colors hover:text-emerald-900">How it works</a>
            <a href="#opportunities" className="transition-colors hover:text-emerald-900">Opportunities</a>
            <a href="#training" className="transition-colors hover:text-emerald-900">Preparation</a>
            <a href="#about" className="transition-colors hover:text-emerald-900">About</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onEnterAdminAuth}
              className="hidden items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-950 sm:flex"
            >
              <Shield className="h-4 w-4 text-slate-500" strokeWidth={1.8} />
              <span>Admin Login</span>
            </button>
            <button
              onClick={onEnterStudentAuth}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-900 sm:text-sm"
            >
              <span>Student Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12 lg:pt-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-900">
                <Sparkles className="h-3.5 w-3.5 text-emerald-800" />
                <span>Campus career intelligence</span>
              </div>

              <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
                Make your next campus move count.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                A focused placement workspace for students to find verified opportunities, prepare with confidence, and track every next step from one calm dashboard.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onEnterStudentAuth}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-emerald-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <span>Get started</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={onExploreDirectly}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <span>Explore the workspace</span>
                  <ArrowUpRight className="h-4 w-4 text-emerald-800" />
                </button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
                <div>
                  <span className="block text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">₹34 LPA</span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-500">Top Drive CTC</span>
                </div>
                <div>
                  <span className="block text-2xl font-semibold tracking-tight text-emerald-800 sm:text-3xl">96%</span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-500">ATS Match Accuracy</span>
                </div>
                <div>
                  <span className="block text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">240+</span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-500">Verified Campus Drives</span>
                </div>
              </div>
            </div>

            <Hero3DStage onExploreDirectly={onExploreDirectly} />
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 border-y border-slate-200 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">
                Built for placement readiness
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                From finding a role to walking into the interview ready.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Campus Pilot replaces fragmented spreadsheets with unified career intelligence—mapping your real skills directly to hiring rubrics.
              </p>
            </div>

            <div className="mt-12">
              <Bento3DGrid onExploreDirectly={onExploreDirectly} />
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {[
                { number: '01', icon: GraduationCap, title: 'Calibrate profile & cutoffs', body: 'Sync CGPA, coursework credits, and target role rubrics in one dependable profile.' },
                { number: '02', icon: BriefcaseBusiness, title: 'Explore verified opportunities', body: 'Filter active drives, Tier-1 recruitment, and off-campus internships with instant fit scoring.' },
                { number: '03', icon: CalendarDays, title: 'Track, prepare & apply', body: 'Use preparation plans, mock rounds, and a clear application tracker to stay on schedule.' },
              ].map(({ number, icon: Icon, title, body }) => (
                <div key={number} className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6">
                  <div className="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <Icon className="h-5 w-5 text-emerald-800" strokeWidth={1.8} />
                    <span>PHASE {number}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="opportunities" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">
                  Live campus board
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Featured recruitment opportunities
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Real drives actively recruiting from accredited campuses.
                </p>
              </div>
              <button
                onClick={onExploreDirectly}
                className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-emerald-950 md:self-auto"
              >
                <span>Browse All 240+ Opportunities</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featuredOpportunities.map((opportunity) => (
                <Opportunity3DCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  onExploreDirectly={onExploreDirectly}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="training" className="scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">
                  <BookOpen className="h-4 w-4" />
                  <span>Integrated preparation suite</span>
                </div>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Close your skill gaps before the placement test.
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  Run ATS scans, practice full mock interviews with simulated rubric scoring, and prepare targeted aptitude modules at your own pace.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={onExploreDirectly}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900"
                >
                  <span>Explore preparation tools</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="about" className="scroll-mt-24 border-t border-slate-200 bg-white px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
              <GraduationCap className="h-4 w-4" />
            </span>
            <div>
              <span className="font-semibold text-slate-950">Campus Pilot</span>
              <span className="ml-2 text-xs text-slate-500">The campus-to-career operating platform.</span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs font-semibold text-slate-500">
            <button onClick={onEnterStudentAuth} className="transition-colors hover:text-slate-950">Student Portal</button>
            <button onClick={onEnterAdminAuth} className="transition-colors hover:text-slate-950">Admin Portal</button>
            <button onClick={onExploreDirectly} className="inline-flex items-center gap-1 transition-colors hover:text-emerald-900">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Launch Workspace
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
