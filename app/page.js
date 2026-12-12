"use client";
import { useEffect, useState } from "react";
import Art from "./Art";

// EDIT THESE
const WHATSAPP = "919999999999"; // country code + number, no + or spaces
const PHONE_LABEL = "+91 99999 99999";

const cats = [
  { k: "dj", name: "DJ and sound", d: "Speakers, console and party lights for baraat, sangeet and every dance floor." },
  { k: "decor", name: "Decoration", d: "Mandaps, stages, entry gates and backdrops in your colour scheme." },
  { k: "haldi", name: "Haldi and mehndi", d: "Marigold, yellow drapes and cushion seating for the ceremonies at home." },
  { k: "house", name: "House decoration", d: "Lights, flowers and torans for festivals and griha pravesh." },
  { k: "party", name: "Private parties", d: "Balloons, themes and sound for birthdays and anniversaries." },
];

// To use your own photos: put them in /public/gallery and add src: "/gallery/name.jpg"
const gallery = [
  { k: "decor", title: "Wedding mandap", hue: 0 },
  { k: "dj", title: "Sangeet night sound", hue: 0 },
  { k: "haldi", title: "Haldi ceremony", hue: 0 },
  { k: "house", title: "Festival house lights", hue: 0 },
  { k: "party", title: "Birthday party", hue: 0 },
  { k: "decor", title: "Reception stage", hue: -25 },
  { k: "dj", title: "Baraat DJ setup", hue: 50 },
  { k: "haldi", title: "Mehndi night", hue: -20 },
  { k: "house", title: "Griha pravesh decor", hue: 40 },
  { k: "party", title: "Anniversary night", hue: 60 },
];

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const [form, setForm] = useState({ name: "", date: "", type: "Wedding", msg: "" });

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".tile").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const send = (e) => {
    e.preventDefault();
    const text = `Hello Guru DJ & Decor, I am ${form.name}. Event: ${form.type}. Date: ${form.date || "not fixed"}. ${form.msg}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shown = gallery.filter((g) => filter === "all" || g.k === filter);
  const Img = ({ g }) => (g.src ? <img src={g.src} alt={g.title} /> : <div style={{ filter: `hue-rotate(${g.hue}deg)` }}><Art kind={g.k} /></div>);

  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">Guru DJ &amp; Decor</a>
        <nav>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact" className="navcta">Book your date</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="copy">
            <h1><span>Music, flowers</span><span>and light for</span><span>your celebration</span></h1>
            <p className="lead">DJ sound and event decoration for weddings, haldi, mehndi, house functions and private parties in Bari, Dholpur and nearby.</p>
            <div className="ctas">
              <a className="btn solid" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">Book on WhatsApp</a>
              <a className="btn line" href="#gallery">See our work</a>
            </div>
          </div>
          <div className="arch"><Art kind="decor" /></div>
        </section>

        <section id="services" className="sec">
          <h2>What we do</h2>
          <div className="svc">
            {cats.map((c) => (
              <button key={c.k} className="svcard" onClick={() => { setFilter(c.k); document.getElementById("gallery").scrollIntoView({ behavior: "smooth" }); }}>
                <div className="thumb"><Art kind={c.k} /></div>
                <h3>{c.name}</h3>
                <p>{c.d}</p>
              </button>
            ))}
          </div>
        </section>

        <section id="gallery" className="sec tint">
          <h2>Our work</h2>
          <div className="tabs" role="tablist">
            {[["all", "All"], ...cats.map((c) => [c.k, c.name])].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
          <div className="grid">
            {shown.map((g, i) => (
              <button key={g.title} className="tile" style={{ transitionDelay: `${(i % 4) * 80}ms` }} onClick={() => setOpen(g)}>
                <Img g={g} />
                <span>{g.title}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="contact" className="sec contact">
          <div>
            <h2>Tell us about your event</h2>
            <p className="lead">Fill this in and WhatsApp opens with your details ready to send. You can also call {PHONE_LABEL}.</p>
          </div>
          <form onSubmit={send}>
            <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label>Event date<input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
            <label>Event type
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {["Wedding", "Haldi or mehndi", "House function", "Birthday or party", "Other"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label>Message<textarea rows="3" value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} /></label>
            <button className="btn solid" type="submit">Send on WhatsApp</button>
          </form>
        </section>
      </main>

      <footer className="foot">Guru DJ &amp; Decor, Bari, Dholpur, Rajasthan. {PHONE_LABEL}</footer>
      <a className="wa" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">WhatsApp us</a>

      {open && (
        <div className="lb" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <div className="lbbox" onClick={(e) => e.stopPropagation()}>
            <div className="lbimg"><Img g={open} /></div>
            <p>{open.title}</p>
            <button className="btn line" onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
