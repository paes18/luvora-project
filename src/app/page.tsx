"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownLeft, ArrowLeft, ArrowRight, ArrowUpRight, Heart, Music2, Pause, Play, RotateCcw, Sparkles, X } from "lucide-react";

const A = "/assets/premium";
const CONFIG = {
  recipient: "sayang", sender: "seseorang yang selalu menyayangimu", date: "Hari ini, dan semua hari sesudahnya",
  intro: "Hari istimewa pantas dirayakan dengan cara yang istimewa.",
  greeting: "Dunia rasanya sedikit lebih indah sejak kamu ada di dalamnya.",
  letter: ["Untukmu,", "Terima kasih sudah hadir dan membuat hari-hariku lebih berarti.", "Semoga semua harapanmu tercapai. Bahagia selalu, ya.", "Selamat ulang tahun!"],
  closing: "Semoga halaman kecil ini mengingatkanmu betapa berharganya kamu.",
  memories: [
    { caption: "Senyum yang bikin hari ikut cerah", date: "Satu hari yang selalu kuingat", note: "Waktu terasa melambat, dan semuanya terasa pas." },
    { caption: "Langit sore, cerita kita", date: "Di bawah langit yang sama", note: "Rasanya selalu ada cerita baru kalau bersamamu." },
    { caption: "Hal-hal kecil yang terasa besar", date: "Entah kapan tepatnya", note: "Kebersamaan kita adalah bagian favoritku." },
    { caption: "Kamu, persis seperti yang kusuka", date: "Momen sederhana", note: "Nggak perlu hari spesial untuk merayakan kamu." },
    { caption: "Sedikit bahagia dalam satu bingkai", date: "Sore yang tenang", note: "Kita dan waktu yang sengaja diperpanjang." },
    { caption: "Selalu ada alasan untuk tersenyum", date: "Hari penuh cerita", note: "Momen seperti ini yang ingin kusimpan lama." },
    { caption: "Cerita kecil kita", date: "Salah satu favoritku", note: "Nggak sempurna, tapi selalu terasa rumah." },
    { caption: "Cara kamu melihat dunia", date: "Hari yang berkesan", note: "Aku suka memandang dunia lewat ceritamu." },
    { caption: "Bahagia sesederhana bersama", date: "Saat itu", note: "Ternyata rumah kadang sesederhana satu senyummu." },
    { caption: "Banyak cerita, banyak rasa", date: "Kisah kita berlanjut", note: "Kalau boleh memilih lagi, aku akan memilih momen ini." },
  ],
};
const image = (file: string) => `${A}/${file === "backgrounds/main-bg.webp" ? "backgrounds/main-bg.jpg" : file === "backgrounds/letter-bg.webp" ? "backgrounds/letter-bg.jpg" : /^photos\/memory-\d+\.webp$/.test(file) ? file.replace(".webp", ".jpg") : file === "envelope/letter-paper.png" ? "envelope/letter-paper.jpg" : file}`;

function Deco({ src, className = "", alt = "" }: { src: string; className?: string; alt?: string }) {
  return <Image src={image(src)} alt={alt} width={64} height={64} className={className} aria-hidden={alt ? undefined : true} />;
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span />{children}<span /></p>;
}

function Title({ kicker, title, note, light = false }: { kicker: string; title: React.ReactNode; note?: string; light?: boolean }) {
  return <div className="section-title"><Eyebrow light={light}>{kicker}</Eyebrow><h2>{title}</h2>{note && <p>{note}</p>}</div>;
}

function Confetti({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  return <AnimatePresence>{burst > 0 && Array.from({ length: reduce ? 0 : 36 }, (_, i) => <motion.i key={`${burst}-${i}`} className="confetti" style={{ left: `${40 + Math.random() * 20}%`, background: ["#e987a9", "#d8a8d5", "#f2cc7b", "#89baa5", "#fff"][i % 5] }} initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: .3 }} animate={{ opacity: 0, x: (Math.random() - .5) * 340, y: -130 - Math.random() * 380, rotate: Math.random() * 720, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5 + Math.random(), ease: "easeOut" }} />)}</AnimatePresence>;
}

function Opening({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion();
  const [giftOpened, setGiftOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const openGift = () => {
    if (opening) return;
    setOpening(true);
    setGiftOpened(true);
    window.setTimeout(onOpen, reduce ? 650 : 1250);
  };
  return <motion.main className="opening" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }} transition={{ duration: .7 }}>
    <div className="opening-grain" />
    <span className="opening-orb orb-one" /><span className="opening-orb orb-two" />
    <Sparkles className="opening-sparkle sparkle-one" aria-hidden="true" /><Deco src="decorations/heart.png" className="opening-sparkle sparkle-two" />
    <div className="opening-layout">
      <motion.div className="opening-copy" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .2, duration: .8 }}>
        <Eyebrow light>SEBUAH KEJUTAN KECIL</Eyebrow>
        <p className="opening-pretitle">Untuk seseorang yang sangat istimewa,</p>
        <h1>Hai, <em>{CONFIG.recipient}.</em></h1>
        <p className="opening-description">{CONFIG.intro}</p>
        <motion.button className="button button-light open-button" onClick={openGift} disabled={opening} whileHover={opening ? undefined : { y: -2 }} whileTap={opening ? undefined : { scale: .97 }}>{opening ? "Your gift is opening" : "Open your surprise"} {opening ? <Sparkles size={16} /> : <ArrowRight size={17} />}</motion.button>
        <p className="opening-footnote"><Sparkles size={12} /> Dibuat dengan sedikit cinta, khusus untukmu</p>
      </motion.div>
      <motion.div className="gift-stage" initial={{ y: 30, opacity: 0, rotate: 2 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ delay: .38, duration: .9 }}>
        <motion.div className="gift-shadow" animate={reduce ? undefined : { scale: [.94, 1.06, .94] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="gift-halo" animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [.4, .7, .4] }} transition={{ duration: 4.5, repeat: Infinity }} />
        <motion.div animate={reduce || giftOpened ? undefined : { y: [0, -12, 0], rotate: [-1, 1.3, -1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className={`gift-box ${giftOpened ? "gift-box-opened" : ""}`}>
          <AnimatePresence mode="wait" initial={false}><motion.div key={giftOpened ? "opened" : "closed"} className="gift-art" initial={{ opacity: 0, scale: .86, y: 14, rotate: -4 }} animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, scale: .92, y: -12 }} transition={{ duration: reduce ? .2 : .48, ease: [.22, 1, .36, 1] }}><Image priority src={image(giftOpened ? "gifts/gift-box-open.png" : "gifts/gift-box.png")} alt={giftOpened ? "Hadiah terbuka, kejutan kecil di dalamnya" : "Hadiah mungil yang menunggu dibuka"} fill sizes="(max-width: 700px) 72vw, 390px" className="object-contain" /></motion.div></AnimatePresence>
          {giftOpened && <motion.span className="gift-open-spark gift-open-spark-one" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [0, 1, .6], scale: [0, 1.2, 1], rotate: [0, 25, -12] }} transition={{ duration: .8 }}><Sparkles size={31} /></motion.span>}
          {giftOpened && <motion.span className="gift-open-spark gift-open-spark-two" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [0, 1, .6], scale: [0, 1.15, 1], rotate: [0, -20, 12] }} transition={{ duration: .75, delay: .12 }}><Sparkles size={22} /></motion.span>}
        </motion.div>
        <span className="gift-tag">a little something <Heart size={12} fill="currentColor" /></span>
      </motion.div>
    </div>
    <p className="opening-scroll"><span /> Siapkan sedikit waktu untukmu</p>
  </motion.main>;
}

function Greeting({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  return <section className="greeting section-wrap" id="greeting">
    <div className="greeting-ornament"><Deco src="decorations/flower.png" /><span /><Deco src="decorations/flower.png" /></div>
    <div className="greeting-inner"><Eyebrow>DARI HATI, UNTUKMU</Eyebrow>
      <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}>Hari ini, dunia <em>merayakanmu.</em></motion.h2>
      <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .16, duration: .7 }}>{CONFIG.greeting}</motion.p>
      <p className="greeting-signature">Dengan segenap sayang <Heart size={13} fill="currentColor" /></p>
    </div>
    <Deco src="decorations/heart.png" className="greeting-heart heart-a" /><Deco src="decorations/star.png" className="greeting-heart heart-b" />
    <Confetti burst={burst} />
  </section>;
}

function Cake({ onBlow }: { onBlow: () => void }) {
  const [blown, setBlown] = useState(false);
  const onClick = () => { if (blown) return; setBlown(true); onBlow(); };
  return <section className="cake-section section-wrap" id="birthday">
    <div className="cake-layout"><div className="cake-copy"><Eyebrow>BUAT KAMU, HARI INI</Eyebrow><h2>Make a wish.<br /><em>It’s your day.</em></h2>
      <p>Pejamkan mata, pikirkan satu harapan terbaikmu, lalu tiup lilinnya. Aku ikut aminkan dari sini. 🤍</p>
      <span className="cake-hint"><span className="hint-dot" /> {blown ? "Harapanmu sudah terbang ke langit." : "Sentuh lilin untuk meniupnya."}</span>
      <AnimatePresence>{blown && <motion.div className="birthday-message" initial={{ opacity: 0, y: 9, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }}><Sparkles size={17} /><span>Selamat bertambah indah, {CONFIG.recipient}. Semoga harapan baikmu segera menemukan jalan pulang.</span></motion.div>}</AnimatePresence>
    </div>
    <div className={`cake-stage ${blown ? "cake-blown" : ""}`}><span className="cake-spotlight" /><motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}><Image src={image("cake/cake.png")} alt="Kue ulang tahun spesial untukmu" width={510} height={510} className="cake-art" /></motion.div>
      <button className="candle-button" onClick={onClick} aria-label={blown ? "Harapan sudah terkirim" : "Tiup lilin ulang tahun"} disabled={blown}><Image src={image(blown ? "cake/candle-off.png" : "cake/candle-lit.png")} alt={blown ? "Lilin padam" : "Lilin menyala, sentuh untuk meniup"} fill sizes="90px" className="object-contain" />{!blown && <motion.span className="candle-glow" animate={{ scale: [1, 1.18, .93, 1], opacity: [.5, .72, .5] }} transition={{ duration: 1.4, repeat: Infinity }} />}</button>
    </div></div>
  </section>;
}

function Letter() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(false);
  useEffect(() => { if (!open) { setTyped(false); return; } const timer = window.setTimeout(() => setTyped(true), 550); return () => clearTimeout(timer); }, [open]);
  return <section className="letter-section section-wrap" id="letter"><div className="letter-backdrop" />
    <Title kicker="SEDIKIT KATA DARI HATI" title={<>Sebuah surat <em>untukmu.</em></>} note="Pesan singkat khusus untukmu." />
    <div className={`letter-scene ${open ? "is-open" : ""}`}>
      {!open ? <motion.button className="envelope-trigger" onClick={() => setOpen(true)} whileHover={{ y: -6, rotate: -1 }} whileTap={{ scale: .98 }} aria-label="Buka surat spesial"><div className="envelope-img"><Image src={image("envelope/envelope-closed.png")} fill alt="Amplop berisi surat untukmu" sizes="min(70vw, 350px)" className="object-contain" /></div><span>Buka suratmu <Heart size={12} fill="currentColor" /></span></motion.button>
        : <AnimatePresence><motion.article className="letter-paper" initial={{ opacity: 0, y: 45, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 35, scale: .94 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}><Image src="/assets/premium/envelope/letter-art-v3.png" alt="" fill sizes="(max-width: 600px) 86vw, 420px" className="letter-art" /><button className="letter-close" onClick={() => setOpen(false)} aria-label="Tutup surat"><X size={17} /></button></motion.article></AnimatePresence>}
      <div className="letter-floor" />
    </div><p className="letter-instruction">{open ? "Surat ini untukmu." : "Sentuh amplop untuk membuka."}</p>
  </section>;
}

function Gallery({ onSelect }: { onSelect: (index: number) => void }) {
  return <section className="gallery-section section-wrap" id="memories"><Title kicker="SEKEPING-KEPING BAHAGIA" title={<>Potongan kecil <em>tentang kita.</em></>} note="Sepuluh momen sederhana yang akan selalu punya tempat istimewa." />
    <div className="gallery-grid">{CONFIG.memories.map((memory, i) => <motion.button className={`polaroid polaroid-${i + 1}`} key={i} onClick={() => onSelect(i)} initial={{ opacity: 0, y: 24, rotate: (i % 2 ? 1 : -1) * 4 }} whileInView={{ opacity: 1, y: 0, rotate: (i % 2 ? 1 : -1) * (i % 3 + 1) }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65, delay: (i % 5) * .08 }} whileHover={{ y: -9, rotate: 0, scale: 1.035, zIndex: 3 }} whileTap={{ scale: .98 }}><span className="photo-wrap"><Image src={image(`photos/memory-${i + 1}.webp`)} alt={memory.caption} fill sizes="(max-width: 640px) 42vw, (max-width: 980px) 27vw, 20vw" /></span><span className="photo-caption">{memory.caption}</span><span className="photo-date">{memory.date}</span>{i === 2 && <span className="photo-tape" />}{i === 6 && <span className="photo-heart"><Heart size={20} fill="currentColor" /></span>}</motion.button>)}</div>
    <div className="gallery-footnote"><Sparkles size={14} /> Klik foto untuk melihat kenangan lebih dekat.</div>
  </section>;
}

function Timeline() {
  return <section className="timeline-section section-wrap" id="story"><div className="timeline-head"><div><Eyebrow>YANG INGIN KUSIMPAN</Eyebrow><h2>Dan ceritanya <em>terus berlanjut.</em></h2></div><p>Setiap momen terasa lebih berarti karena aku menjalaninya bersamamu.</p></div>
    <div className="timeline">{CONFIG.memories.filter((_, i) => i % 2 === 0).map((memory, n) => { const i = n * 2; return <motion.article className={`timeline-entry ${n % 2 ? "timeline-right" : ""}`} key={i} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .24 }} transition={{ duration: .7 }}><span className="timeline-dot"><Heart size={12} fill="currentColor" /></span><div className="timeline-card"><span className="timeline-date"><span /> MOMEN KE-{String(n + 1).padStart(2, "0")}</span><h3>{memory.caption}</h3><p>{memory.note}</p><div className="timeline-image"><Image src={image(`photos/memory-${i + 1}.webp`)} alt={memory.caption} fill sizes="(max-width: 640px) 74vw, 330px" /></div><span className="timeline-caption">{memory.date}</span></div></motion.article>; })}</div>
  </section>;
}

function Closing({ burst, onReplay }: { burst: number; onReplay: () => void }) {
  return <section className="closing section-wrap" id="closing"><div className="closing-glow" /><Deco src="decorations/heart.png" className="closing-heart heart-left" /><Deco src="decorations/star.png" className="closing-heart star-right" /><Deco src="decorations/heart.png" className="closing-heart heart-right" />
    <Eyebrow light>SATU HAL LAGI</Eyebrow><motion.div className="closing-heart-main" initial={{ scale: .8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 130, damping: 11 }}><Heart size={39} strokeWidth={1.15} fill="currentColor" /></motion.div>
    <h2>{CONFIG.closing}</h2><p className="closing-to">Untukmu, dengan sepenuh hati. <Heart size={13} fill="currentColor" /></p><div className="closing-signature"><span>DENGAN CINTA,</span><em>{CONFIG.sender}</em></div>
    <button className="button button-light replay-button" onClick={onReplay}><RotateCcw size={15} /> Putar ulang kejutan</button><Confetti burst={burst} /><div className="closing-footer"><span>BUATAN KHUSUS UNTUKMU</span><Heart size={12} fill="currentColor" /><span>LUVORA PREMIUM</span></div>
  </section>;
}

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (i: number) => void }) {
  useEffect(() => { const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") onChange((index + 9) % 10); if (e.key === "ArrowRight") onChange((index + 1) % 10); }; window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key); }, [index, onClose, onChange]);
  const memory = CONFIG.memories[index];
  return <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><button className="lightbox-close" aria-label="Tutup foto" onClick={onClose}><X size={19} /></button><button className="lightbox-arrow lightbox-prev" aria-label="Foto sebelumnya" onClick={e => { e.stopPropagation(); onChange((index + 9) % 10); }}><ArrowLeft size={19} /></button><motion.div key={index} className="lightbox-content" onClick={e => e.stopPropagation()} initial={{ opacity: 0, scale: .94, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .3 }}><div className="lightbox-photo"><Image src={image(`photos/memory-${index + 1}.webp`)} alt={memory.caption} fill sizes="(max-width: 700px) 86vw, 740px" priority /></div><p className="lightbox-count">KENANGAN {String(index + 1).padStart(2, "0")} / 10</p><h3>{memory.caption}</h3><p className="lightbox-date">{memory.date}</p></motion.div><button className="lightbox-arrow lightbox-next" aria-label="Foto berikutnya" onClick={e => { e.stopPropagation(); onChange((index + 1) % 10); }}><ArrowRight size={19} /></button></motion.div>;
}

function MusicControl({ started }: { started: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const toggle = async () => { const el = audio.current; if (!el) return; if (playing) { el.pause(); setPlaying(false); return; } try { await el.play(); setPlaying(true); setMissing(false); } catch { setMissing(true); } };
  useEffect(() => { if (!started || !audio.current) return; const el = audio.current; el.play().then(() => setPlaying(true)).catch(() => {}); return () => el.pause(); }, [started]);
  return <div className="music-control"><audio ref={audio} src={image("music/birthday-track-v2.mp3")} loop preload="none" onError={() => setMissing(true)} /><button onClick={toggle} aria-label={playing ? "Matikan musik" : "Putar musik"} title={missing ? "File musik tidak ditemukan" : "Musik latar"}><span className={`music-disc ${playing ? "music-playing" : ""}`}>{playing ? <Pause size={15} fill="currentColor" /> : <Music2 size={16} />}</span><span className="music-label">{missing ? "Musik tidak tersedia" : playing ? "Musik on" : "Putar musik"}</span></button></div>;
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [section, setSection] = useState("greeting");
  const [burst, setBurst] = useState(0);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [showTop, setShowTop] = useState(false);
  const celebration = useCallback(() => setBurst(n => n + 1), []);
  const replay = useCallback(() => { setOpened(false); setPhotoIndex(null); setSection("greeting"); window.scrollTo({ top: 0, behavior: "smooth" }); }, []);
  useEffect(() => { const handler = () => setShowTop(window.scrollY > 600); window.addEventListener("scroll", handler, { passive: true }); return () => window.removeEventListener("scroll", handler); }, []);
  useEffect(() => { if (!opened) return; const ids = ["greeting", "birthday", "letter", "memories", "story", "closing"]; const observers = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setSection(entry.target.id); }), { rootMargin: "-30% 0px -60% 0px" }); ids.forEach(id => { const el = document.getElementById(id); if (el) observers.observe(el); }); return () => observers.disconnect(); }, [opened]);
  const nav = [{ id: "greeting", label: "Awal" }, { id: "birthday", label: "Harapan" }, { id: "letter", label: "Surat" }, { id: "memories", label: "Kenangan" }, { id: "closing", label: "Untukmu" }];
  return <div className="site-shell"><AnimatePresence mode="wait">{!opened ? <Opening key="opening" onOpen={() => { setOpened(true); setBurst(n => n + 1); }} /> : <motion.div className="main-site" key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6 }}><div className="page-grain" />
    <header className="topbar"><a href="#greeting" className="brand" aria-label="Luvora"><Image src="/logo.svg" alt="" width={34} height={34} className="brand-logo" /><span>luvora<span className="brand-dot">.</span><small>PREMIUM SURPRISE</small></span></a><nav className="desktop-nav" aria-label="Navigasi utama">{nav.map(n => <a className={section === n.id ? "nav-active" : ""} key={n.id} href={`#${n.id}`}>{n.label}</a>)}</nav><a className="topbar-note" href="#closing">a little something <ArrowDownLeft size={14} /></a></header>
    <main><Greeting burst={burst} /><Cake onBlow={celebration} /><Letter /><Gallery onSelect={setPhotoIndex} /><Timeline /><Closing burst={burst} onReplay={replay} /></main>
    <footer className="site-footer"><span>SEBUAH SCRAPBOOK DIGITAL</span><Heart size={12} fill="currentColor" /><span>DIRANGKAI DENGAN SAYANG</span></footer>
    <MusicControl started={opened} />
    <AnimatePresence>{photoIndex !== null && <Lightbox index={photoIndex} onClose={() => setPhotoIndex(null)} onChange={setPhotoIndex} />}</AnimatePresence>
    <AnimatePresence>{showTop && <motion.button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Kembali ke atas" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><ArrowDown size={17} /></motion.button>}</AnimatePresence>
    </motion.div>}</AnimatePresence></div>;
}
