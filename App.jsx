import React, { useEffect, useMemo, useState } from "react";
import {
  Plane, Menu, X, Search, Globe2, Clock3, MapPin, CloudSun, ArrowUpRight,
  ExternalLink, Share2, Bell, RadioTower, ChevronRight, Image as ImageIcon,
  CalendarDays, ShieldCheck, Send, AlertTriangle
} from "lucide-react";

const CATEGORIES = [
  "All News", "Sri Lankan Aviation", "World Aviation", "Airport News", "Aircraft News",
  "Airline & Flight News", "Aviation Technology", "Aviation Safety", "Aviation Business",
  "Military Aviation", "Space & Aerospace"
];
const SI = {
  "All News":"සියලු පුවත්", "Sri Lankan Aviation":"ශ්‍රී ලංකා ගුවන් සේවා",
  "World Aviation":"ලෝක ගුවන් සේවා", "Airport News":"ගුවන් තොටුපළ පුවත්",
  "Aircraft News":"ගුවන් යානා පුවත්", "Airline & Flight News":"ගුවන් සේවා හා ගුවන් ගමන්",
  "Aviation Technology":"ගුවන් තාක්ෂණය", "Aviation Safety":"ගුවන් ආරක්ෂාව",
  "Aviation Business":"ගුවන් සේවා ව්‍යාපාර", "Military Aviation":"හමුදා ගුවන් සේවා",
  "Space & Aerospace":"අභ්‍යවකාශ හා ගුවන් තාක්ෂණය",
  "Home":"මුල් පිටුව", "Latest News":"නවතම පුවත්", "Breaking News":"විශේෂ පුවත්",
  "Aircraft":"ගුවන් යානා", "Airports":"ගුවන් තොටුපළ", "Search news...":"පුවත් සොයන්න...",
  "Connecting You to the World of Flight.":"ගුවන් ලෝකය ඔබට සමීප කරමින්.",
  "Explore the latest stories from the world of aviation.":"ගුවන් සේවා ලෝකයේ නවතම තොරතුරු මෙතැනින්.",
  "Latest Aviation News":"නවතම ගුවන් සේවා පුවත්", "Popular Aircraft Gallery":"ජනප්‍රිය ගුවන් යානා ගැලරිය",
  "Airport Weather":"ගුවන් තොටුපළ කාලගුණය", "Live Flight Tracker":"සජීවී ගුවන් ගමන් සෙවුම",
  "World's Famous Airports":"ලෝකයේ ප්‍රසිද්ධ ගුවන් තොටුපළ",
  "View original article":"මුල් පුවත බලන්න", "No news found.":"පුවත් හමු නොවීය.",
  "Refresh":"නැවත යාවත්කාලීන කරන්න", "Send Feedback":"ප්‍රතිචාර යවන්න",
  "Report a Problem":"ගැටලුවක් වාර්තා කරන්න", "Feedback":"ප්‍රතිචාර",
  "Demo data":"ආදර්ශ දත්ත", "Live feed":"සජීවී පුවත් සංග්‍රහය",
  "Connecting You to the World of Flight":"ගුවන් ලෝකය ඔබට සමීප කරමින්"
};
const tr = (s, lang) => lang === "si" ? (SI[s] || s) : s;
const demoNews = [
  {id:"d1",title:"NASA continues research into the future of sustainable aviation",description:"Research teams are exploring technologies that could help make future air travel more efficient.",source:"NASA",date:new Date().toISOString(),link:"https://www.nasa.gov/aeronautics/",category:"Space & Aerospace",demo:true},
  {id:"d2",title:"Airports prepare for a new generation of passenger services",description:"Airport operators are investing in digital services and improved passenger experiences.",source:"FlightZone Desk",date:new Date().toISOString(),link:"https://www.icao.int/",category:"Airport News",demo:true},
  {id:"d3",title:"Aircraft technology developments to watch",description:"New engineering approaches continue to shape aircraft design and operations.",source:"FlightZone Desk",date:new Date().toISOString(),link:"https://www.faa.gov/",category:"Aircraft News",demo:true},
  {id:"d4",title:"Sri Lanka aviation: key airports and airline information",description:"Explore Sri Lanka's main international airports and aviation resources.",source:"FlightZone Desk",date:new Date().toISOString(),link:"https://www.srilankan.com/",category:"Sri Lankan Aviation",demo:true},
  {id:"d5",title:"Airline operations focus on reliable and efficient journeys",description:"Airlines continue to review operations, passenger services and route networks.",source:"FlightZone Desk",date:new Date().toISOString(),link:"https://www.iata.org/",category:"Airline & Flight News",demo:true},
  {id:"d6",title:"Aviation safety remains a global priority",description:"International aviation organisations publish guidance and safety information.",source:"FlightZone Desk",date:new Date().toISOString(),link:"https://www.icao.int/safety/",category:"Aviation Safety",demo:true}
];
const aircraft = [
  ["Airbus A350","Long-haul passenger aircraft","photo-1436491865332-7a61a109cc05"],
  ["Boeing 787 Dreamliner","Modern wide-body aircraft","photo-1474302770737-173ee21bab63"],
  ["Airbus A380","Double-deck passenger aircraft","photo-1436491865332-7a61a109cc05"],
  ["Cargo Aircraft","Air freight operations","photo-1517479149777-5f3b1511d5ad"],
  ["Helicopter","Rotary-wing aircraft","photo-1473448912268-2022ce9509d8"],
  ["Military Aircraft","Military aviation collection","photo-1508615070457-7baenge"]
];
const airports = [
  ["Bandaranaike International Airport","Colombo, Sri Lanka","CMB"],
  ["Mattala Rajapaksa International Airport","Hambantota, Sri Lanka","HRI"],
  ["Singapore Changi Airport","Singapore","SIN"],
  ["Dubai International Airport","Dubai, UAE","DXB"],
  ["London Heathrow Airport","London, UK","LHR"]
];
const img = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

function classify(item) {
  const s = `${item.title} ${item.description}`.toLowerCase();
  if (/sri lanka|srilankan|colombo|mattala|bandaranaike/.test(s)) return "Sri Lankan Aviation";
  if (/airport|terminal|runway/.test(s)) return "Airport News";
  if (/military|air force|defence/.test(s)) return "Military Aviation";
  if (/space|nasa|aerospace|rocket/.test(s)) return "Space & Aerospace";
  if (/safety|incident|investigation/.test(s)) return "Aviation Safety";
  if (/technology|engine|electric|hydrogen|innovation/.test(s)) return "Aviation Technology";
  if (/airline|flight|route|passenger/.test(s)) return "Airline & Flight News";
  if (/business|order|deal|market/.test(s)) return "Aviation Business";
  return "World Aviation";
}
function formatDate(d) {
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString();
}
export default function App() {
  const [lang,setLang] = useState(localStorage.getItem("fz-lang") || "en");
  const [news,setNews] = useState(demoNews);
  const [feedMode,setFeedMode] = useState("demo");
  const [loading,setLoading] = useState(false);
  const [active,setActive] = useState("All News");
  const [search,setSearch] = useState("");
  const [selected,setSelected] = useState(null);
  const [menu,setMenu] = useState(false);
  const [toast,setToast] = useState("");
  const [feedback,setFeedback] = useState("");
  const [feedbackType,setFeedbackType] = useState("Feedback");
  const [formMsg,setFormMsg] = useState("");
  const [breaking,setBreaking] = useState(true);

  const t = s => tr(s,lang);
  async function loadNews() {
    setLoading(true);
    try {
      const r = await fetch("/api/news");
      if (!r.ok) throw new Error("News service unavailable");
      const data = await r.json();
      if (data.items?.length) {
        setNews(data.items.map((x,i)=>({...x,id:x.id||i,category:classify(x)})));
        setFeedMode("live");
      } else { setNews(demoNews); setFeedMode("demo"); }
    } catch { setNews(demoNews); setFeedMode("demo"); }
    finally { setLoading(false); }
  }
  useEffect(()=>{ localStorage.setItem("fz-lang",lang); },[lang]);
  useEffect(()=>{ loadNews(); const timer=setInterval(loadNews,60*60*1000); return ()=>clearInterval(timer); },[]);
  const filtered = useMemo(()=>news.filter(n=>{
    const matchesCat = active==="All News" || n.category===active ||
      (active==="World Aviation" && n.category==="World Aviation");
    const q=search.toLowerCase();
    return matchesCat && (!q || `${n.title} ${n.description} ${n.source}`.toLowerCase().includes(q));
  }).slice(0,6),[news,active,search]);
  function share(item) {
    const url = item.link || location.href;
    const text = `${item.title} — ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`,"_blank","noopener,noreferrer");
  }
  function showToast(s){setToast(s);setTimeout(()=>setToast(""),2600);}
  function sendFeedback(e){
    e.preventDefault();
    if(!feedback.trim()) return;
    setFormMsg("Thank you! Your message is ready. This demo does not send it to a server.");
    setFeedback("");
  }
  return <div className="app">
    <div className="topline"><span><RadioTower size={14}/> FLIGHTZONE AVIATION NETWORK</span><span><Clock3 size={14}/> {new Date().toLocaleString()}</span></div>
    <header className="header">
      <a className="brand" href="#home"><span className="brandmark"><Plane size={27}/></span><span><b>FLIGHT<span>ZONE</span></b><small>AVIATION NEWS</small></span></a>
      <nav className={menu?"nav open":"nav"}>
        {["Home","Latest News","Breaking News","Aircraft","Airports"].map((x,i)=><a key={x} href={["#home","#news","#breaking","#aircraft","#airports"][i]} onClick={()=>setMenu(false)}>{t(x)}</a>)}
      </nav>
      <div className="header-actions">
        <button className="lang" onClick={()=>setLang(lang==="en"?"si":"en")}><Globe2 size={16}/>{lang==="en"?"සිංහල":"English"}</button>
        <button className="icon-btn mobile-toggle" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-shade"></div>
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse"></span> YOUR GLOBAL AVIATION SOURCE</div>
          <h1>Connecting You to<br/><em>the World of Flight.</em></h1>
          <p>{t("Explore the latest stories from the world of aviation.")}</p>
          <a className="primary-btn" href="#news">{t("Latest News")} <ArrowUpRight size={17}/></a>
          <div className="hero-stats"><div><b>24/7</b><small>AVIATION UPDATES</small></div><div><b>GLOBAL</b><small>NEWS COVERAGE</small></div><div><b>FLIGHTZONE</b><small>AVIATION COMMUNITY</small></div></div>
        </div>
        <div className="hero-caption"><Plane size={15}/> SRI LANKAN AVIATION • WORLDWIDE</div>
      </section>

      {breaking && <section className="breaking" id="breaking"><div className="breaking-label"><Bell size={17}/> BREAKING NEWS</div><div className="breaking-text">{news[0]?.title || "Latest aviation updates from around the world"}</div><button onClick={()=>setSelected(news[0])}>VIEW <ChevronRight size={15}/></button><button className="close-breaking" onClick={()=>setBreaking(false)} aria-label="Close"><X size={15}/></button></section>}

      <section className="section" id="news">
        <div className="section-heading"><div><span className="eyebrow blue">FLIGHTZONE NEWSROOM</span><h2>{t("Latest Aviation News")}</h2><p>Trusted aviation headlines and original publisher links.</p></div><button className="outline-btn" onClick={loadNews} disabled={loading}>{loading?"Loading…":<><span>↻</span> {t("Refresh")}</>}</button></div>
        <div className="news-toolbar">
          <div className="category-tabs">{CATEGORIES.map(c=><button key={c} className={active===c?"active":""} onClick={()=>setActive(c)}>{t(c)}</button>)}</div>
          <label className="searchbox"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t("Search news...")}/></label>
        </div>
        <div className="feed-status"><span className={feedMode==="live"?"status-live":"status-demo"}></span>{feedMode==="live"?t("Live feed"):t("Demo data")} · Auto refresh every 1 hour</div>
        {filtered.length ? <div className="news-grid">{filtered.map((n,i)=><article className="news-card" key={n.id}>
          <div className="news-image" style={{backgroundImage:`url(${img(["photo-1436491865332-7a61a109cc05","photo-1474302770737-173ee21bab63","photo-1508615070457-7baenge"][i%3])})`}}>
            <span className="glass-tag">{t(n.category)}</span><button className="share-btn" onClick={()=>share(n)} aria-label="Share on WhatsApp"><Share2 size={16}/></button>
          </div>
          <div className="news-body"><div className="news-meta"><span>{n.source}</span><span><CalendarDays size={13}/> {formatDate(n.date)}</span></div>
            <h3>{n.title}</h3><p>{n.description || "Read the original report for more details."}</p>
            <div className="card-actions"><button onClick={()=>setSelected(n)}>{lang==="si"?"තව කියවන්න":"Read Story"} <ChevronRight size={15}/></button><a href={n.link} target="_blank" rel="noreferrer">{t("View original article")} <ExternalLink size={13}/></a></div>
          </div>
        </article>)}</div>:<div className="empty">{t("No news found.")}</div>}
      </section>

      <section className="feature-band">
        <div><span className="eyebrow blue">DISCOVER AIRCRAFT</span><h2>{t("Popular Aircraft Gallery")}</h2><p>Explore aircraft from passenger aviation to specialist flight.</p></div>
        <a className="outline-btn" href="#aircraft">EXPLORE GALLERY <ArrowUpRight size={15}/></a>
      </section>
      <section className="section compact" id="aircraft">
        <div className="aircraft-grid">{aircraft.map(([name,desc,photo],i)=><button className="aircraft-card" key={name} onClick={()=>setSelected({title:name,description:desc,source:"FlightZone Aircraft Gallery",link:"https://www.airbus.com/en/products-services/commercial-aircraft",date:new Date().toISOString(),category:"Aircraft Details"})}>
          <img src={img(photo)} alt={name}/><span className="aircraft-number">0{i+1}</span><div><b>{name}</b><small>{desc}</small></div><ArrowUpRight className="aircraft-arrow"/>
        </button>)}</div>
      </section>

      <section className="section weather-section">
        <div className="section-heading"><div><span className="eyebrow blue">AIRPORT CONDITIONS</span><h2>{t("Airport Weather")}</h2><p>Weather preview — connect a weather API for live conditions.</p></div><CloudSun size={36} className="weather-icon"/></div>
        <div className="weather-grid">{[["CMB","Colombo • Sri Lanka","Weather data unavailable"],["HRI","Mattala • Sri Lanka","Weather data unavailable"],["SIN","Singapore Changi","Weather data unavailable"],["DXB","Dubai International","Weather data unavailable"]].map(x=><div className="weather-card" key={x[0]}><span>{x[0]}</span><MapPin size={16}/><b>{x[1]}</b><small>{x[2]}</small></div>)}</div>
      </section>

      <section className="tracker-section">
        <div className="tracker-copy"><span className="eyebrow">FLIGHT OPERATIONS</span><h2>{t("Live Flight Tracker")}</h2><p>Flight positions and status require a live aviation data provider. The preview below is demonstration-only.</p><a className="primary-btn" href="https://www.flightradar24.com/" target="_blank" rel="noreferrer">OPEN LIVE FLIGHT TRACKER <ExternalLink size={15}/></a></div>
        <div className="tracker-panel"><div className="tracker-head"><span><span className="pulse"></span> DEMO FLIGHT BOARD</span><small>NOT LIVE DATA</small></div><div className="map-art"><div className="map-line l1"></div><div className="map-line l2"></div><div className="map-line l3"></div><span className="map-pin p1">✈</span><span className="map-pin p2">✈</span><span className="map-pin p3">✈</span><span className="map-label m1">CMB</span><span className="map-label m2">DXB</span><span className="map-label m3">SIN</span></div>
          <div className="flight-row"><b>UL 225</b><span>Colombo → Dubai</span><em>DEMO</em></div><div className="flight-row"><b>UL 308</b><span>Colombo → Singapore</span><em>DEMO</em></div><div className="flight-row"><b>UL 503</b><span>Colombo → London</span><em>DEMO</em></div>
        </div>
      </section>

      <section className="section" id="airports"><div className="section-heading"><div><span className="eyebrow blue">GLOBAL DESTINATIONS</span><h2>{t("World's Famous Airports")}</h2><p>Airport names, locations and IATA codes.</p></div></div>
        <div className="airport-grid">{airports.map(([name,loc,code])=><div className="airport-card" key={code}><div className="airport-code">{code}</div><div><b>{name}</b><small>{loc}</small></div><ArrowUpRight size={17}/></div>)}</div>
      </section>

      <section className="feedback-section" id="feedback"><div><span className="eyebrow">HELP US IMPROVE</span><h2>Feedback & Support</h2><p>Share your ideas or report a website issue.</p></div><form onSubmit={sendFeedback}><select value={feedbackType} onChange={e=>setFeedbackType(e.target.value)}><option>Feedback</option><option>Report a Problem</option></select><textarea value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder="Write your message..." required/><button className="primary-btn" type="submit"><Send size={15}/> {t("Send Feedback")}</button>{formMsg&&<small className="form-msg">{formMsg}</small>}</form></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brandmark"><Plane size={24}/></span><span><b>FLIGHT<span>ZONE</span></b><small>AVIATION NEWS</small></span></a><p>© FlightZone Aviation News. Designed for Aviation Lovers.</p><div><a href="#feedback">Feedback</a><a href="#feedback">Report a Problem</a><a href="#privacy">Privacy Policy</a></div><small className="disclaimer" id="privacy"><ShieldCheck size={13}/> Secure connection is provided by your hosting platform. Demo features are clearly labelled.</small></footer>

    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><span className="eyebrow blue">FLIGHTZONE • {selected.source}</span><h2>{selected.title}</h2><p>{selected.description}</p><small>{formatDate(selected.date)}</small><div className="modal-actions"><a className="primary-btn" href={selected.link} target="_blank" rel="noreferrer">{t("View original article")} <ExternalLink size={15}/></a><button className="outline-btn" onClick={()=>share(selected)}><Share2 size={15}/> WhatsApp</button></div></div></div>}
    {toast&&<div className="toast">{toast}</div>}
    <div className="bottom-note"><AlertTriangle size={13}/> Flight status and weather are not live in this no-API demo.</div>
  </div>;
}
