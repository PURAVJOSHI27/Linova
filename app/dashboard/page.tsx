"use client";

import { useState, useEffect, useRef } from "react";
import {
  Bell,
  Settings,
  User,
  Grid2X2,
  Dumbbell,
  CircleDot,
  Volleyball,
  Trophy,
  Goal,
  MoreHorizontal,
  ChevronRight,
  ChevronLeft,
  Play,
  List,
  Users,
  BarChart3,
  Search as SearchIcon,
  Activity,
  Zap,
  X,
} from "lucide-react";

const ALL_SPORTS = [
  { id: "13", name: "Cricket", icon: <Dumbbell size={24} /> },
  { id: "1", name: "Soccer", icon: <CircleDot size={24} /> },
  { id: "2", name: "Tennis", icon: <Trophy size={24} /> },
  { id: "3", name: "Basketball", icon: <Volleyball size={24} /> },
  { id: "4", name: "Hockey", icon: <Goal size={24} /> },
  { id: "5", name: "American Football", icon: <Zap size={24} /> },
  { id: "6", name: "Baseball", icon: <Activity size={24} /> },
  { id: "7", name: "Handball", icon: <CircleDot size={24} /> },
  { id: "8", name: "Rugby Union", icon: <CircleDot size={24} /> },
  { id: "9", name: "Floorball", icon: <CircleDot size={24} /> },
  { id: "10", name: "Bandy", icon: <CircleDot size={24} /> },
  { id: "11", name: "Futsal", icon: <CircleDot size={24} /> },
  { id: "12", name: "Volleyball", icon: <Volleyball size={24} /> },
  { id: "14", name: "Darts", icon: <Zap size={24} /> },
  { id: "15", name: "Snooker", icon: <CircleDot size={24} /> },
  { id: "16", name: "Boxing", icon: <CircleDot size={24} /> },
  { id: "17", name: "Beach Volleyball", icon: <Volleyball size={24} /> },
  { id: "18", name: "Aussie Rules", icon: <CircleDot size={24} /> },
  { id: "19", name: "Rugby League", icon: <CircleDot size={24} /> },
  { id: "21", name: "Badminton", icon: <CircleDot size={24} /> },
  { id: "22", name: "Water Polo", icon: <CircleDot size={24} /> },
  { id: "23", name: "Golf", icon: <CircleDot size={24} /> },
  { id: "24", name: "Field Hockey", icon: <Goal size={24} /> },
  { id: "25", name: "Table Tennis", icon: <CircleDot size={24} /> },
  { id: "26", name: "Beach Football", icon: <CircleDot size={24} /> },
  { id: "28", name: "MMA", icon: <Activity size={24} /> },
  { id: "29", name: "Netball", icon: <CircleDot size={24} /> },
  { id: "30", name: "Pesapallo", icon: <CircleDot size={24} /> },
  { id: "31", name: "Motorsport", icon: <Zap size={24} /> },
  { id: "36", name: "E-sports", icon: <Play size={24} /> },
  { id: "39", name: "Cycling", icon: <Activity size={24} /> },
  { id: "42", name: "Horse Racing", icon: <Activity size={24} /> },
  { id: "53", name: "Kabaddi", icon: <Goal size={24} /> },
];

export default function DashboardUI() {
  const [liveMatches, setLiveMatches] = useState<any[]>([]);
  const [activeSport, setActiveSport] = useState("13");
  const [selectedMatch, setSelectedMatch] = useState<any>(null);
  const [matchDetails, setMatchDetails] = useState<any>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [activeTab, setActiveTab] = useState("summary");
  
  // Search & News & Modal State
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [news, setNews] = useState<any[]>([]);
  const [loadingNews, setLoadingNews] = useState(false);
  const [showMoreSports, setShowMoreSports] = useState(false);
  const [showPointsTable, setShowPointsTable] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState("Dashboard");
  const [showLeaguesModal, setShowLeaguesModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showTeamsModal, setShowTeamsModal] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);

  const handleMenuClick = (menu: string) => {
    setActiveMenuTab(menu);
    if (menu === "Leagues") {
      setShowLeaguesModal(true);
      setActiveMenuTab("Dashboard");
    } else if (menu === "News") {
      const newsSection = document.getElementById("latest-news-section");
      if (newsSection) {
        newsSection.scrollIntoView({ behavior: "smooth" });
        newsSection.classList.add("ring-4", "ring-yellow-400/40");
        setTimeout(() => {
          newsSection.classList.remove("ring-4", "ring-yellow-400/40");
        }, 2000);
      }
      setActiveMenuTab("Dashboard");
    } else if (menu === "Stats") {
      setShowStatsModal(true);
      setActiveMenuTab("Dashboard");
    } else if (menu === "Teams") {
      setShowTeamsModal(true);
      setActiveMenuTab("Dashboard");
    }
  };

  useEffect(() => {
    setSelectedMatch(null); 
    setMatchDetails(null);
    async function fetchMatches() {
      try {
        const res = await fetch(`/api/matches?sport=${activeSport}`);
        const data = await res.json();
        if (data.matches && data.matches.length > 0) {
          setLiveMatches(data.matches);
          if (!selectedMatch) {
            if (activeSport === "13") {
              const iplLive = data.matches.find(
                (m: any) =>
                  m.league &&
                  m.league.toLowerCase().includes("ipl") &&
                  m.status === "LIVE"
              );
              const iplFinished = data.matches.find(
                (m: any) =>
                  m.league &&
                  m.league.toLowerCase().includes("ipl") &&
                  m.status === "Finished"
              );
              const anyIpl = data.matches.find(
                (m: any) => m.league && m.league.toLowerCase().includes("ipl")
              );
              setSelectedMatch(iplLive || iplFinished || anyIpl || data.matches[0]);
            } else {
              setSelectedMatch(data.matches[0]);
            }
          }
        } else {
          setLiveMatches([]);
        }
      } catch (e) {
        console.error('Failed to fetch matches', e);
      }
    }
    fetchMatches();
    const interval = setInterval(fetchMatches, 10000);
    return () => clearInterval(interval);
  }, [activeSport]);

  useEffect(() => {
    if (selectedMatch) {
      setMatchDetails(null); 
      async function fetchDetails() {
        setLoadingDetails(true);
        try {
          const res = await fetch(`/api/match-details?matchId=${selectedMatch.id}&sportId=${activeSport}&team1=${encodeURIComponent(selectedMatch.team1)}&team2=${encodeURIComponent(selectedMatch.team2)}`);
          const data = await res.json();
          setMatchDetails(data);
        } catch (e) {
          console.error('Failed to fetch details', e);
        } finally {
          setLoadingDetails(false);
        }
      }
      fetchDetails();
    }
  }, [selectedMatch, activeSport]);

  useEffect(() => {
    async function fetchNews() {
      setLoadingNews(true);
      try {
        const id = selectedMatch?.team1Id || 'hA1Zm19f';
        const res = await fetch(`/api/news?id=${id}`);
        const data = await res.json();
        if (data.news) setNews(data.news);
      } catch (e) {
        console.error('Failed to fetch news', e);
      } finally {
        setLoadingNews(false);
      }
    }
    fetchNews();
  }, [selectedMatch]);

  useEffect(() => {
    if (searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${searchQuery}&sport=${activeSport}`);
        const data = await res.json();
        if (data.results) setSearchResults(data.results);
      } catch (e) {
        console.error('Search error', e);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, activeSport]);

  const filteredMatches = liveMatches.filter((match) => {
    if (activeMenuTab === "Live Scores") {
      return match.status === "LIVE";
    }
    if (activeMenuTab === "Upcoming") {
      return match.status === "Scheduled";
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-black overflow-x-hidden font-sans relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-yellow-200/20 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="w-full px-8 py-8 relative z-10">
        {/* ROW 1: TOP NAVIGATION */}
        <nav className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6 border-b border-black/5">
          {/* Logo */}
          <div className="px-6 py-3 rounded-2xl border border-black/5 text-[24px] font-light bg-white/40 backdrop-blur-xl text-black tracking-tighter shrink-0">
            LiNova
          </div>

          {/* Navigation Options */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-white/40 border border-white/60 px-2 py-2 rounded-[22px] backdrop-blur-xl">
            {["Dashboard", "Live Scores", "Upcoming", "Leagues", "News", "Stats", "Teams"].map((item, i) => (
              <button 
                key={i} 
                onClick={() => handleMenuClick(item)}
                className={`px-6 py-3 rounded-2xl text-[15px] transition-all cursor-pointer font-medium ${activeMenuTab === item ? "bg-[#1e1e1e] text-white shadow-lg scale-105" : "text-black hover:bg-white/70"}`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Profile Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="w-12 h-12 rounded-full bg-white/50 border border-black/5 flex items-center justify-center hover:bg-white transition-colors shadow-sm text-black">
              <Settings size={20} strokeWidth={1.2} />
            </button>
            <button className="w-12 h-12 rounded-full bg-white/50 border border-black/5 flex items-center justify-center hover:bg-white transition-colors shadow-sm text-black relative">
              <Bell size={20} strokeWidth={1.2} />
              <div className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-[#f7f4ed]" />
            </button>
            <button className="w-12 h-12 rounded-full bg-white/50 border border-black/5 flex items-center justify-center hover:bg-white transition-colors shadow-sm text-black">
              <User size={20} strokeWidth={1.2} />
            </button>
          </div>
        </nav>

        {/* ROW 2: SEARCH OPTIONS BELOW */}
        <div className="mt-6 flex justify-center">
          <div className="relative w-full max-w-2xl" ref={searchRef}>
            <div className="flex items-center bg-white/50 border border-black/5 rounded-[22px] px-6 py-4 backdrop-blur-xl focus-within:bg-white focus-within:shadow-xl transition-all">
              <SearchIcon size={22} className="text-black/40 shrink-0" />
              <input 
                type="text" 
                placeholder="Search teams, leagues, or matches..." 
                className="bg-transparent border-none outline-none px-4 py-1 text-base w-full text-black placeholder-black/40"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearch(true);
                }}
                onFocus={() => setShowSearch(true)}
              />
              {searchQuery && (
                <button 
                  onClick={() => { setSearchQuery(""); setSearchResults([]); }} 
                  className="w-6 h-6 rounded-full bg-black/5 flex items-center justify-center text-black/40 hover:bg-black/10 hover:text-black shrink-0 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            
            {showSearch && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-3 bg-[#fdfcf9] rounded-[30px] shadow-[0_30px_70px_rgba(0,0,0,0.15)] border border-black/5 p-4 z-[100] max-h-[350px] overflow-y-auto custom-scrollbar">
                <div className="text-[10px] font-bold text-black/30 uppercase tracking-widest mb-3 px-3">Search Results</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {searchResults.map((res: any, i: number) => (
                    <div 
                      key={i} 
                      className="flex items-center gap-3 p-3 hover:bg-black/5 rounded-2xl cursor-pointer transition-all border border-transparent hover:border-black/5 bg-white/40" 
                      onClick={() => { 
                        setShowSearch(false); 
                        setSearchQuery(""); 
                        const match = liveMatches.find(m => m.team1Id === res.id || m.team2Id === res.id || m.team1.toLowerCase().includes(res.title.toLowerCase()) || m.team2.toLowerCase().includes(res.title.toLowerCase()));
                        if (match) {
                          setSelectedMatch(match);
                        }
                      }}
                    >
                      <div className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                        {res.logo_url ? (
                          <img src={`https://static.flashscore.com/res/image/data/${res.logo_url}`} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-full h-full bg-black/5 rounded-full" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-black truncate">{res.title}</p>
                        <p className="text-[9px] text-black/30 uppercase font-bold tracking-wider mt-0.5">{res.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col lg:flex-row justify-between gap-10">
          <div>
            <h1 className="text-6xl md:text-[72px] leading-[1] font-light text-black tracking-tight">Welcome back, Fan!</h1>
            <p className="text-[20px] text-black mt-4 font-normal opacity-60">Stay updated with all live sports action</p>
          </div>

          <div className="flex flex-wrap gap-12 md:gap-20 lg:pr-8">
            {[["128", "Live Matches"], ["32", "Sports"], ["256", "Teams"]].map((item, i) => (
              <div key={i} className="text-center">
                <h2 className="text-6xl md:text-[80px] font-light text-black leading-none">{item[0]}</h2>
                <p className="text-black mt-2 font-medium uppercase tracking-[0.2em] text-[10px] opacity-50">{item[1]}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5 mt-16">
          {ALL_SPORTS.slice(0, 7).map((item, i) => (
            <div
              key={i}
              onClick={() => setActiveSport(item.id)}
              className={`h-[120px] rounded-[32px] border flex flex-col items-center justify-center transition-all cursor-pointer hover:scale-105 ${activeSport === item.id ? "bg-[#1f1f1f] text-white border-transparent shadow-2xl" : "bg-white/40 border-black/5 backdrop-blur-xl hover:bg-white/60 text-black shadow-sm"}`}
            >
              <div className="mb-2">{item.icon}</div>
              <p className="text-[14px] font-medium tracking-wide uppercase">{item.name}</p>
            </div>
          ))}
          <div
            onClick={() => setShowMoreSports(true)}
            className="h-[120px] rounded-[32px] border bg-white/40 border-black/5 backdrop-blur-xl hover:bg-white/60 text-black shadow-sm flex flex-col items-center justify-center transition-all cursor-pointer hover:scale-105"
          >
            <div className="mb-2"><MoreHorizontal size={28} strokeWidth={1} /></div>
            <p className="text-[14px] font-medium tracking-wide uppercase">More</p>
          </div>
        </div>

        {/* MORE SPORTS MODAL */}
        {showMoreSports && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-[40px] w-full max-w-4xl max-h-[80vh] overflow-hidden shadow-2xl border border-black/5 flex flex-col">
              <div className="p-8 border-b border-black/5 flex justify-between items-center bg-[#fdfcf9]">
                <h3 className="text-3xl font-light tracking-tight">All Sports</h3>
                <button onClick={() => setShowMoreSports(false)} className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 custom-scrollbar">
                {ALL_SPORTS.map((sport) => (
                  <button
                    key={sport.id}
                    onClick={() => {
                      setActiveSport(sport.id);
                      setShowMoreSports(false);
                    }}
                    className={`flex items-center gap-4 p-5 rounded-2xl border transition-all hover:scale-[1.02] ${activeSport === sport.id ? "bg-black text-white border-transparent shadow-xl" : "bg-white border-black/5 hover:border-black/20"}`}
                  >
                    <div className={activeSport === sport.id ? "text-white" : "text-black/40"}>{sport.icon}</div>
                    <span className="font-bold text-sm uppercase tracking-wider">{sport.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* IPL POINTS TABLE MODAL */}
        {showPointsTable && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#f7f4ed] rounded-[40px] w-full max-w-4xl max-h-[85vh] overflow-hidden shadow-2xl border border-black/5 flex flex-col">
              {/* Header */}
              <div className="p-8 border-b border-black/5 flex justify-between items-center bg-white/40 backdrop-blur-xl">
                <div>
                  <h3 className="text-3xl font-light tracking-tight text-black flex items-center gap-3">
                    <Trophy size={32} className="text-[#efc93f]" />
                    IPL Points Table
                  </h3>
                  <p className="text-sm text-black/50 mt-1">Indian Premier League • Season Standings</p>
                </div>
                <button 
                  onClick={() => setShowPointsTable(false)} 
                  className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors text-black"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Points Table Content */}
              <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1">
                <div className="w-full overflow-x-auto rounded-[24px] border border-black/5 shadow-sm bg-white/60 backdrop-blur-xl">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-black/5 border-b border-black/5 text-[12px] font-bold uppercase tracking-wider text-black/60">
                        <th className="py-4 px-6 text-center w-16">Pos</th>
                        <th className="py-4 px-6">Team</th>
                        <th className="py-4 px-6 text-center">Played</th>
                        <th className="py-4 px-6 text-center">Won</th>
                        <th className="py-4 px-6 text-center">Lost</th>
                        <th className="py-4 px-6 text-center">N/R</th>
                        <th className="py-4 px-6 text-center">Net RR</th>
                        <th className="py-4 px-6 text-center font-bold text-black">Pts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {[
                        { pos: 1, name: "Kolkata Knight Riders", short: "KKR", p: 14, w: 9, l: 3, nr: 2, nrr: "+1.428", pts: 20, logo: "https://static.flashscore.com/res/image/data/ILzwn1Sc-G0NrGlTA.png", color: "bg-purple-900" },
                        { pos: 2, name: "Sunrisers Hyderabad", short: "SRH", p: 14, w: 8, l: 5, nr: 1, nrr: "+0.414", pts: 17, logo: "https://static.flashscore.com/res/image/data/CQzs1DA6-AcZJRgxD.png", color: "bg-orange-500" },
                        { pos: 3, name: "Rajasthan Royals", short: "RR", p: 14, w: 8, l: 5, nr: 1, nrr: "+0.273", pts: 17, logo: "https://static.flashscore.com/res/image/data/bB82EF6k-8OVEm6qN.png", color: "bg-pink-600" },
                        { pos: 4, name: "Royal Challengers Bengaluru", short: "RCB", p: 14, w: 7, l: 7, nr: 0, nrr: "+0.459", pts: 14, logo: "https://static.flashscore.com/res/image/data/WfKVKFWE-GGyID1wJ.png", color: "bg-red-700" },
                        { pos: 5, name: "Chennai Super Kings", short: "CSK", p: 14, w: 7, l: 7, nr: 0, nrr: "+0.415", pts: 14, logo: "https://static.flashscore.com/res/image/data/d8JreOoh-4pWzmqkM.png", color: "bg-yellow-500" },
                        { pos: 6, name: "Delhi Capitals", short: "DC", p: 14, w: 7, l: 7, nr: 0, nrr: "-0.377", pts: 14, logo: "https://static.flashscore.com/res/image/data/WfyEMZ4n-2iCNLlaG.png", color: "bg-blue-700" },
                        { pos: 7, name: "Lucknow Super Giants", short: "LSG", p: 14, w: 7, l: 7, nr: 0, nrr: "-0.667", pts: 14, logo: "https://static.flashscore.com/res/image/data/UH8wqCmh-61AlpPrs.png", color: "bg-cyan-600" },
                        { pos: 8, name: "Gujarat Titans", short: "GT", p: 14, w: 5, l: 7, nr: 2, nrr: "-0.064", pts: 12, logo: "https://static.flashscore.com/res/image/data/dtjYvMSc-nVKgmpSL.png", color: "bg-slate-800" },
                        { pos: 9, name: "Punjab Kings", short: "PBKS", p: 14, w: 5, l: 9, nr: 0, nrr: "-0.353", pts: 10, logo: "https://static.flashscore.com/res/image/data/h4M6QbPt-A3tEmY7R.png", color: "bg-red-500" },
                        { pos: 10, name: "Mumbai Indians", short: "MI", p: 14, w: 4, l: 10, nr: 0, nrr: "-0.331", pts: 8, logo: "https://static.flashscore.com/res/image/data/CC1ZReUc-hxJVnZXH.png", color: "bg-blue-600" }
                      ].map((team, idx) => (
                        <tr 
                          key={idx} 
                          className={`text-[15px] font-medium text-black transition-colors hover:bg-black/5 ${team.pos <= 4 ? "bg-green-500/5 hover:bg-green-500/10" : ""}`}
                        >
                          <td className="py-4 px-6 text-center font-bold">
                            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs ${team.pos <= 4 ? "bg-green-600/10 text-green-700" : "bg-black/5 text-black/40"}`}>
                              {team.pos}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-4">
                              <div className="w-9 h-9 rounded-full bg-white border border-black/5 p-1 flex items-center justify-center overflow-hidden shrink-0">
                                {team.logo ? (
                                  <img src={team.logo} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                                ) : (
                                  <div className={`w-full h-full rounded-full ${team.color}`} />
                                )}
                              </div>
                              <div>
                                <span className="font-bold text-black block md:hidden">{team.short}</span>
                                <span className="font-bold text-black hidden md:block">{team.name}</span>
                              </div>
                              {team.pos <= 4 && (
                                <span className="inline-flex items-center justify-center px-2 py-0.5 rounded text-[9px] font-bold bg-green-500 text-white uppercase tracking-wider ml-2 shrink-0">Playoffs</span>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-6 text-center text-black/60">{team.p}</td>
                          <td className="py-4 px-6 text-center text-black/60">{team.w}</td>
                          <td className="py-4 px-6 text-center text-black/60">{team.l}</td>
                          <td className="py-4 px-6 text-center text-black/60">{team.nr}</td>
                          <td className={`py-4 px-6 text-center text-[14px] font-bold ${team.nrr.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{team.nrr}</td>
                          <td className="py-4 px-6 text-center font-bold text-black text-[16px]">{team.pts}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEAGUES MODAL */}
        {showLeaguesModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-[40px] w-full max-w-2xl max-h-[70vh] overflow-hidden shadow-2xl border border-black/5 flex flex-col">
              <div className="p-8 border-b border-black/5 flex justify-between items-center bg-[#fdfcf9]">
                <div>
                  <h3 className="text-3xl font-light tracking-tight text-black flex items-center gap-3">
                    <List size={28} className="text-yellow-500" />
                    Active Leagues
                  </h3>
                  <p className="text-xs text-black/40 mt-1">
                    Leagues currently active in the selected sport
                  </p>
                </div>
                <button onClick={() => setShowLeaguesModal(false)} className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors text-black">
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 overflow-y-auto space-y-3 custom-scrollbar flex-1">
                {liveMatches.length > 0 ? (
                  [...new Set(liveMatches.map((m: any) => m.league))].map((league: any, idx: number) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        setShowLeaguesModal(false);
                      }}
                      className="flex items-center justify-between p-5 rounded-2xl border border-black/5 bg-[#faf7f2] hover:bg-white hover:border-black/20 hover:scale-[1.01] transition-all cursor-pointer shadow-sm group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-600 font-bold shrink-0">
                          {idx + 1}
                        </div>
                        <span className="font-bold text-black group-hover:text-yellow-600 transition-colors uppercase tracking-wide text-[14px]">
                          {league}
                        </span>
                      </div>
                      <span className="text-[13px] bg-black/5 px-4 py-2 rounded-xl font-bold text-black/50">
                        {liveMatches.filter((m: any) => m.league === league).length} Match(es)
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="py-10 text-center opacity-30 text-xs font-bold uppercase tracking-widest text-black">
                    No active leagues.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STATS LEADERBOARD MODAL */}
        {showStatsModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#f7f4ed] rounded-[40px] w-full max-w-3xl max-h-[80vh] overflow-hidden shadow-2xl border border-black/5 flex flex-col">
              <div className="p-8 border-b border-black/5 flex justify-between items-center bg-white/40 backdrop-blur-xl">
                <div>
                  <h3 className="text-3xl font-light tracking-tight text-black flex items-center gap-3">
                    <BarChart3 size={28} className="text-[#efc93f]" />
                    Sports Standings & Stats
                  </h3>
                  <p className="text-xs text-black/50 mt-1">
                    {activeSport === "13" ? "IPL 2024 Leaderboards" : "Top Performers & Stats"}
                  </p>
                </div>
                <button onClick={() => setShowStatsModal(false)} className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors text-black">
                  <X size={24} />
                </button>
              </div>

              <div className="p-8 overflow-y-auto space-y-8 custom-scrollbar flex-1">
                {activeSport === "13" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Orange Cap */}
                    <div className="bg-white/60 p-6 rounded-[32px] border border-black/5 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center">
                          <Trophy size={20} />
                        </div>
                        <h4 className="text-[20px] font-bold text-black">Orange Cap (Most Runs)</h4>
                      </div>
                      <div className="space-y-4">
                        {[
                          { name: "Virat Kohli", team: "RCB", stat: "741 runs", logo: "https://static.flashscore.com/res/image/data/WfKVKFWE-GGyID1wJ.png" },
                          { name: "Ruturaj Gaikwad", team: "CSK", stat: "583 runs", logo: "https://static.flashscore.com/res/image/data/d8JreOoh-4pWzmqkM.png" },
                          { name: "Travis Head", team: "SRH", stat: "567 runs", logo: "https://static.flashscore.com/res/image/data/CQzs1DA6-AcZJRgxD.png" }
                        ].map((p, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-[#faf7f2] border border-transparent hover:border-black/5 transition-all">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-xs font-bold text-black/30 w-5 shrink-0">{idx + 1}</span>
                              <img src={p.logo} alt="" className="w-6 h-6 object-contain shrink-0" referrerPolicy="no-referrer" />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-black truncate">{p.name}</p>
                                <p className="text-[9px] font-bold text-black/30 uppercase tracking-wide mt-0.5">{p.team}</p>
                              </div>
                            </div>
                            <span className="text-sm font-bold text-orange-600 bg-orange-500/10 px-3 py-1 rounded-xl shrink-0">{p.stat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Purple Cap */}
                    <div className="bg-white/60 p-6 rounded-[32px] border border-black/5 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
                          <Trophy size={20} />
                        </div>
                        <h4 className="text-[20px] font-bold text-black">Purple Cap (Wickets)</h4>
                      </div>
                      <div className="space-y-4">
                        {[
                          { name: "Harshal Patel", team: "PBKS", stat: "24 wkts", logo: "https://static.flashscore.com/res/image/data/h4M6QbPt-A3tEmY7R.png" },
                          { name: "Varun Chakaravarthy", team: "KKR", stat: "21 wkts", logo: "https://static.flashscore.com/res/image/data/ILzwn1Sc-G0NrGlTA.png" },
                          { name: "Jasprit Bumrah", team: "MI", stat: "20 wkts", logo: "https://static.flashscore.com/res/image/data/CC1ZReUc-hxJVnZXH.png" }
                        ].map((p, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-[#faf7f2] border border-transparent hover:border-black/5 transition-all">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-xs font-bold text-black/30 w-5 shrink-0">{idx + 1}</span>
                              <img src={p.logo} alt="" className="w-6 h-6 object-contain shrink-0" referrerPolicy="no-referrer" />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-black truncate">{p.name}</p>
                                <p className="text-[9px] font-bold text-black/30 uppercase tracking-wide mt-0.5">{p.team}</p>
                              </div>
                            </div>
                            <span className="text-sm font-bold text-purple-600 bg-purple-500/10 px-3 py-1 rounded-xl shrink-0">{p.stat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white/60 p-8 rounded-[32px] border border-black/5 shadow-sm max-w-lg mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                        <Trophy size={20} />
                      </div>
                      <h4 className="text-[20px] font-bold text-black font-sans">Top Goal Scorers</h4>
                    </div>
                    <div className="space-y-4">
                      {[
                        { name: "Erling Haaland", team: "Man City", stat: "27 goals", logo: "https://static.flashscore.com/res/image/data/dfps2Y9N-AkyQ8yz9.png" },
                        { name: "Cole Palmer", team: "Chelsea", stat: "22 goals", logo: "https://static.flashscore.com/res/image/data/W2LfAOQq-URNmjRbg.png" },
                        { name: "Alexander Isak", team: "Newcastle", stat: "21 goals", logo: "https://static.flashscore.com/res/image/data/tbR3gUTH-EoYxhN5r.png" }
                      ].map((p, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-[#faf7f2] border border-transparent hover:border-black/5 transition-all">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-xs font-bold text-black/30 w-5 shrink-0">{idx + 1}</span>
                            <img src={p.logo} alt="" className="w-6 h-6 object-contain shrink-0" referrerPolicy="no-referrer" />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-black truncate">{p.name}</p>
                              <p className="text-[9px] font-bold text-black/30 uppercase tracking-wide mt-0.5">{p.team}</p>
                            </div>
                          </div>
                          <span className="text-sm font-bold text-blue-600 bg-blue-500/10 px-3 py-1 rounded-xl shrink-0">{p.stat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ACTIVE TEAMS MODAL */}
        {showTeamsModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-[40px] w-full max-w-3xl max-h-[80vh] overflow-hidden shadow-2xl border border-black/5 flex flex-col">
              <div className="p-8 border-b border-black/5 flex justify-between items-center bg-[#fdfcf9]">
                <div>
                  <h3 className="text-3xl font-light tracking-tight text-black flex items-center gap-3">
                    <Users size={28} className="text-blue-500" />
                    Active Teams
                  </h3>
                  <p className="text-xs text-black/40 mt-1">
                    Active franchises and teams in the selected sport matches
                  </p>
                </div>
                <button onClick={() => setShowTeamsModal(false)} className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors text-black">
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 overflow-y-auto custom-scrollbar flex-1">
                {liveMatches.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {(() => {
                      const allTeams: any[] = [];
                      liveMatches.forEach((m: any) => {
                        allTeams.push({ name: m.team1, logo: m.logo1 });
                        allTeams.push({ name: m.team2, logo: m.logo2 });
                      });
                      const uniqueTeams = Array.from(new Map(allTeams.map(t => [t.name, t])).values());
                      return uniqueTeams.map((team: any, idx: number) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setShowTeamsModal(false);
                            const match = liveMatches.find(m => m.team1 === team.name || m.team2 === team.name);
                            if (match) setSelectedMatch(match);
                          }}
                          className="flex items-center gap-3 p-4 rounded-2xl border border-black/5 bg-[#faf7f2] hover:bg-white hover:border-black/20 hover:scale-[1.02] transition-all shadow-sm cursor-pointer group"
                        >
                          <div className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                            {team.logo ? (
                              <img src={team.logo} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-full h-full bg-black/5 rounded-full" />
                            )}
                          </div>
                          <span className="font-bold text-xs uppercase text-black group-hover:text-yellow-600 transition-colors truncate">
                            {team.name}
                          </span>
                        </div>
                      ));
                    })()}
                  </div>
                ) : (
                  <div className="py-10 text-center opacity-30 text-xs font-bold uppercase tracking-widest text-black">
                    No active teams.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2.4fr)] gap-8 mt-12">
          <div className="space-y-8">
            <div className="bg-white/40 backdrop-blur-xl rounded-[40px] p-8 border border-black/5 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[32px] font-light text-black tracking-tight">Match Center</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[14px] text-black font-medium opacity-60 uppercase tracking-widest">Live Updates</span>
                </div>
              </div>

              <div className="space-y-8 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
                {liveMatches.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 opacity-50 text-black">
                    <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="text-black font-medium">Syncing with Flashscore...</p>
                  </div>
                ) : filteredMatches.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 opacity-50 text-black text-center px-4">
                    {activeMenuTab === "Live Scores" ? (
                      <>
                        <Activity size={48} strokeWidth={1} className="text-black/40 mb-4 animate-pulse" />
                        <p className="text-black font-semibold text-lg">No Live Matches</p>
                        <p className="text-xs text-black/40 mt-1 max-w-[200px]">There are no matches currently going live for this sport. Click Dashboard to view all matches.</p>
                      </>
                    ) : (
                      <>
                        <Zap size={48} strokeWidth={1} className="text-black/40 mb-4" />
                        <p className="text-black font-semibold text-lg">No Upcoming Matches</p>
                        <p className="text-xs text-black/40 mt-1 max-w-[200px]">There are no scheduled upcoming matches for this sport today. Click Dashboard to see completed games.</p>
                      </>
                    )}
                  </div>
                ) : (
                  Object.entries(
                    filteredMatches.reduce((acc: any, match: any) => {
                      if (!acc[match.league]) acc[match.league] = [];
                      acc[match.league].push(match);
                      return acc;
                    }, {})
                  ).map(([league, matches]: [string, any], index) => (
                    <div key={index} className="space-y-3">
                      <div className="bg-black/5 px-4 py-2 rounded-xl">
                        <p className="text-[13px] font-bold tracking-wider text-black uppercase">{league}</p>
                      </div>
                      <div className="space-y-2">
                        {matches.map((match: any, i: number) => (
                          <div key={i} onClick={() => setSelectedMatch(match)} className={`rounded-[20px] px-6 py-4 transition-all cursor-pointer border shadow-sm flex items-center justify-between group ${selectedMatch?.id === match.id ? "bg-black text-white" : "bg-white/60 border-transparent hover:bg-white hover:border-black/5 text-black"}`}>
                            <div className="flex items-center gap-6 flex-1">
                              <div className={`text-xs font-bold w-12 text-center ${selectedMatch?.id === match.id ? "text-white" : "text-black/40"}`}>
                                {match.status === 'LIVE' ? <span className="text-red-500 animate-pulse">LIVE</span> : match.status === 'Finished' ? 'FT' : match.time}
                              </div>
                              <div className="flex-1 space-y-1">
                                <div className="flex justify-between items-center pr-4">
                                  <div className="flex items-center gap-3">
                                    {match.logo1 && <img src={match.logo1} alt="" className="w-5 h-5 object-contain" referrerPolicy="no-referrer" />}
                                    <p className="text-[15px] font-medium">{match.team1}</p>
                                  </div>
                                  <span className="text-[17px] font-bold">{match.score1}</span>
                                </div>
                                <div className="flex justify-between items-center pr-4">
                                  <div className="flex items-center gap-3">
                                    {match.logo2 && <img src={match.logo2} alt="" className="w-5 h-5 object-contain" referrerPolicy="no-referrer" />}
                                    <p className="text-[15px] font-medium">{match.team2}</p>
                                  </div>
                                  <span className="text-[17px] font-bold">{match.score2}</span>
                                </div>
                                {activeSport === '13' && match.overs && (
                                   <div className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${selectedMatch?.id === match.id ? "text-white/40" : "text-black/20"}`}>
                                      Overs: {match.overs} {match.wickets && `| Wickets: ${match.wickets}`}
                                   </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-[#f3eedf] rounded-[40px] p-8 border border-black/5 overflow-hidden relative min-h-[300px] shadow-sm group">
              <h3 className="text-[34px] font-light text-black relative z-10 leading-tight">LiPulse <br /> Mobile App</h3>
              <p className="text-black mt-4 relative z-10 max-w-[220px] font-normal opacity-60 leading-relaxed">Experience real-time alerts & live updates on the go.</p>
              <button className="mt-10 bg-[#f5cc48] px-10 py-5 rounded-2xl text-[18px] font-medium flex items-center gap-4 shadow-xl hover:scale-105 transition-transform relative z-10 text-black">Get the App →</button>
              <div className="absolute right-[-40px] bottom-[-60px] w-[240px] h-[400px] bg-[#121212] rounded-[48px] rotate-[-15deg] border-[12px] border-[#222] shadow-[0_50px_100px_rgba(0,0,0,0.5)] group-hover:rotate-[-10deg] transition-transform duration-700" />
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white/40 backdrop-blur-xl rounded-[40px] p-8 md:p-10 border border-black/5 relative overflow-hidden shadow-sm min-h-[600px] flex flex-col">
              {liveMatches.length === 0 ? (
                <div className="flex h-full items-center justify-center text-black/40">Loading Match Details...</div>
              ) : (
                (() => {
                  const displayMatch = selectedMatch || liveMatches[0];
                  const details = matchDetails;
                  return (
                    <>
                      <div className="flex justify-between items-center relative z-10 mb-12">
                        <div className="flex items-center gap-5">
                          <div className={`${displayMatch.status === 'LIVE' ? 'bg-red-500 animate-pulse' : 'bg-black/80'} text-white px-5 py-2 rounded-xl text-[13px] font-semibold tracking-widest`}>
                            {displayMatch.status === 'LIVE' ? 'LIVE' : displayMatch.status === 'Finished' ? 'FULL TIME' : 'UPCOMING'}
                          </div>
                          <p className="text-black font-medium opacity-40 uppercase tracking-widest text-xs">{displayMatch.league}</p>
                        </div>
                        <div className="flex gap-3">
                          <button className="w-11 h-11 rounded-xl bg-white/60 flex items-center justify-center hover:bg-white transition-colors shadow-sm text-black"><ChevronLeft size={22} strokeWidth={1} /></button>
                          <button className="w-11 h-11 rounded-xl bg-white/60 flex items-center justify-center hover:bg-white transition-colors shadow-sm text-black"><ChevronRight size={22} strokeWidth={1} /></button>
                        </div>
                      </div>

                      <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
                        <div className="text-center w-full md:w-1/3">
                          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white mx-auto mb-6 shadow-2xl flex items-center justify-center p-2 border-4 border-white/50 overflow-hidden">
                             {displayMatch.logo1 ? <img src={displayMatch.logo1} alt="" className="w-full h-full object-contain drop-shadow-md" /> : <div className="w-full h-full rounded-full border border-black/10 opacity-30 bg-yellow-400" />}
                          </div>
                          <h4 className="text-[18px] md:text-[20px] font-medium text-black whitespace-nowrap overflow-hidden text-ellipsis">{displayMatch.team1}</h4>
                          <h2 className="text-4xl md:text-[64px] font-light leading-none mt-4 text-black tracking-tighter">{displayMatch.score1}</h2>
                          {displayMatch.overs && <p className="text-[13px] text-black/40 mt-2 font-bold tracking-widest uppercase">Overs: {displayMatch.overs}</p>}
                        </div>

                        <div className="text-[32px] md:text-[40px] font-light text-black/10 my-6 md:my-0 w-full md:w-1/3 text-center flex flex-col items-center">
                          VS
                          {displayMatch.time && <span className="text-[14px] text-black/40 font-medium tracking-widest uppercase mt-4 block">{displayMatch.time}</span>}
                          {displayMatch.statusNote && <span className="text-[11px] text-yellow-600/80 font-bold mt-4 block max-w-[200px] leading-tight text-center uppercase tracking-tighter">{displayMatch.statusNote}</span>}
                        </div>

                        <div className="text-center w-full md:w-1/3">
                          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white mx-auto mb-6 shadow-2xl flex items-center justify-center p-2 border-4 border-white/50 overflow-hidden">
                             {displayMatch.logo2 ? <img src={displayMatch.logo2} alt="" className="w-full h-full object-contain drop-shadow-md" /> : <div className="w-full h-full rounded-full border border-black/10 opacity-30 bg-blue-600" />}
                          </div>
                          <h4 className="text-[18px] md:text-[20px] font-medium text-black whitespace-nowrap overflow-hidden text-ellipsis">{displayMatch.team2}</h4>
                          <h2 className="text-4xl md:text-[64px] font-light leading-none mt-4 text-black tracking-tighter">{displayMatch.score2}</h2>
                          {displayMatch.wickets && <p className="text-[13px] text-black/40 mt-2 font-bold tracking-widest uppercase">Wickets: {displayMatch.wickets}</p>}
                        </div>
                      </div>

                      <div className="mt-16 flex items-center justify-start md:justify-center gap-2 p-1.5 bg-black/5 rounded-2xl w-full md:w-fit overflow-x-auto mx-auto relative z-10 max-w-full custom-scrollbar">
                        {[{ id: "summary", icon: <List size={18} />, label: "Summary" }, { id: "stats", icon: <BarChart3 size={18} />, label: "Stats" }, { id: "lineups", icon: <Users size={18} />, label: "Lineups" }, { id: "odds", icon: <Activity size={18} />, label: "Odds" }].map((tab) => (
                          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-xl text-[13px] md:text-[14px] font-medium transition-all cursor-pointer shrink-0 ${activeTab === tab.id ? "bg-white text-black shadow-md" : "text-black/40 hover:text-black/60"}`}>
                            {tab.icon} {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="mt-10 flex-1 overflow-y-auto custom-scrollbar relative z-10 min-h-[300px]">
                        {loadingDetails ? (
                          <div className="flex flex-col items-center justify-center h-full py-10 opacity-50"><div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin mb-4" /><p className="text-black font-medium">Fetching Data...</p></div>
                        ) : details ? (
                          <>
                            {activeTab === 'summary' && (
                              <div className="space-y-6 px-4">
                                {activeSport === '13' && details.summaryBreakdown && (
                                  <div className="mb-6 bg-black/5 p-5 rounded-2xl border border-black/5">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-3">Innings Breakdown</p>
                                    <div className="space-y-2">
                                      {details.summaryBreakdown.map((s: any, i: number) => (
                                        <div key={i} className="flex justify-between items-center bg-white/40 p-3 rounded-xl border border-white/60">
                                          <span className="text-[13px] font-bold">{s.period || `Inns ${i+1}`}</span>
                                          <div className="flex gap-4"><span className="text-[15px] font-light"><span className="text-[10px] uppercase opacity-30 mr-1">H</span>{s.home || '-'}</span><span className="text-[15px] font-light"><span className="text-[10px] uppercase opacity-30 mr-1">A</span>{s.away || '-'}</span></div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                                {details.events?.length > 0 ? details.events.map((ev: any, i: number) => (
                                  <div key={i} className={`flex items-center gap-6 ${ev.team === '2' ? 'flex-row-reverse text-right' : ''}`}>
                                    <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center text-[13px] font-bold shrink-0">{ev.time}</div>
                                    <div className={`flex-1 p-5 rounded-2xl border border-black/5 ${ev.team === '1' ? 'bg-yellow-50/50' : 'bg-blue-50/50'}`}>
                                      <div className="flex items-center gap-3 mb-1"><span className="font-bold text-black uppercase text-[11px] tracking-widest">{ev.description || 'Event'}</span>{ev.typeId === '3' && <Goal size={14} className="text-green-600" />}</div>
                                      <p className="text-[17px] font-medium text-black">{ev.playerName}</p>
                                      {(ev.scoreHome || ev.scoreAway) && <p className="text-[13px] text-black/40 mt-1 font-bold">Score: {ev.scoreHome} - {ev.scoreAway}</p>}
                                    </div>
                                  </div>
                                )) : <div className="text-center py-20 text-black/30 font-medium">No major incidents yet.</div>}
                              </div>
                            )}
                            {activeTab === 'stats' && (
                              <div className="space-y-8 px-4 py-4">
                                {details.stats?.length > 0 ? details.stats.map((stat: any, i: number) => (
                                  <div key={i} className="space-y-3">
                                    <div className="flex justify-between text-[14px] font-medium uppercase tracking-widest text-black/40"><span>{stat.home}</span><span className="text-black">{stat.name}</span><span>{stat.away}</span></div>
                                    {(() => {
                                      const homeVal = parseFloat(stat.home) || 0;
                                      const awayVal = parseFloat(stat.away) || 0;
                                      const totalVal = homeVal + awayVal;
                                      const homePct = totalVal > 0 ? (homeVal / totalVal) * 100 : 50;
                                      const awayPct = totalVal > 0 ? (awayVal / totalVal) * 100 : 50;
                                      return (
                                        <div className="h-2 w-full bg-black/5 rounded-full overflow-hidden flex">
                                          <div className="h-full bg-yellow-400 transition-all duration-1000" style={{ width: `${homePct}%` }} />
                                          <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${awayPct}%` }} />
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )) : <div className="text-center py-20 text-black/30 font-medium">Stats not available.</div>}
                              </div>
                            )}
                            {activeTab === 'lineups' && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-4 py-4">
                                {['home', 'away'].map((teamKey) => {
                                  const team = details.lineups[teamKey];
                                  return (
                                    <div key={teamKey} className="space-y-8">
                                      <h5 className={`text-[18px] font-bold text-black border-b border-black/5 pb-4 uppercase tracking-tighter ${teamKey === 'away' ? 'text-right' : ''}`}>{teamKey === 'home' ? displayMatch.team1 : displayMatch.team2} {team.formation && <span className="ml-2 text-[10px] bg-black text-white px-2 py-0.5 rounded">{team.formation}</span>}</h5>
                                      <div className="space-y-4">
                                        {team.starting.map((p: any, i: number) => (
                                          <div key={i} className={`flex items-center gap-4 ${teamKey === 'away' ? 'flex-row-reverse' : ''}`}><div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-xs font-bold">{p.number}</div><div className={teamKey === 'away' ? 'text-right' : ''}><p className="text-[16px] font-medium">{p.name}</p><p className="text-[11px] text-black/30 font-bold uppercase">{p.shortName}</p></div></div>
                                        ))}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                            {activeTab === 'odds' && (
                              <div className="space-y-6 px-4 py-4">
                                {details.odds?.length > 0 ? details.odds.map((o: any, i: number) => (
                                  <div key={i} className="bg-white/60 p-5 rounded-2xl border border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
                                    <div className="font-bold text-black uppercase tracking-widest text-xs">{o.bookmaker}</div>
                                    <div className="flex gap-4"><div className="bg-black/5 px-6 py-2 rounded-xl text-center"><p className="text-[10px] uppercase font-bold text-black/20">1</p><p className="text-[16px] font-medium text-black">{o.home}</p></div>{o.draw && <div className="bg-black/5 px-6 py-2 rounded-xl text-center"><p className="text-[10px] uppercase font-bold text-black/20">X</p><p className="text-[16px] font-medium text-black">{o.draw}</p></div>}<div className="bg-black/5 px-6 py-2 rounded-xl text-center"><p className="text-[10px] uppercase font-bold text-black/20">2</p><p className="text-[16px] font-medium text-black">{o.away}</p></div></div>
                                  </div>
                                )) : <div className="text-center py-20 text-black/30 font-medium">Odds not available.</div>}
                              </div>
                            )}
                          </>
                        ) : <div className="flex h-full items-center justify-center text-black/30 font-medium py-20">Select a match to see details.</div>}
                      </div>
                    </>
                  );
                })()
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/40 rounded-[40px] p-8 border border-black/5 shadow-sm">
                <h3 className="text-[28px] font-light text-black mb-10">Historical Context</h3>
                {[["Win Rate", "65%", "45%", "w-[65%]"], ["Avg Goals", "2.4", "1.8", "w-[45%]"], ["Possession", "54%", "46%", "w-[54%]"]].map((item, i) => (
                  <div key={i} className="mb-8"><div className="flex justify-between text-[16px] mb-3 font-medium text-black"><span className="opacity-80">{item[1]}</span><span className="text-black opacity-40 text-sm uppercase tracking-widest">{item[0]}</span><span className="opacity-80">{item[2]}</span></div><div className="h-[4px] bg-black/5 rounded-full overflow-hidden"><div className={`${item[3]} h-full bg-[#efc940] transition-all duration-1000 opacity-60`} /></div></div>
                ))}
              </div>
              <div className="bg-white/40 rounded-[40px] p-8 border border-black/5 shadow-sm">
                <div className="flex justify-between items-center mb-10"><h3 className="text-[28px] font-light text-black">Insights</h3><button className="text-black font-medium hover:underline opacity-40 uppercase tracking-widest text-xs">View All</button></div>
                <div className="space-y-5">
                  {["Home team has won 4 of last 5", "Away team struggling with injuries", "Pitch conditions favor batting"].map((text, i) => (
                    <div key={i} className="bg-white/50 rounded-[28px] px-6 py-6 border border-transparent hover:border-white shadow-sm flex items-center gap-4"><div className="w-2 h-2 rounded-full bg-yellow-500" /><p className="text-black font-medium opacity-80">{text}</p></div>
                  ))}
                </div>
              </div>
              <div 
                onClick={() => setShowPointsTable(true)} 
                className="bg-[#f5efdd] rounded-[40px] p-6 md:p-8 border border-black/5 shadow-sm cursor-pointer hover:bg-[#f1ecd9] transition-all hover:scale-[1.01] duration-300 group"
              >
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-[28px] font-light text-black group-hover:text-yellow-700 transition-colors">Tournament Standings</h3>
                  <button className="text-black font-medium hover:underline opacity-40 uppercase tracking-widest text-xs cursor-pointer">View Full</button>
                </div>
                <div className="space-y-5">
                  {[
                    ["Gujarat Titans", "12", "1", "https://static.flashscore.com/res/image/data/dtjYvMSc-nVKgmpSL.png"],
                    ["Mumbai Indians", "10", "2", "https://static.flashscore.com/res/image/data/CC1ZReUc-hxJVnZXH.png"],
                    ["CSK", "10", "3", "https://static.flashscore.com/res/image/data/d8JreOoh-4pWzmqkM.png"],
                    ["RCB", "8", "4", "https://static.flashscore.com/res/image/data/WfKVKFWE-GGyID1wJ.png"]
                  ].map((item, i) => (
                    <div key={i} className="bg-white/50 rounded-[28px] p-4 md:p-5 flex items-center justify-between hover:bg-white transition-all cursor-pointer shadow-sm border border-transparent hover:border-white min-w-0">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center font-bold text-black/40 shrink-0">
                          {item[2]}
                        </div>
                        <div className="w-9 h-9 rounded-full bg-white border border-black/5 p-1 flex items-center justify-center overflow-hidden shrink-0">
                          <img src={item[3]} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                        </div>
                        <p className="text-[16px] md:text-[18px] font-medium text-black truncate">
                          {item[0]}
                        </p>
                      </div>
                      <div className="text-[16px] font-bold text-black shrink-0 ml-2">
                        {item[1]} Pts
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* LATEST NEWS SECTION */}
        <div id="latest-news-section" className="mt-12 bg-white/40 backdrop-blur-xl rounded-[40px] p-8 md:p-10 border border-black/5 shadow-sm transition-all duration-700">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-[32px] font-light text-black tracking-tight">Latest News</h3>
            <button className="text-black font-medium hover:underline opacity-40 uppercase tracking-widest text-xs">More News</button>
          </div>
          
          {loadingNews ? (
            <div className="py-20 text-center opacity-30 text-xs font-bold uppercase tracking-widest">Loading News...</div>
          ) : news.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {news.slice(0, 4).map((item: any, i: number) => (
                <div 
                  key={i} 
                  className="bg-white/60 hover:bg-white rounded-[32px] p-6 border border-black/5 hover:border-black/10 transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-[340px] shadow-sm group"
                  onClick={() => window.open(`https://www.flashscore.com${item.link}`, '_blank')}
                >
                  <div className="space-y-4">
                    <div className="w-full h-36 rounded-[22px] bg-black/5 overflow-hidden relative">
                      {item.image ? (
                        <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full bg-yellow-400/20" />
                      )}
                    </div>
                    <h4 className="text-[16px] leading-snug font-bold text-black group-hover:text-yellow-600 transition-colors line-clamp-3">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-black/40 font-bold text-[10px] uppercase tracking-widest mt-4">
                    {item.source} • {item.time}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center opacity-30 text-xs font-bold uppercase tracking-widest">No recent news.</div>
          )}
        </div>
      </div>
    </div>
  );
}
