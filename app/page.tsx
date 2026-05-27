"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  Trophy,
  Activity,
  TimerReset,
  ChevronRight,
} from "lucide-react";

export default function LiNovaLandingPage() {
  const [iplMatch, setIplMatch] = useState<any>(null);

  useEffect(() => {
    async function fetchIplMatch() {
      try {
        const res = await fetch("/api/matches?sport=13");
        const data = await res.json();
        if (data.matches && data.matches.length > 0) {
          // 1. Look for live IPL match
          let match = data.matches.find(
            (m: any) =>
              m.league &&
              m.league.toLowerCase().includes("ipl") &&
              m.status === "LIVE"
          );
          
          // 2. If not live, look for any finished IPL match
          if (!match) {
            const iplMatches = data.matches.filter(
              (m: any) => m.league && m.league.toLowerCase().includes("ipl")
            );
            match = iplMatches.find((m: any) => m.status === "Finished") || iplMatches[0];
          }

          if (match) {
            setIplMatch(match);
          }
        }
      } catch (e) {
        console.error("Failed to fetch IPL match", e);
      }
    }
    fetchIplMatch();
    const interval = setInterval(fetchIplMatch, 10000);
    return () => clearInterval(interval);
  }, []);

  const defaultIplMatch = {
    id: "default-ipl",
    league: "IPL 2024 • Match 56",
    team1: "CSK",
    team2: "MI",
    score1: "187/5",
    score2: "168/6",
    status: "Finished",
    logo1: null,
    logo2: null,
    statusNote: "CSK won by 19 runs",
    overs: "20",
    wickets: "5"
  };

  const displayMatch = iplMatch || defaultIplMatch;

  return (
    <div className="min-h-screen bg-[#f7f3eb] text-black overflow-x-hidden font-sans relative">
      {/* glow */}
      <div className="absolute right-0 top-0 h-[800px] w-[800px] rounded-full bg-yellow-200/20 blur-[120px] pointer-events-none z-0" />

      <div className="w-full px-10 py-10 relative z-10">
        {/* NAVBAR */}
        <nav className="flex items-center justify-between">
          {/* LOGO */}
          <div className="rounded-[22px] border border-black/5 bg-white/40 backdrop-blur-xl px-7 py-4 shadow-sm">
            <h1 className="text-[32px] font-semibold tracking-tight text-[#171717]">
              LiNova
            </h1>
          </div>

          {/* BUTTON */}
          <Link href="/dashboard">
            <button className="rounded-[22px] bg-[#1d1d1d] px-8 py-4 text-[15px] font-medium text-white shadow-xl transition-all hover:scale-105 cursor-pointer">
              Open Dashboard
            </button>
          </Link>
        </nav>

        {/* HERO SECTION */}
        <section className="mt-20 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
          {/* LEFT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#ecd98d] bg-[#f5df84]/20 px-5 py-3">
              <div className="h-3 w-3 rounded-full bg-[#efc93f]" />
              <p className="text-[14px] font-medium tracking-wide text-[#5e5329] uppercase">
                LIVE SPORTS TRACKING PLATFORM
              </p>
            </div>

            <h1 className="text-[64px] md:text-[100px] lg:text-[120px] leading-[0.9] tracking-[-5px] text-[#121212] font-light">
              Real-Time
              <br />
              <span className="text-[#efc93f] font-semibold">Sports</span>
              <br />
              Dashboard
            </h1>

            <p className="mt-10 max-w-[750px] text-[24px] leading-[1.7] text-black/60 font-light">
              LiNova delivers premium live sports experiences with
              real-time score tracking, match analytics, player stats,
              league coverage, and immersive dashboards — all designed
              in a clean modern interface.
            </p>

            {/* BUTTONS */}
            <div className="mt-12 flex items-center gap-6">
              <Link href="/dashboard">
                <button className="group flex items-center gap-5 rounded-[26px] bg-[#efc93f] px-10 py-6 text-[20px] font-semibold text-[#171717] shadow-[0_15px_40px_rgba(239,201,63,0.3)] transition-all hover:scale-105 cursor-pointer">
                  Launch Dashboard
                  <ArrowRight
                    className="transition-all group-hover:translate-x-1"
                    size={24}
                  />
                </button>
              </Link>

              <button className="flex items-center gap-4 rounded-[26px] border border-black/5 bg-white/40 backdrop-blur-xl px-10 py-6 text-[20px] font-medium text-[#171717] shadow-sm transition-all hover:bg-white cursor-pointer">
                <Play fill="black" size={20} />
                Watch Demo
              </button>
            </div>

            {/* STATS */}
            <div className="mt-20 flex flex-wrap gap-8">
              {[
                ["128+", "Live Matches"],
                ["32", "Sports"],
                ["256+", "Teams"],
              ].map((item, i) => (
                <div
                  key={i}
                  className="rounded-[32px] border border-black/5 bg-white/30 backdrop-blur-xl px-10 py-8 shadow-sm"
                >
                  <h2 className="text-[58px] leading-none tracking-tight text-[#171717] font-light">
                    {item[0]}
                  </h2>
                  <p className="mt-3 text-[14px] tracking-[3px] text-black/40 uppercase font-bold">
                    {item[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-8">
            {/* FEATURE CARDS - MOVED ABOVE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-[32px] border border-black/5 bg-[#faf7f2] px-8 py-7 shadow-sm border-l-4 border-l-[#efc93f]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#efc93f]/10 text-[#efc93f] mb-5">
                   <Activity size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-[24px] font-semibold text-black">
                  Live Analytics
                </h3>
                <p className="mt-2 text-black/50 font-medium">
                  Real-time score tracking
                </p>
              </div>

              <div className="rounded-[32px] border border-black/5 bg-[#faf7f2] px-8 py-7 shadow-sm border-l-4 border-l-[#efc93f]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#efc93f]/10 text-[#efc93f] mb-5">
                   <Trophy size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-[24px] font-semibold text-black">
                  Match Insights
                </h3>
                <p className="mt-2 text-black/50 font-medium">
                  Detailed player statistics
                </p>
              </div>
            </div>

            {/* MAIN MATCH CARD */}
            <div className="rounded-[40px] border border-black/5 bg-white/60 backdrop-blur-xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative overflow-hidden">
              {/* background pattern */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-red-400 to-blue-500 opacity-50" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`rounded-[14px] px-5 py-2 text-[14px] font-bold text-white uppercase ${displayMatch.status === 'LIVE' ? 'bg-red-500 animate-pulse' : 'bg-black/60'}`}>
                    {displayMatch.status === 'LIVE' ? 'LIVE' : displayMatch.status}
                  </div>
                  <p className="text-[16px] tracking-wide text-black/50 font-medium">
                    {displayMatch.league}
                  </p>
                </div>
                <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-black/5 bg-white text-black shadow-sm">
                  <ChevronRight size={22} strokeWidth={1.5} />
                </button>
              </div>

              {/* teams */}
              <div className="mt-14 flex items-center justify-between">
                <div className="text-center flex-1">
                  <div className="mx-auto h-32 w-32 rounded-full bg-[#efc93f] shadow-2xl flex items-center justify-center border-4 border-white/50 overflow-hidden">
                    {displayMatch.logo1 ? (
                      <img src={displayMatch.logo1} alt={displayMatch.team1} className="h-24 w-24 object-contain" />
                    ) : (
                      <div className="h-24 w-24 rounded-full border border-black/10 opacity-20" />
                    )}
                  </div>
                  <h3 className="mt-6 text-[28px] font-bold text-[#171717] truncate max-w-[150px] mx-auto">
                    {displayMatch.team1}
                  </h3>
                  <h1 className="mt-2 text-[64px] font-light leading-none tracking-tight text-[#171717]">
                    {displayMatch.score1}
                  </h1>
                  {displayMatch.overs && (
                    <p className="text-[13px] text-black/40 mt-2 font-bold tracking-widest uppercase">
                      Overs: {displayMatch.overs}
                    </p>
                  )}
                </div>

                <div className="text-[48px] font-light text-black/10 px-4">
                  VS
                </div>

                <div className="text-center flex-1">
                  <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#2763ff] shadow-2xl border-4 border-white/50 overflow-hidden">
                    {displayMatch.logo2 ? (
                      <img src={displayMatch.logo2} alt={displayMatch.team2} className="h-24 w-24 object-contain" />
                    ) : (
                      <div className="h-24 w-24 rounded-full border border-black/10 opacity-20" />
                    )}
                  </div>
                  <h3 className="mt-6 text-[28px] font-bold text-[#171717] truncate max-w-[150px] mx-auto">
                    {displayMatch.team2}
                  </h3>
                  <h1 className="mt-2 text-[64px] font-light leading-none tracking-tight text-[#171717]">
                    {displayMatch.score2}
                  </h1>
                  {displayMatch.wickets && (
                    <p className="text-[13px] text-black/40 mt-2 font-bold tracking-widest uppercase">
                      Wickets: {displayMatch.wickets}
                    </p>
                  )}
                </div>
              </div>

              {displayMatch.statusNote && (
                <div className="mx-auto mt-12 flex w-fit items-center rounded-2xl bg-black/5 px-8 py-4 text-center max-w-[90%]">
                  <p className="text-[16px] text-black/60 font-medium">
                    {displayMatch.statusNote}
                  </p>
                </div>
              )}

              <div className="mt-10 flex justify-center">
                <Link href="/dashboard" className="w-full">
                  <button className="w-full rounded-[24px] bg-[#efc93f] py-6 text-[22px] font-semibold text-[#171717] shadow-[0_15px_35px_rgba(239,201,63,0.3)] transition-all hover:scale-[1.02] cursor-pointer">
                    {displayMatch.status === 'LIVE' ? 'Watch Live Now' : 'View Match Details'}
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="mt-32 mb-20">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
            <div>
              <p className="text-[18px] font-medium tracking-[4px] text-[#efc93f] uppercase">
                About LiNova
              </p>
              <h2 className="mt-4 text-[52px] md:text-[80px] leading-none tracking-[-4px] text-[#171717] font-light">
                Built for the <br /> New Age Fan
              </h2>
            </div>
            <div className="max-w-[700px]">
              <p className="text-[24px] leading-[1.8] text-black/60 font-light">
                LiNova combines premium sports visuals with
                lightning-fast live updates, making it easier
                for fans to track scores, monitor teams, and
                explore match insights in one immersive platform.
              </p>
            </div>
          </div>

          {/* FEATURES */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Live Score Tracking",
                desc: "Track every ball, point, and goal in real-time with ultra-fast updates.",
                icon: <Activity size={48} strokeWidth={1} />,
              },
              {
                title: "Advanced Match Stats",
                desc: "Detailed analytics, team performance, and player insights instantly.",
                icon: <TimerReset size={48} strokeWidth={1} />,
              },
              {
                title: "Modern Dashboard",
                desc: "Premium dashboard interface designed for immersive sports experiences.",
                icon: <Trophy size={48} strokeWidth={1} />,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-[40px] border border-black/5 bg-white/40 backdrop-blur-xl p-10 shadow-sm transition-all hover:-translate-y-2 group"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#efc93f]/10 text-[#efc93f] transition-colors group-hover:bg-[#efc93f] group-hover:text-white">
                  {item.icon}
                </div>
                <h3 className="mt-10 text-[36px] leading-tight font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-6 text-[20px] leading-[1.8] text-black/50 font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}


