import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const MOCK_ANIME = [
  { id: "1", slug: "attack-on-titan", title: "Attack on Titan", titleEnglish: "Attack on Titan", titleJapanese: "進撃の巨人", synopsis: "In a world where humanity lives inside enormous walled cities to escape Titans — gigantic humanoid creatures — a young boy vows revenge on the Titans after they destroy his hometown and kill his mother.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/10/47347.jpg", type: "TV", status: "FINISHED", episodeCount: 87, episodeDuration: 24, score: 9.0, popularity: 1, season: "spring", year: 2013, studio: "MAPPA", source: "manga", ageRating: "R17+", genres: ["Action", "Drama", "Fantasy"] },
  { id: "2", slug: "fullmetal-alchemist-brotherhood", title: "Fullmetal Alchemist: Brotherhood", titleEnglish: "Fullmetal Alchemist: Brotherhood", titleJapanese: "鋼の錬金術師", synopsis: "Two brothers use alchemy to try to bring their deceased mother back to life, but fail, losing parts of their bodies. They search for the Philosopher's Stone to restore themselves.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg", type: "TV", status: "FINISHED", episodeCount: 64, episodeDuration: 24, score: 9.1, popularity: 2, season: "spring", year: 2009, studio: "Bones", source: "manga", ageRating: "R17+", genres: ["Action", "Adventure", "Drama"] },
  { id: "3", slug: "steins-gate", title: "Steins;Gate", titleEnglish: "Steins;Gate", titleJapanese: "シュタインズ・ゲート", synopsis: "A self-proclaimed mad scientist discovers time travel and unwittingly triggers a chain of events that puts the world at risk.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/5/73199.jpg", type: "TV", status: "FINISHED", episodeCount: 24, episodeDuration: 24, score: 9.1, popularity: 3, season: "spring", year: 2011, studio: "White Fox", source: "visual novel", ageRating: "PG-13", genres: ["Sci-Fi", "Thriller", "Drama"] },
  { id: "4", slug: "demon-slayer", title: "Demon Slayer", titleEnglish: "Demon Slayer", titleJapanese: "鬼滅の刃", synopsis: "A young man becomes a demon slayer to avenge his family and cure his sister who was turned into a demon.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", type: "TV", status: "AIRING", episodeCount: null, episodeDuration: 23, score: 8.7, popularity: 4, season: "spring", year: 2019, studio: "ufotable", source: "manga", ageRating: "R17+", genres: ["Action", "Fantasy", "Supernatural"] },
  { id: "5", slug: "hunter-x-hunter-2011", title: "Hunter x Hunter (2011)", titleEnglish: "Hunter x Hunter", titleJapanese: "ハンター×ハンター", synopsis: "Gon Freecss aspires to become a Hunter, an exceptional being capable of greatness, with the goal of finding his father who left him as a child.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/11/33657.jpg", type: "TV", status: "FINISHED", episodeCount: 148, episodeDuration: 23, score: 9.0, popularity: 5, season: "fall", year: 2011, studio: "Madhouse", source: "manga", ageRating: "PG-13", genres: ["Action", "Adventure", "Fantasy"] },
  { id: "6", slug: "your-lie-in-april", title: "Your Lie in April", titleEnglish: "Your Lie in April", titleJapanese: "四月は君の嘘", synopsis: "A piano prodigy who can no longer hear the sound of his own playing meets a free-spirited violinist who reminds him of the beauty of music.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/3/67177.jpg", type: "TV", status: "FINISHED", episodeCount: 22, episodeDuration: 22, score: 8.7, popularity: 6, season: "fall", year: 2014, studio: "A-1 Pictures", source: "manga", ageRating: "PG-13", genres: ["Drama", "Music", "Romance"] },
  { id: "7", slug: "one-punch-man", title: "One-Punch Man", titleEnglish: "One-Punch Man", titleJapanese: "ワンパンマン", synopsis: "Saitama is a hero who can defeat any opponent with a single punch, but struggles with the existential crisis of being too powerful.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/12/76049.jpg", type: "TV", status: "FINISHED", episodeCount: 12, episodeDuration: 24, score: 8.7, popularity: 7, season: "fall", year: 2015, studio: "Madhouse", source: "manga", ageRating: "R17+", genres: ["Action", "Comedy", "Sci-Fi"] },
  { id: "8", slug: "violet-evergarden", title: "Violet Evergarden", titleEnglish: "Violet Evergarden", titleJapanese: "ヴァイオレット・エヴァーガーデン", synopsis: "A former child soldier becomes an Auto Memory Doll — a ghostwriter — to understand the meaning of the last words her commander ever said to her.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg", type: "TV", status: "FINISHED", episodeCount: 13, episodeDuration: 24, score: 8.7, popularity: 8, season: "winter", year: 2018, studio: "Kyoto Animation", source: "light novel", ageRating: "PG-13", genres: ["Drama", "Fantasy", "Slice of Life"] },
  { id: "9", slug: "death-note", title: "Death Note", titleEnglish: "Death Note", titleJapanese: "デスノート", synopsis: "A high school student discovers a supernatural notebook that allows him to kill anyone whose name he writes in it, and embarks on a quest to rid the world of crime.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/9/9453.jpg", type: "TV", status: "FINISHED", episodeCount: 37, episodeDuration: 23, score: 8.6, popularity: 9, season: "fall", year: 2006, studio: "Madhouse", source: "manga", ageRating: "R17+", genres: ["Thriller", "Mystery", "Supernatural"] },
  { id: "10", slug: "spirited-away", title: "Spirited Away", titleEnglish: "Spirited Away", titleJapanese: "千と千尋の神隠し", synopsis: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods and witches, and must find a way to free herself and her parents.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/6/79597.jpg", type: "MOVIE", status: "FINISHED", episodeCount: 1, episodeDuration: 125, score: 8.8, popularity: 10, season: "summer", year: 2001, studio: "Studio Ghibli", source: "original", ageRating: "PG", genres: ["Adventure", "Fantasy", "Supernatural"] },
  { id: "11", slug: "mob-psycho-100", title: "Mob Psycho 100", titleEnglish: "Mob Psycho 100", titleJapanese: "モブサイコ100", synopsis: "A psychic middle school boy tries to live a normal life while suppressing his immense supernatural powers under the guidance of a mentor who is a fraud.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/8/80356.jpg", type: "TV", status: "FINISHED", episodeCount: 12, episodeDuration: 24, score: 8.5, popularity: 11, season: "summer", year: 2016, studio: "Bones", source: "manga", ageRating: "PG-13", genres: ["Action", "Comedy", "Supernatural"] },
  { id: "12", slug: "chainsaw-man", title: "Chainsaw Man", titleEnglish: "Chainsaw Man", titleJapanese: "チェンソーマン", synopsis: "Denji is a poverty-stricken boy who merges with his pet devil-dog to become Chainsaw Man — a devil with a chainsaw for a head.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg", type: "TV", status: "FINISHED", episodeCount: 12, episodeDuration: 24, score: 8.6, popularity: 12, season: "fall", year: 2022, studio: "MAPPA", source: "manga", ageRating: "R17+", genres: ["Action", "Drama", "Supernatural"] },
];

const WATCH_STATUS = {
  WATCHING: { label: "Viendo", color: "#22d3ee", bg: "rgba(34,211,238,0.12)" },
  COMPLETED: { label: "Completado", color: "#4ade80", bg: "rgba(74,222,128,0.12)" },
  PENDING: { label: "Pendiente", color: "#facc15", bg: "rgba(250,204,21,0.12)" },
  DROPPED: { label: "Abandonado", color: "#f87171", bg: "rgba(248,113,113,0.12)" },
  FAVOURITE: { label: "Favorito", color: "#f472b6", bg: "rgba(244,114,182,0.12)" },
};

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 18, stroke = "currentColor", fill = "none", strokeWidth = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const IconGrid = ({ size }) => <Icon size={size} d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />;
const IconBook = ({ size }) => <Icon size={size} d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z" />;
const IconChart = ({ size }) => <Icon size={size} d="M3 3v18h18M7 16l4-4 4 4 4-6" />;
const IconUser = ({ size }) => <Icon size={size} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />;
const IconSearch = ({ size }) => <Icon size={size} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />;
const IconStar = ({ size, filled }) => <Icon size={size} fill={filled ? "#facc15" : "none"} stroke={filled ? "#facc15" : "currentColor"} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />;
const IconPlus = ({ size }) => <Icon size={size} d="M12 5v14M5 12h14" />;
const IconX = ({ size }) => <Icon size={size} d="M18 6 6 18M6 6l12 12" />;
const IconCheck = ({ size }) => <Icon size={size} d="M20 6 9 17l-5-5" />;
const IconEye = ({ size }) => <Icon size={size} d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />;
const IconFilter = ({ size }) => <Icon size={size} d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />;
const IconMenu = ({ size }) => <Icon size={size} d="M3 12h18M3 6h18M3 18h18" />;
const IconTv = ({ size }) => <Icon size={size} d="M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5l-1 3h8l-1-3h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" />;
const IconClock = ({ size }) => <Icon size={size} d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2" />;
const IconTrend = ({ size }) => <Icon size={size} d="M23 6l-9.5 9.5-5-5L1 18M17 6h6v6" />;
const IconFlame = ({ size }) => <Icon size={size} d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />;

// ─── STYLES ──────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --bg: #080c14;
    --surface: #0d1424;
    --surface2: #111827;
    --border: rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.12);
    --text: #e8eaf0;
    --muted: #6b7280;
    --accent: #6c32d0;
    --accent2: #a855f7;
    --accent-glow: rgba(124,58,237,0.35);
    --green: #4ade80;
    --cyan: #22d3ee;
    --yellow: #facc15;
    --red: #f87171;
    --pink: #f472b6;
    --font-head: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
    --radius: 12px;
    --radius-sm: 8px;
    --sidebar: 240px;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-body); min-height: 100vh; overflow-x: hidden; }
  
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 4px; }

  .app { display: flex; min-height: 100vh; position: relative; }
  
  /* Sidebar */
  .sidebar {
    width: var(--sidebar); min-height: 100vh; background: var(--surface);
    border-right: 1px solid var(--border); position: fixed; left: 0; top: 0; z-index: 100;
    display: flex; flex-direction: column; padding: 0; transition: transform 0.3s ease;
  }
  .sidebar.closed { transform: translateX(-100%); }
  .sidebar-logo {
    padding: 24px 20px 20px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }
  .logo-mark {
    width: 32px; height: 32px; background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 8px; display: flex; align-items: center; justify-content: center;
    font-family: var(--font-head); font-weight: 800; font-size: 14px; color: white;
    box-shadow: 0 0 20px var(--accent-glow);
  }
  .logo-text { font-family: var(--font-head); font-weight: 700; font-size: 15px; letter-spacing: -0.3px; }
  .logo-text span { color: var(--accent2); }

  .sidebar-nav { padding: 16px 12px; flex: 1; }
  .nav-section { margin-bottom: 8px; }
  .nav-label { font-size: 10px; font-weight: 600; letter-spacing: 1.2px; text-transform: uppercase; color: var(--muted); padding: 0 8px; margin-bottom: 6px; margin-top: 12px; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 9px 10px;
    border-radius: var(--radius-sm); color: var(--muted); cursor: pointer;
    transition: all 0.15s; font-size: 13.5px; font-weight: 500; position: relative;
  }
  .nav-item:hover { background: rgba(255,255,255,0.05); color: var(--text); }
  .nav-item.active {
    background: linear-gradient(135deg, rgba(124,58,237,0.2), rgba(168,85,247,0.1));
    color: var(--accent2); border: 1px solid rgba(124,58,237,0.25);
  }
  .nav-item.active::before {
    content: ''; position: absolute; left: -12px; top: 50%; transform: translateY(-50%);
    width: 3px; height: 60%; background: var(--accent2); border-radius: 0 2px 2px 0;
  }
  .nav-badge {
    margin-left: auto; background: var(--accent); color: white;
    font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 20px;
  }

  .sidebar-user {
    padding: 14px 16px; border-top: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }
  .user-avatar {
    width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--pink));
    display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-weight: 700; font-size: 12px; color: white; flex-shrink: 0;
  }
  .user-info { flex: 1; min-width: 0; }
  .user-name { font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .user-sub { font-size: 11px; color: var(--muted); }

  /* Main content */
  .main { margin-left: var(--sidebar); flex: 1; min-height: 100vh; }
  .main.expanded { margin-left: 0; }

  /* Topbar */
  .topbar {
    height: 60px; background: rgba(8,12,20,0.8); backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 50;
    display: flex; align-items: center; padding: 0 24px; gap: 16px;
  }
  .topbar-title { font-family: var(--font-head); font-size: 17px; font-weight: 700; flex: 1; }
  .search-bar {
    display: flex; align-items: center; gap: 8px; background: var(--surface2);
    border: 1px solid var(--border); border-radius: 8px; padding: 7px 12px;
    width: 260px; transition: border-color 0.2s;
  }
  .search-bar:focus-within { border-color: var(--accent); }
  .search-bar input {
    background: none; border: none; outline: none; color: var(--text);
    font-family: var(--font-body); font-size: 13px; width: 100%;
  }
  .search-bar input::placeholder { color: var(--muted); }
  .menu-btn { background: none; border: none; color: var(--muted); cursor: pointer; display: flex; padding: 4px; }

  /* Content */
  .content { padding: 28px 28px; }

  /* Hero section */
  .catalog-hero {
    background: linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(168,85,247,0.05) 50%, transparent 100%);
    border: 1px solid rgba(124,58,237,0.2); border-radius: 16px;
    padding: 28px; margin-bottom: 28px; position: relative; overflow: hidden;
  }
  .catalog-hero::before {
    content: ''; position: absolute; top: -40px; right: -40px;
    width: 200px; height: 200px; border-radius: 50%;
    background: radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%);
  }
  .hero-label { font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: var(--accent2); margin-bottom: 8px; }
  .hero-title { font-family: var(--font-head); font-size: 26px; font-weight: 800; margin-bottom: 6px; }
  .hero-title span { color: var(--accent2); }
  .hero-sub { color: var(--muted); font-size: 13.5px; }

  /* Filters */
  .filters-row { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; align-items: center; }
  .filter-chip {
    padding: 6px 14px; border-radius: 20px; font-size: 12.5px; font-weight: 500;
    cursor: pointer; transition: all 0.15s; border: 1px solid var(--border2); color: var(--muted);
    background: var(--surface2);
  }
  .filter-chip:hover { border-color: var(--accent); color: var(--accent2); }
  .filter-chip.active { background: var(--accent); border-color: var(--accent); color: white; }
  .filter-chip.status-chip { display: flex; align-items: center; gap: 5px; }
  .filter-spacer { flex: 1; }
  .sort-select {
    background: var(--surface2); border: 1px solid var(--border2); color: var(--text);
    border-radius: 8px; padding: 6px 12px; font-size: 12.5px; font-family: var(--font-body);
    cursor: pointer; outline: none;
  }
  .sort-select:focus { border-color: var(--accent); }

  /* Anime Grid */
  .anime-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); gap: 18px;
  }
  .anime-card {
    border-radius: var(--radius); overflow: hidden; cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s; position: relative;
    background: var(--surface); border: 1px solid var(--border);
  }
  .anime-card:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px var(--accent); }
  .anime-card-img { width: 100%; aspect-ratio: 2/3; object-fit: cover; display: block; }
  .anime-card-img-placeholder { width: 100%; aspect-ratio: 2/3; background: linear-gradient(135deg, var(--surface2), var(--surface)); display: flex; align-items: center; justify-content: center; color: var(--muted); }
  .anime-card-body { padding: 10px 10px 12px; }
  .anime-card-title { font-size: 12.5px; font-weight: 600; line-height: 1.35; margin-bottom: 6px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .anime-card-meta { display: flex; align-items: center; gap: 5px; color: var(--muted); font-size: 11px; }
  .anime-card-score { display: flex; align-items: center; gap: 3px; color: var(--yellow); font-size: 11.5px; font-weight: 600; }
  .anime-status-dot {
    position: absolute; top: 8px; right: 8px; width: 8px; height: 8px; border-radius: 50%;
    background: var(--green); box-shadow: 0 0 8px var(--green);
  }
  .anime-status-dot.finished { background: var(--muted); box-shadow: none; }
  .anime-status-dot.upcoming { background: var(--yellow); box-shadow: 0 0 8px var(--yellow); }
  .in-library-badge {
    position: absolute; top: 8px; left: 8px; background: rgba(0,0,0,0.7);
    border-radius: 4px; padding: 3px 5px; display: flex; align-items: center;
  }

  /* Anime Detail Modal */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(4px);
    z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  .modal {
    background: var(--surface); border: 1px solid var(--border2); border-radius: 20px;
    width: 100%; max-width: 720px; max-height: 90vh; overflow-y: auto;
    animation: modalIn 0.25s ease;
  }
  @keyframes modalIn { from { opacity:0; transform: scale(0.95) translateY(10px); } to { opacity:1; transform: scale(1) translateY(0); } }
  .modal-banner {
    height: 200px; position: relative; overflow: hidden;
    background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(8,12,20,1));
  }
  .modal-banner img { width: 100%; height: 100%; object-fit: cover; opacity: 0.4; }
  .modal-banner-overlay { position: absolute; inset: 0; background: linear-gradient(to top, var(--surface) 20%, transparent 80%); }
  .modal-banner-close {
    position: absolute; top: 16px; right: 16px; background: rgba(0,0,0,0.6);
    border: 1px solid var(--border2); color: var(--text); border-radius: 8px;
    width: 34px; height: 34px; display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: background 0.15s;
  }
  .modal-banner-close:hover { background: rgba(255,255,255,0.1); }
  .modal-content { padding: 0 24px 24px; margin-top: -60px; position: relative; }
  .modal-header { display: flex; gap: 16px; align-items: flex-end; margin-bottom: 20px; }
  .modal-cover {
    width: 90px; height: 130px; border-radius: 10px; object-fit: cover;
    border: 3px solid var(--surface); box-shadow: 0 8px 30px rgba(0,0,0,0.5); flex-shrink: 0;
  }
  .modal-cover-placeholder { width: 90px; height: 130px; border-radius: 10px; background: var(--surface2); border: 3px solid var(--surface); flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: var(--muted); }
  .modal-title { font-family: var(--font-head); font-size: 20px; font-weight: 800; line-height: 1.2; margin-bottom: 4px; }
  .modal-title-jp { font-size: 12px; color: var(--muted); margin-bottom: 8px; }
  .modal-tags { display: flex; flex-wrap: wrap; gap: 5px; }
  .modal-tag { padding: 3px 9px; border-radius: 20px; font-size: 11px; font-weight: 500; background: rgba(124,58,237,0.15); color: var(--accent2); border: 1px solid rgba(124,58,237,0.2); }
  .modal-tag.type { background: rgba(34,211,238,0.1); color: var(--cyan); border-color: rgba(34,211,238,0.2); }
  .modal-tag.status-air { background: rgba(74,222,128,0.1); color: var(--green); border-color: rgba(74,222,128,0.2); }
  .modal-tag.status-fin { background: rgba(107,114,128,0.15); color: var(--muted); border-color: var(--border); }
  .modal-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 20px 0; }
  .stat-box { background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; text-align: center; }
  .stat-box-val { font-family: var(--font-head); font-size: 20px; font-weight: 800; color: var(--accent2); }
  .stat-box-label { font-size: 10.5px; color: var(--muted); margin-top: 2px; text-transform: uppercase; letter-spacing: 0.5px; }
  .modal-synopsis { font-size: 13.5px; color: var(--muted); line-height: 1.7; margin-bottom: 20px; }
  .modal-add-btn {
    width: 100%; padding: 12px; border-radius: var(--radius); border: none; cursor: pointer;
    font-family: var(--font-head); font-size: 14px; font-weight: 700; letter-spacing: 0.3px;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    background: linear-gradient(135deg, var(--accent), var(--accent2)); color: white;
    transition: opacity 0.15s, transform 0.1s; box-shadow: 0 4px 20px var(--accent-glow);
  }
  .modal-add-btn:hover { opacity: 0.9; transform: translateY(-1px); }
  .modal-add-btn.in-lib { background: var(--surface2); color: var(--text); border: 1px solid var(--border2); box-shadow: none; }

  /* Status selector in modal */
  .status-selector { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 16px; }
  .status-opt {
    padding: 8px 4px; border-radius: var(--radius-sm); font-size: 12px; font-weight: 600;
    text-align: center; cursor: pointer; border: 1px solid var(--border); color: var(--muted);
    background: var(--surface2); transition: all 0.15s;
  }
  .status-opt:hover { border-color: var(--border2); color: var(--text); }
  .status-opt.selected { color: white; }

  /* Library */
  .library-tabs { display: flex; gap: 4px; margin-bottom: 24px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 4px; }
  .lib-tab { flex: 1; padding: 8px 6px; text-align: center; font-size: 12.5px; font-weight: 600; border-radius: 7px; cursor: pointer; transition: all 0.15s; color: var(--muted); }
  .lib-tab.active { background: var(--accent); color: white; }
  .lib-tab:hover:not(.active) { color: var(--text); }
  
  .library-list { display: flex; flex-direction: column; gap: 10px; }
  .library-item {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 14px 16px; display: flex; gap: 14px; align-items: center;
    transition: border-color 0.15s, transform 0.15s; cursor: pointer;
  }
  .library-item:hover { border-color: var(--border2); transform: translateX(3px); }
  .lib-cover { width: 46px; height: 65px; border-radius: 6px; object-fit: cover; flex-shrink: 0; }
  .lib-cover-ph { width: 46px; height: 65px; border-radius: 6px; background: var(--surface2); flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: var(--muted); }
  .lib-info { flex: 1; min-width: 0; }
  .lib-title { font-size: 14px; font-weight: 600; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .lib-meta { font-size: 12px; color: var(--muted); display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  .lib-status-badge { padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .lib-progress { margin-top: 8px; }
  .progress-bar { height: 4px; background: var(--border); border-radius: 2px; overflow: hidden; }
  .progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); border-radius: 2px; transition: width 0.5s ease; }
  .lib-score { display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 700; color: var(--yellow); flex-shrink: 0; }
  .lib-actions { display: flex; gap: 6px; }
  .lib-action-btn {
    background: var(--surface2); border: 1px solid var(--border); border-radius: 6px;
    color: var(--muted); padding: 6px; cursor: pointer; transition: all 0.15s; display: flex;
  }
  .lib-action-btn:hover { border-color: var(--accent); color: var(--accent2); }
  .lib-action-btn.danger:hover { border-color: var(--red); color: var(--red); }

  /* Dashboard */
  .stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; margin-bottom: 28px; }
  .stat-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 20px; position: relative; overflow: hidden;
  }
  .stat-card-icon { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
  .stat-card-val { font-family: var(--font-head); font-size: 28px; font-weight: 800; }
  .stat-card-label { font-size: 12px; color: var(--muted); margin-top: 2px; }
  .stat-card-glow { position: absolute; top: -20px; right: -20px; width: 80px; height: 80px; border-radius: 50%; opacity: 0.12; }

  .chart-section { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; margin-bottom: 20px; }
  .chart-title { font-family: var(--font-head); font-size: 15px; font-weight: 700; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
  .bar-chart { display: flex; flex-direction: column; gap: 10px; }
  .bar-row { display: flex; align-items: center; gap: 10px; }
  .bar-label { font-size: 12px; color: var(--muted); width: 100px; flex-shrink: 0; text-align: right; }
  .bar-wrap { flex: 1; height: 20px; background: var(--surface2); border-radius: 4px; overflow: hidden; }
  .bar-fill { height: 100%; border-radius: 4px; display: flex; align-items: center; padding-left: 8px; font-size: 11px; font-weight: 600; color: white; transition: width 0.8s ease; }
  .bar-count { font-size: 11.5px; color: var(--muted); width: 28px; flex-shrink: 0; text-align: right; }

  .status-donut { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }
  .donut-legend { display: flex; flex-direction: column; gap: 8px; }
  .legend-item { display: flex; align-items: center; gap: 8px; font-size: 12.5px; }
  .legend-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }

  /* Empty state */
  .empty-state { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-state svg { opacity: 0.3; margin-bottom: 12px; }
  .empty-state p { font-size: 14px; }

  /* Responsive */
  @media (max-width: 768px) {
    .sidebar { transform: translateX(-100%); }
    .sidebar.open { transform: translateX(0); }
    .main { margin-left: 0; }
    .search-bar { width: 160px; }
    .modal-stats { grid-template-columns: repeat(2, 1fr); }
    .status-selector { grid-template-columns: repeat(2, 1fr); }
    .anime-grid { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
    .content { padding: 16px; }
    .topbar { padding: 0 16px; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
  }

  .overlay-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 90; }
`;

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function AnimeTracker() {
  const [page, setPage] = useState("catalog");
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("popularity");
  const [library, setLibrary] = useState({});
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [addingToLib, setAddingToLib] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("WATCHING");
  const [libTab, setLibTab] = useState("ALL");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) setSidebarOpen(false);
    else setSidebarOpen(true);
  }, [isMobile]);

  // Stats
  const libEntries = Object.values(library);
  const totalWatched = libEntries.filter(e => e.status === "COMPLETED").length;
  const totalWatching = libEntries.filter(e => e.status === "WATCHING").length;
  const totalEps = libEntries.reduce((acc, e) => acc + (e.episodesWatched || 0), 0);
  const totalHours = libEntries.reduce((acc, e) => {
    const anime = MOCK_ANIME.find(a => a.id === e.animeId);
    return acc + (e.episodesWatched || 0) * (anime?.episodeDuration || 23) / 60;
  }, 0);

  // Genres for filter
  const allGenres = [...new Set(MOCK_ANIME.flatMap(a => a.genres))].sort();

  // Filtered anime
  const filtered = MOCK_ANIME
    .filter(a => {
      if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.titleEnglish?.toLowerCase().includes(search.toLowerCase())) return false;
      if (genreFilter !== "all" && !a.genres.includes(genreFilter)) return false;
      if (typeFilter !== "all" && a.type !== typeFilter) return false;
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "score") return (b.score || 0) - (a.score || 0);
      if (sortBy === "year") return (b.year || 0) - (a.year || 0);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return (a.popularity || 99) - (b.popularity || 99);
    });

  const addToLibrary = (anime, status) => {
    setLibrary(prev => ({
      ...prev,
      [anime.id]: {
        animeId: anime.id,
        status,
        episodesWatched: status === "COMPLETED" ? (anime.episodeCount || 0) : 0,
        personalScore: null,
        notes: "",
        addedAt: new Date().toISOString(),
      }
    }));
    setAddingToLib(false);
    setSelectedAnime(null);
  };

  const removeFromLibrary = (animeId, e) => {
    e.stopPropagation();
    setLibrary(prev => { const n = { ...prev }; delete n[animeId]; return n; });
  };

  const updateEpisodes = (animeId, delta, e) => {
    e.stopPropagation();
    const anime = MOCK_ANIME.find(a => a.id === animeId);
    setLibrary(prev => {
      const entry = prev[animeId];
      if (!entry) return prev;
      const max = anime?.episodeCount || 999;
      const newEps = Math.max(0, Math.min(max, (entry.episodesWatched || 0) + delta));
      return { ...prev, [animeId]: { ...entry, episodesWatched: newEps, status: newEps >= max && anime?.episodeCount ? "COMPLETED" : entry.status } };
    });
  };

  const libAnimes = libEntries.map(e => ({ ...e, anime: MOCK_ANIME.find(a => a.id === e.animeId) })).filter(e => e.anime);
  const filteredLib = libTab === "ALL" ? libAnimes : libAnimes.filter(e => e.status === libTab);

  // Genre bar chart data
  const genreStats = allGenres.map(g => ({ g, count: libEntries.filter(e => { const a = MOCK_ANIME.find(x => x.id === e.animeId); return a?.genres.includes(g); }).length })).filter(x => x.count > 0).sort((a, b) => b.count - a.count).slice(0, 8);
  const maxGenre = Math.max(...genreStats.map(x => x.count), 1);

  const navItems = [
    { id: "catalog", label: "Catálogo", Icon: IconGrid },
    { id: "library", label: "Biblioteca", Icon: IconBook, badge: libEntries.length || null },
    { id: "dashboard", label: "Dashboard", Icon: IconChart },
    { id: "profile", label: "Perfil", Icon: IconUser },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* Sidebar overlay for mobile */}
        {isMobile && sidebarOpen && <div className="overlay-bg" onClick={() => setSidebarOpen(false)} />}

        {/* Sidebar */}
        <aside className={`sidebar ${isMobile ? (sidebarOpen ? "open" : "") : ""}`}>
          <div className="sidebar-logo">
            <div className="logo-mark">A</div>
            <div className="logo-text">Anime<span>Tracker</span></div>
          </div>
          <nav className="sidebar-nav">
            <div className="nav-section">
              <div className="nav-label">Navegación</div>
              {navItems.map(({ id, label, Icon: NavIcon, badge }) => (
                <div key={id} className={`nav-item ${page === id ? "active" : ""}`} onClick={() => { setPage(id); if (isMobile) setSidebarOpen(false); }}>
                  <NavIcon size={16} />{label}
                  {badge ? <span className="nav-badge">{badge}</span> : null}
                </div>
              ))}
            </div>
            <div className="nav-section">
              <div className="nav-label">Estado</div>
              {Object.entries(WATCH_STATUS).slice(0, 4).map(([key, val]) => (
                <div key={key} className="nav-item" style={{ fontSize: 12.5 }}
                  onClick={() => { setPage("library"); setLibTab(key); if (isMobile) setSidebarOpen(false); }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: val.color, flexShrink: 0, display: "inline-block" }} />
                  {val.label}
                  <span className="nav-badge" style={{ background: val.color, opacity: 0.9 }}>
                    {libEntries.filter(e => e.status === key).length}
                  </span>
                </div>
              ))}
            </div>
          </nav>
          <div className="sidebar-user">
            <div className="user-avatar">U</div>
            <div className="user-info">
              <div className="user-name">otaku_user</div>
              <div className="user-sub">{libEntries.length} en biblioteca</div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className={`main ${isMobile ? "expanded" : ""}`}>
          <header className="topbar">
            <button className="menu-btn" onClick={() => setSidebarOpen(s => !s)}><IconMenu size={20} /></button>
            <span className="topbar-title">{page === "catalog" ? "Catálogo" : page === "library" ? "Mi Biblioteca" : page === "dashboard" ? "Dashboard" : "Perfil"}</span>
            {page === "catalog" && (
              <div className="search-bar">
                <IconSearch size={14} />
                <input placeholder="Buscar anime..." value={search} onChange={e => setSearch(e.target.value)} />
                {search && <button style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", display: "flex" }} onClick={() => setSearch("")}><IconX size={14} /></button>}
              </div>
            )}
          </header>

          <div className="content">
            {/* CATALOG */}
            {page === "catalog" && (
              <>
                <div className="catalog-hero">
                  <div className="hero-label">🌸 Temporada actual</div>
                  <div className="hero-title">Descubrí tu próximo <span>anime favorito</span></div>
                  <div className="hero-sub">{MOCK_ANIME.length} títulos · {libEntries.length} en tu biblioteca</div>
                </div>
                <div className="filters-row">
                  <button className={`filter-chip ${typeFilter === "all" ? "active" : ""}`} onClick={() => setTypeFilter("all")}>Todos</button>
                  {["TV", "MOVIE", "OVA"].map(t => (
                    <button key={t} className={`filter-chip ${typeFilter === t ? "active" : ""}`} onClick={() => setTypeFilter(t)}>{t}</button>
                  ))}
                  <button className={`filter-chip status-chip ${statusFilter === "AIRING" ? "active" : ""}`} onClick={() => setStatusFilter(s => s === "AIRING" ? "all" : "AIRING")}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />Emitiendo
                  </button>
                  <div className="filter-spacer" />
                  <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                    <option value="popularity">Popularidad</option>
                    <option value="score">Puntuación</option>
                    <option value="year">Año</option>
                    <option value="title">Título A-Z</option>
                  </select>
                </div>
                <div className="filters-row" style={{ marginBottom: 20, marginTop: -8 }}>
                  <button className={`filter-chip ${genreFilter === "all" ? "active" : ""}`} onClick={() => setGenreFilter("all")}>Todos</button>
                  {allGenres.slice(0, 8).map(g => (
                    <button key={g} className={`filter-chip ${genreFilter === g ? "active" : ""}`} onClick={() => setGenreFilter(g)}>{g}</button>
                  ))}
                </div>
                {filtered.length === 0 ? (
                  <div className="empty-state"><IconSearch size={48} /><p>No se encontraron resultados</p></div>
                ) : (
                  <div className="anime-grid">
                    {filtered.map(anime => {
                      const inLib = library[anime.id];
                      return (
                        <div key={anime.id} className="anime-card" onClick={() => { setSelectedAnime(anime); setAddingToLib(false); }}>
                          <div className={`anime-status-dot ${anime.status === "FINISHED" ? "finished" : anime.status === "UPCOMING" ? "upcoming" : ""}`} />
                          {inLib && (
                            <div className="in-library-badge">
                              <span style={{ color: WATCH_STATUS[inLib.status]?.color }}><IconCheck size={11} /></span>
                            </div>
                          )}
                          {anime.coverImageUrl ? (
                            <img src={anime.coverImageUrl} alt={anime.title} className="anime-card-img" onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                          ) : null}
                          <div className="anime-card-img-placeholder" style={{ display: "none" }}><IconTv size={24} /></div>
                          <div className="anime-card-body">
                            <div className="anime-card-title">{anime.title}</div>
                            <div className="anime-card-meta">
                              <div className="anime-card-score"><IconStar size={10} filled /> {anime.score}</div>
                              <span>·</span>
                              <span>{anime.year}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* LIBRARY */}
            {page === "library" && (
              <>
                <div className="library-tabs">
                  {[["ALL", "Todos"], ...Object.entries(WATCH_STATUS).map(([k, v]) => [k, v.label])].map(([key, label]) => (
                    <div key={key} className={`lib-tab ${libTab === key ? "active" : ""}`} onClick={() => setLibTab(key)}>
                      {label} {key !== "ALL" ? `(${libEntries.filter(e => e.status === key).length})` : `(${libEntries.length})`}
                    </div>
                  ))}
                </div>
                {filteredLib.length === 0 ? (
                  <div className="empty-state">
                    <IconBook size={48} />
                    <p style={{ marginBottom: 12 }}>Tu biblioteca está vacía</p>
                    <button style={{ background: "var(--accent)", border: "none", color: "white", padding: "8px 20px", borderRadius: 8, cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600 }} onClick={() => setPage("catalog")}>Explorar catálogo</button>
                  </div>
                ) : (
                  <div className="library-list">
                    {filteredLib.map(({ anime, status, episodesWatched, personalScore }) => {
                      const st = WATCH_STATUS[status];
                      const pct = anime.episodeCount ? Math.round((episodesWatched / anime.episodeCount) * 100) : 0;
                      return (
                        <div key={anime.id} className="library-item" onClick={() => setSelectedAnime(anime)}>
                          {anime.coverImageUrl ? (
                            <img src={anime.coverImageUrl} alt={anime.title} className="lib-cover" onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                          ) : null}
                          <div className="lib-cover-ph" style={{ display: "none" }}><IconTv size={18} /></div>
                          <div className="lib-info">
                            <div className="lib-title">{anime.title}</div>
                            <div className="lib-meta">
                              <span className="lib-status-badge" style={{ background: st?.bg, color: st?.color }}>{st?.label}</span>
                              <span><IconEye size={11} /> {episodesWatched}{anime.episodeCount ? `/${anime.episodeCount}` : ""} ep</span>
                              <span>{anime.year} · {anime.studio}</span>
                            </div>
                            {anime.episodeCount && (
                              <div className="lib-progress">
                                <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
                              </div>
                            )}
                          </div>
                          {personalScore && <div className="lib-score"><IconStar size={13} filled />{personalScore}</div>}
                          <div className="lib-actions">
                            <button className="lib-action-btn" title="Episodio anterior" onClick={e => updateEpisodes(anime.id, -1, e)}>－</button>
                            <button className="lib-action-btn" title="Siguiente episodio" onClick={e => updateEpisodes(anime.id, 1, e)}>＋</button>
                            <button className="lib-action-btn danger" title="Quitar" onClick={e => removeFromLibrary(anime.id, e)}><IconX size={13} /></button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* DASHBOARD */}
            {page === "dashboard" && (
              <>
                <div className="stats-grid">
                  {[
                    { icon: <IconCheck size={18} />, val: totalWatched, label: "Completados", color: "var(--green)", glow: "var(--green)" },
                    { icon: <IconEye size={18} />, val: totalWatching, label: "Viendo ahora", color: "var(--cyan)", glow: "var(--cyan)" },
                    { icon: <IconTv size={18} />, val: totalEps, label: "Episodios vistos", color: "var(--accent2)", glow: "var(--accent)" },
                    { icon: <IconClock size={18} />, val: Math.round(totalHours), label: "Horas totales", color: "var(--yellow)", glow: "var(--yellow)" },
                    { icon: <IconBook size={18} />, val: libEntries.length, label: "En biblioteca", color: "var(--pink)", glow: "var(--pink)" },
                    { icon: <IconFlame size={18} />, val: libEntries.filter(e => e.status === "FAVOURITE").length, label: "Favoritos", color: "var(--red)", glow: "var(--red)" },
                  ].map(({ icon, val, label, color, glow }) => (
                    <div key={label} className="stat-card">
                      <div className="stat-card-glow" style={{ background: `radial-gradient(circle, ${glow}, transparent)` }} />
                      <div className="stat-card-icon" style={{ background: `${color}18`, color }}>{icon}</div>
                      <div className="stat-card-val" style={{ color }}>{val}</div>
                      <div className="stat-card-label">{label}</div>
                    </div>
                  ))}
                </div>

                {libEntries.length === 0 ? (
                  <div className="empty-state"><IconChart size={48} /><p>Añadí animes a tu biblioteca para ver estadísticas</p></div>
                ) : (
                  <>
                    <div className="chart-section">
                      <div className="chart-title"><IconTrend size={16} /> Géneros más vistos</div>
                      {genreStats.length === 0 ? <p style={{ color: "var(--muted)", fontSize: 13 }}>Sin datos aún</p> : (
                        <div className="bar-chart">
                          {genreStats.map(({ g, count }) => (
                            <div key={g} className="bar-row">
                              <div className="bar-label">{g}</div>
                              <div className="bar-wrap">
                                <div className="bar-fill" style={{ width: `${(count / maxGenre) * 100}%`, background: `linear-gradient(90deg, var(--accent), var(--accent2))` }}>{count > 1 ? count : ""}</div>
                              </div>
                              <div className="bar-count">{count}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="chart-section">
                      <div className="chart-title"><IconBook size={16} /> Distribución por estado</div>
                      <div className="status-donut">
                        <div className="donut-legend">
                          {Object.entries(WATCH_STATUS).map(([key, val]) => {
                            const count = libEntries.filter(e => e.status === key).length;
                            return count > 0 ? (
                              <div key={key} className="legend-item">
                                <div className="legend-dot" style={{ background: val.color }} />
                                <span style={{ color: "var(--text)" }}>{val.label}</span>
                                <span style={{ marginLeft: "auto", color: "var(--muted)", paddingLeft: 16 }}>{count}</span>
                              </div>
                            ) : null;
                          })}
                        </div>
                        <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: 4 }}>
                          {Object.entries(WATCH_STATUS).map(([key, val]) => {
                            const count = libEntries.filter(e => e.status === key).length;
                            const pct = libEntries.length ? (count / libEntries.length * 100).toFixed(0) : 0;
                            return count > 0 ? (
                              <div key={key} style={{ background: val.bg, border: `1px solid ${val.color}30`, borderRadius: 8, padding: "10px 14px", flex: "1 1 100px", textAlign: "center" }}>
                                <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "var(--font-head)", color: val.color }}>{pct}%</div>
                                <div style={{ fontSize: 11, color: "var(--muted)" }}>{val.label}</div>
                              </div>
                            ) : null;
                          })}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* PROFILE */}
            {page === "profile" && (
              <div style={{ maxWidth: 500 }}>
                <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: 28, marginBottom: 20 }}>
                  <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 24 }}>
                    <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), var(--pink))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800, fontFamily: "var(--font-head)", color: "white", flexShrink: 0 }}>U</div>
                    <div>
                      <div style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 800 }}>otaku_user</div>
                      <div style={{ color: "var(--muted)", fontSize: 13 }}>usuario@animetracker.com</div>
                      <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ background: "rgba(124,58,237,0.15)", color: "var(--accent2)", border: "1px solid rgba(124,58,237,0.25)", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600 }}>✓ Email verificado</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                    {[["Completados", totalWatched, "var(--green)"], ["Episodios", totalEps, "var(--accent2)"], ["Horas", Math.round(totalHours), "var(--yellow)"]].map(([l, v, c]) => (
                      <div key={l} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 10px", textAlign: "center" }}>
                        <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "var(--font-head)", color: c }}>{v}</div>
                        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: 15, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                    <IconTv size={15} /> Preferencias
                  </div>
                  {[["Tema", "Oscuro (por defecto)"], ["Idioma", "Español"], ["Región", "Argentina (AR)"], ["Plan", "Free"]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: "1px solid var(--border)", fontSize: 13.5 }}>
                      <span style={{ color: "var(--muted)" }}>{k}</span>
                      <span style={{ color: "var(--text)", fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Anime Detail Modal */}
        {selectedAnime && (
          <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) { setSelectedAnime(null); setAddingToLib(false); } }}>
            <div className="modal">
              <div className="modal-banner">
                {selectedAnime.coverImageUrl && <img src={selectedAnime.coverImageUrl} alt="" />}
                <div className="modal-banner-overlay" />
                <button className="modal-banner-close" onClick={() => { setSelectedAnime(null); setAddingToLib(false); }}><IconX size={16} /></button>
              </div>
              <div className="modal-content">
                <div className="modal-header">
                  {selectedAnime.coverImageUrl ? (
                    <img src={selectedAnime.coverImageUrl} className="modal-cover" alt={selectedAnime.title} />
                  ) : <div className="modal-cover-placeholder"><IconTv size={24} /></div>}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="modal-title">{selectedAnime.title}</div>
                    <div className="modal-title-jp">{selectedAnime.titleJapanese}</div>
                    <div className="modal-tags">
                      <span className="modal-tag type">{selectedAnime.type}</span>
                      <span className={`modal-tag ${selectedAnime.status === "AIRING" ? "status-air" : "status-fin"}`}>
                        {selectedAnime.status === "AIRING" ? "🟢 Emitiendo" : selectedAnime.status === "FINISHED" ? "Finalizado" : selectedAnime.status}
                      </span>
                      {selectedAnime.genres.map(g => <span key={g} className="modal-tag">{g}</span>)}
                    </div>
                  </div>
                </div>
                <div className="modal-stats">
                  {[
                    [selectedAnime.score || "—", "Puntuación"],
                    [selectedAnime.episodeCount || "?", "Episodios"],
                    [selectedAnime.year || "—", "Año"],
                    [`${selectedAnime.episodeDuration || "?"}m`, "Duración ep."],
                  ].map(([v, l]) => (
                    <div key={l} className="stat-box">
                      <div className="stat-box-val">{v}</div>
                      <div className="stat-box-label">{l}</div>
                    </div>
                  ))}
                </div>
                {selectedAnime.studio && (
                  <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>
                    🎬 Studio: <strong style={{ color: "var(--text)" }}>{selectedAnime.studio}</strong>
                    {selectedAnime.source && <> · Fuente: <strong style={{ color: "var(--text)" }}>{selectedAnime.source}</strong></>}
                  </p>
                )}
                <p className="modal-synopsis">{selectedAnime.synopsis}</p>

                {addingToLib ? (
                  <div>
                    <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>Seleccioná el estado:</p>
                    <div className="status-selector">
                      {Object.entries(WATCH_STATUS).map(([key, val]) => (
                        <div key={key} className={`status-opt ${selectedStatus === key ? "selected" : ""}`}
                          style={selectedStatus === key ? { background: val.bg, borderColor: val.color, color: val.color } : {}}
                          onClick={() => setSelectedStatus(key)}>
                          {val.label}
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button className="modal-add-btn" onClick={() => addToLibrary(selectedAnime, selectedStatus)}>
                        <IconCheck size={16} /> Confirmar
                      </button>
                      <button className="modal-add-btn in-lib" style={{ width: "auto", padding: "12px 16px" }} onClick={() => setAddingToLib(false)}>
                        <IconX size={16} />
                      </button>
                    </div>
                  </div>
                ) : library[selectedAnime.id] ? (
                  <div>
                    <div style={{ background: WATCH_STATUS[library[selectedAnime.id].status]?.bg, border: `1px solid ${WATCH_STATUS[library[selectedAnime.id].status]?.color}40`, borderRadius: 10, padding: "10px 14px", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: WATCH_STATUS[library[selectedAnime.id].status]?.color }}>
                        ✓ En tu biblioteca — {WATCH_STATUS[library[selectedAnime.id].status]?.label}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--muted)" }}>{library[selectedAnime.id].episodesWatched} ep vistos</span>
                    </div>
                    <button className="modal-add-btn in-lib" onClick={() => { removeFromLibrary(selectedAnime.id, { stopPropagation: () => {} }); }}>
                      <IconX size={16} /> Quitar de biblioteca
                    </button>
                  </div>
                ) : (
                  <button className="modal-add-btn" onClick={() => setAddingToLib(true)}>
                    <IconPlus size={16} /> Agregar a mi biblioteca
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
