import { useState, useEffect, useRef } from "react";

const R = "#E31837", P = "#FF6B8A", DARK = "#1a1a2e";
const gText = { background: `linear-gradient(135deg,${R},${P})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" };
const gBg = { background: `linear-gradient(135deg,${R},${P})` };

const INFO = [
  { icon: "🏆", title: "Uncompromising Quality", body: "Premium materials and state-of-the-art technology ensure every order — from a single business card to a 10-foot banner — looks absolutely flawless." },
  { icon: "💰", title: "Affordable Pricing", body: "Great printing should be accessible to every business. Transparent, competitive pricing means you always know what you're paying — no hidden fees, ever." },
  { icon: "⚡", title: "Fast & Reliable Delivery", body: "Deadlines matter. Our streamlined production process means your materials arrive on time, every time — even for last-minute convention and event orders." },
];

const PLANS = [
  { icon: "📄", name: "Standard Print", price: "$29", unit: "pack", desc: "Perfect for small runs — business cards, flyers, and A5 menus for everyday needs.", features: ["Up to 100 units per order", "Standard paper stock", "A6, A5 & business card sizes", "2–3 day turnaround", "Single or double-sided"], pop: false },
  { icon: "🖼️", name: "Professional Print", price: "$79", unit: "pack", desc: "Ideal for restaurants and retail — menus, table flags, posters, and display banners.", features: ["Up to 500 units per order", "Premium gloss or matte stock", "A4, A3 & custom sizes", "24-hour turnaround", "Lamination options included"], pop: true },
  { icon: "🚩", name: "Large Format Print", price: "$149", unit: "unit", desc: "Go big with trade show banners, convention displays, and oversized signage.", features: ["Custom dimensions available", "Heavy-duty banner material", "Pull-up & flat banner styles", "48-hour production", "Eyelets & hemming included"], pop: false },
];

const TESTIMONIALS = [
  [
    { i: "MR", name: "Maria Rodriguez", co: "La Cocina Restaurant", q: "WidePrintLabs completely transformed our restaurant's look. The menus are stunning and the table flags are the perfect touch. Incredible value for money." },
    { i: "JL", name: "James Liu", co: "TechFair Events", q: "We ordered 500 flyers for our grand opening and every single one was perfect. Fast delivery, amazing quality — they're our go-to printers now." },
    { i: "SP", name: "Sarah Parker", co: "Elevate Marketing Co.", q: "Our convention banners stopped people in their tracks. The colors were vibrant, the print was sharp, and the team was incredibly responsive." },
  ],
  [
    { i: "DK", name: "David Kim", co: "Kim & Co. Consulting", q: "As a small business, budget matters. WidePrintLabs gave us premium quality business cards at a price we could afford. Clients constantly compliment them." },
    { i: "AT", name: "Amanda Torres", co: "GreenLeaf Organics", q: "We needed a rush order for a trade show and they delivered — literally — in 24 hours. The quality was exceptional. I was blown away." },
    { i: "NB", name: "Nathan Brooks", co: "The Harbor Grill", q: "From design help to final delivery, the whole experience was smooth and professional. Our menu redesign gets so many compliments from customers." },
  ],
];

const GALLERY = [
  { icon: "📋", label: "Restaurant Menus", tall: true, wide: false },
  { icon: "📇", label: "Business Cards", tall: false, wide: false },
  { icon: "🗒️", label: "Flyer Campaigns", tall: false, wide: false },
  { icon: "🚩", label: "Event Banners", tall: true, wide: false },
  { icon: "🎪", label: "Convention Displays", tall: false, wide: true },
  { icon: "🍽️", label: "Table Flag Menus", tall: false, wide: false },
  { icon: "📰", label: "Retail Posters", tall: false, wide: false },
];

const PRODUCTS = [
  { cat: "cards", icon: "📇", name: "Standard Business Cards", sz: '3.5" × 2"', price: "$12" },
  { cat: "cards", icon: "💳", name: "Premium Business Cards", sz: '3.5" × 2" Gloss', price: "$18" },
  { cat: "cards", icon: "🃏", name: "Foil Business Cards", sz: '3.5" × 2" Foil', price: "$29" },
  { cat: "menus", icon: "📋", name: "Single Page Menu", sz: 'A4 / 8.5" × 11"', price: "$25" },
  { cat: "menus", icon: "📖", name: "Bi-Fold Menu", sz: "A3 folded to A4", price: "$35" },
  { cat: "menus", icon: "🍽️", name: "Table Flag Menu", sz: '4" × 6" tent card', price: "$22" },
  { cat: "banners", icon: "🚩", name: "Pull-Up Banner", sz: '33" × 80"', price: "$79" },
  { cat: "banners", icon: "🎪", name: "Convention Banner", sz: "6ft × 3ft", price: "$149" },
  { cat: "banners", icon: "🏷️", name: "Window Vinyl Banner", sz: "Custom sizes", price: "$95" },
  { cat: "flyers", icon: "🗒️", name: "A6 Mini Flyer", sz: '4.1" × 5.8"', price: "$15" },
  { cat: "flyers", icon: "📰", name: "A5 Flyer", sz: '5.8" × 8.3"', price: "$20" },
  { cat: "flyers", icon: "🗞️", name: "A4 Full Poster", sz: '8.3" × 11.7"', price: "$30" },
];

const GRAD_CLASSES = [
  { background: `linear-gradient(135deg,${R},${P})` },
  { background: `linear-gradient(135deg,${P},${R})` },
  { background: `linear-gradient(135deg,#c0152e,${R})` },
  { background: `linear-gradient(135deg,${P},#c05070)` },
];

// ─── Small helpers ─────────────────────────────────────────────────────────
function Tag({ children }) {
  return (
    <span style={{ display: "inline-block", background: "rgba(227,24,55,.09)", color: R, border: `1px solid rgba(227,24,55,.2)`, borderRadius: 20, padding: "4px 14px", fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
      {children}
    </span>
  );
}

function HoverCard({ children, style = {} }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ ...style, transform: h ? "translateY(-5px)" : "none", transition: "all .3s" }}>
      {children(h)}
    </div>
  );
}

// ─── Nav ───────────────────────────────────────────────────────────────────
function Nav({ onShop }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav style={{ position: "fixed", top: 0, width: "100%", background: "rgba(255,255,255,.97)", backdropFilter: "blur(12px)", zIndex: 1000, boxShadow: scrolled ? "0 2px 20px rgba(227,24,55,.1)" : "none", transition: "box-shadow .3s" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
        <div style={{ fontSize: "1.4rem", fontWeight: 900, ...gText }}>🖨️ WidePrintLabs</div>
        <div style={{ display: "flex", gap: "1.6rem", alignItems: "center" }}>
          {["about","services","gallery","testimonials","contact"].map(id => (
            <button key={id} onClick={() => go(id)} style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14, color: "#333", textTransform: "capitalize", padding: 0 }}
              onMouseEnter={e => e.target.style.color = R} onMouseLeave={e => e.target.style.color = "#333"}>{id}</button>
          ))}
          <button onClick={onShop} style={{ ...gBg, color: "#fff", border: "none", borderRadius: 25, padding: "8px 18px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Shop Now</button>
        </div>
      </div>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────
function Hero({ onShop }) {
  return (
    <section style={{ minHeight: "100vh", background: `linear-gradient(135deg,${DARK},#2d1b2e,${DARK})`, display: "flex", alignItems: "center", paddingTop: 66, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 70% 50%,rgba(227,24,55,.15),transparent 60%)` }} />
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: R, opacity: .05, top: -200, right: -100 }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: P, opacity: .05, bottom: -100, left: -100 }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "4rem 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", position: "relative", zIndex: 1, width: "100%" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(227,24,55,.15)", border: "1px solid rgba(227,24,55,.3)", color: P, padding: "5px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700, marginBottom: 18 }}>⭐ Trusted by 500+ Businesses</div>
          <h1 style={{ fontSize: "3.2rem", fontWeight: 900, lineHeight: 1.1, color: "#fff", marginBottom: 18 }}>
            Premium Printing<br />At <span style={gText}>Unbeatable</span><br />Prices
          </h1>
          <p style={{ color: "rgba(255,255,255,.7)", fontSize: "1.05rem", lineHeight: 1.75, marginBottom: 28 }}>
            From sleek business cards to grand convention banners — we bring your brand to life with stunning quality and fast turnaround times.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              style={{ ...gBg, color: "#fff", border: "none", padding: "12px 28px", borderRadius: 30, fontWeight: 700, fontSize: 15, cursor: "pointer", boxShadow: "0 6px 20px rgba(227,24,55,.4)" }}>View Packages</button>
            <button onClick={onShop}
              style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,.35)", padding: "12px 28px", borderRadius: 30, fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Shop Now →</button>
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 20, padding: "2rem", backdropFilter: "blur(20px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
            {[["📇","Business Cards","From $12"],["🍽️","Restaurant Menus","From $25"],["🚩","Banners","From $35"],["🗓️","Flyers","From $15"]].map(([ico,nm,pr]) => (
              <div key={nm} style={{ background: "rgba(255,255,255,.07)", borderRadius: 12, padding: "1.2rem", textAlign: "center", border: "1px solid rgba(255,255,255,.1)" }}>
                <div style={{ fontSize: "2rem", marginBottom: 6 }}>{ico}</div>
                <p style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{nm}</p>
                <span style={{ color: "rgba(255,255,255,.5)", fontSize: 12 }}>{pr}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,.1)" }}>
            {[["500+","Clients"],["24hr","Turnaround"],["100%","Satisfaction"]].map(([v,l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <strong style={{ display: "block", fontSize: "1.5rem", fontWeight: 800, ...gText }}>{v}</strong>
                <span style={{ color: "rgba(255,255,255,.5)", fontSize: 12 }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── About ─────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ padding: "6rem 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        <div style={{ position: "relative" }}>
          <div style={{ ...gBg, borderRadius: 20, height: 440, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
            <div style={{ fontSize: "10rem", opacity: .15 }}>🖨️</div>
            <p style={{ position: "absolute", bottom: "2rem", left: "2rem", right: "2rem", color: "#fff", fontWeight: 700, fontSize: "1.2rem" }}>Your Local Printing Partner Since 2010</p>
          </div>
          <div style={{ position: "absolute", top: "2rem", right: "-1.2rem", background: "#fff", borderRadius: 14, padding: "1rem 1.3rem", boxShadow: "0 10px 30px rgba(0,0,0,.15)", textAlign: "center" }}>
            <strong style={{ display: "block", fontSize: "2rem", color: R }}>14+</strong>
            <span style={{ fontSize: 12, color: "#888" }}>Years Exp.</span>
          </div>
        </div>
        <div>
          <Tag>About Us</Tag>
          <h2 style={{ fontSize: "2.4rem", fontWeight: 800, color: DARK, lineHeight: 1.2, marginBottom: "1rem" }}>Your One-Stop Business Printing Solution</h2>
          <p style={{ color: "#666", lineHeight: 1.8, marginBottom: "1.2rem" }}>At WidePrintLabs, we believe every business deserves high-quality printed materials without breaking the bank. We provide companies of all sizes with everything they need to make a lasting impression.</p>
          <p style={{ color: "#666", lineHeight: 1.8, marginBottom: "1.8rem" }}>From crisp restaurant menus and eye-catching banners to professional business cards and table flag menus — we do it all, whether you're preparing for a convention, launching a new brand, or refreshing your storefront.</p>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {["Menus, flyers, banners & business cards","Table flag menus & convention fair banners","Low-cost pricing without compromising quality","Fast turnaround with bulk order discounts","Design assistance available for all orders"].map(t => (
              <li key={t} style={{ display: "flex", alignItems: "center", gap: 10, color: "#444", fontWeight: 500, fontSize: 15 }}>
                <span style={{ ...gText, fontWeight: 900 }}>✓</span>{t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── Info ──────────────────────────────────────────────────────────────────
function Info() {
  return (
    <section id="info" style={{ padding: "6rem 2rem", background: "#fff5f7" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Tag>Why WidePrintLabs</Tag>
          <h2 style={{ fontSize: "2.4rem", fontWeight: 800, color: DARK, marginBottom: ".8rem" }}>Print Smarter, Not Harder</h2>
          <p style={{ color: "#666", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>Three core principles that set us apart from the competition.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2rem" }}>
          {INFO.map(c => (
            <HoverCard key={c.title} style={{ background: "#fff", borderRadius: 20, padding: "2.5rem", border: "1px solid rgba(227,24,55,.08)", boxShadow: "0 5px 25px rgba(227,24,55,.06)" }}>
              {() => (
                <>
                  <div style={{ width: 60, height: 60, ...gBg, borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "1.5rem" }}>{c.icon}</div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: DARK, marginBottom: ".8rem" }}>{c.title}</h3>
                  <p style={{ color: "#666", lineHeight: 1.7, fontSize: ".95rem" }}>{c.body}</p>
                </>
              )}
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services ──────────────────────────────────────────────────────────────
function Services({ onShop }) {
  return (
    <section id="services" style={{ padding: "6rem 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Tag>Our Packages</Tag>
          <h2 style={{ fontSize: "2.4rem", fontWeight: 800, color: DARK, marginBottom: ".8rem" }}>Simple, Transparent Pricing</h2>
          <p style={{ color: "#666", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>Three packages designed to meet the needs of any business, any size.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2rem" }}>
          {PLANS.map(pl => (
            <HoverCard key={pl.name} style={{ borderRadius: 24, padding: "2.5rem", border: `2px solid ${pl.pop ? R : "#f0f0f0"}`, background: pl.pop ? "linear-gradient(135deg,#fff5f7,#fff)" : "#fff", position: "relative" }}>
              {h => (
                <>
                  {pl.pop && <div style={{ position: "absolute", top: "1.5rem", right: "1.5rem", ...gBg, color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>Most Popular</div>}
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{pl.icon}</div>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: DARK, marginBottom: ".5rem" }}>{pl.name}</h3>
                  <p style={{ color: "#666", fontSize: ".9rem", lineHeight: 1.6, marginBottom: "1rem" }}>{pl.desc}</p>
                  <div style={{ fontSize: "2.8rem", fontWeight: 900, ...gText, marginBottom: "1.2rem" }}>
                    {pl.price} <span style={{ fontSize: "1rem", WebkitTextFillColor: "#bbb" }}>/ {pl.unit}</span>
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, marginBottom: "2rem", display: "flex", flexDirection: "column", gap: ".7rem" }}>
                    {pl.features.map(f => (
                      <li key={f} style={{ display: "flex", alignItems: "center", gap: ".7rem", color: "#555", fontSize: ".9rem" }}>
                        <span style={{ color: P, fontSize: ".5rem" }}>●</span>{f}
                      </li>
                    ))}
                  </ul>
                  <button onClick={onShop} style={{ display: "block", width: "100%", padding: ".8rem", borderRadius: 25, fontWeight: 700, fontSize: ".9rem", cursor: "pointer", transition: "all .25s", ...(pl.pop ? { ...gBg, color: "#fff", border: "none", boxShadow: "0 5px 20px rgba(227,24,55,.3)" } : { background: "transparent", color: R, border: `2px solid ${R}` }) }}>
                    Order Now
                  </button>
                </>
              )}
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ──────────────────────────────────────────────────────────
function Testimonials() {
  const [cur, setCur] = useState(0);
  const tot = TESTIMONIALS.length;
  useEffect(() => { const t = setInterval(() => setCur(c => (c + 1) % tot), 5000); return () => clearInterval(t); }, []);
  return (
    <section id="testimonials" style={{ padding: "6rem 2rem", background: "#fff5f7" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Tag>Testimonials</Tag>
          <h2 style={{ fontSize: "2.4rem", fontWeight: 800, color: DARK, marginBottom: ".8rem" }}>What Our Clients Say</h2>
          <p style={{ color: "#666", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>Hear from businesses who trust WidePrintLabs.</p>
        </div>
        <div style={{ overflow: "hidden" }}>
          <div style={{ display: "flex", transition: "transform .5s ease", transform: `translateX(-${cur * 100}%)` }}>
            {TESTIMONIALS.map((slide, si) => (
              <div key={si} style={{ minWidth: "100%", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2rem" }}>
                {slide.map(t => (
                  <div key={t.name} style={{ background: "#fff", borderRadius: 20, padding: "2rem", boxShadow: "0 5px 25px rgba(227,24,55,.06)", border: "1px solid rgba(227,24,55,.07)" }}>
                    <div style={{ color: R, marginBottom: "1rem" }}>★★★★★</div>
                    <p style={{ color: "#555", lineHeight: 1.75, fontSize: ".95rem", fontStyle: "italic", marginBottom: "1.5rem" }}>"{t.q}"</p>
                    <div style={{ display: "flex", alignItems: "center", gap: ".8rem" }}>
                      <div style={{ width: 44, height: 44, borderRadius: "50%", ...gBg, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, flexShrink: 0, fontSize: 14 }}>{t.i}</div>
                      <div>
                        <strong style={{ display: "block", fontSize: ".9rem", color: DARK }}>{t.name}</strong>
                        <span style={{ fontSize: ".8rem", color: "#aaa" }}>{t.co}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: ".8rem", marginTop: "1.5rem" }}>
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setCur(i)} style={{ width: cur === i ? 28 : 10, height: 10, borderRadius: 6, border: "none", background: cur === i ? R : "#ddd", cursor: "pointer", transition: "all .3s", padding: 0 }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "1rem" }}>
          {["◀","▶"].map((a, i) => (
            <button key={a} onClick={() => setCur(c => (c + (i ? 1 : -1) + tot) % tot)}
              style={{ width: 44, height: 44, borderRadius: "50%", border: `2px solid rgba(227,24,55,.3)`, background: "#fff", color: R, cursor: "pointer", fontSize: "1rem" }}>{a}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ───────────────────────────────────────────────────────────────
function Gallery() {
  return (
    <section id="gallery" style={{ padding: "6rem 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Tag>Our Work</Tag>
          <h2 style={{ fontSize: "2.4rem", fontWeight: 800, color: DARK, marginBottom: ".8rem" }}>Print Portfolio</h2>
          <p style={{ color: "#666", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>From intimate table menus to towering event displays.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridAutoRows: "180px", gap: "1.2rem" }}>
          {GALLERY.map((g, i) => {
            const [h, setH] = useState(false);
            return (
              <div key={g.label} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
                style={{ borderRadius: 16, overflow: "hidden", position: "relative", cursor: "pointer", ...GRAD_CLASSES[i % GRAD_CLASSES.length], gridRow: g.tall ? "span 2" : "span 1", gridColumn: g.wide ? "span 2" : "span 1" }}>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem", opacity: .2 }}>{g.icon}</div>
                <div style={{ position: "absolute", inset: 0, background: h ? "rgba(227,24,55,.72)" : "transparent", transition: "all .3s", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "#fff", fontWeight: 700, opacity: h ? 1 : 0, transform: h ? "none" : "translateY(10px)", transition: "all .3s", fontSize: ".9rem" }}>{g.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ───────────────────────────────────────────────────────────────
function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ first: "", last: "", email: "", phone: "", service: "Business Cards", msg: "" });
  const inp = { padding: "10px 14px", border: "2px solid #eee", borderRadius: 12, fontSize: ".9rem", outline: "none", width: "100%", fontFamily: "inherit" };
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  return (
    <section id="contact" style={{ padding: "6rem 2rem", background: "#fff5f7" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Tag>Get In Touch</Tag>
          <h2 style={{ fontSize: "2.4rem", fontWeight: 800, color: DARK, marginBottom: ".8rem" }}>Let's Print Something Amazing</h2>
          <p style={{ color: "#666", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>Send us a message and we'll get back to you within a few hours.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "4rem", alignItems: "start" }}>
          <div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: DARK, marginBottom: "1rem" }}>We'd Love To Hear From You</h3>
            <p style={{ color: "#666", lineHeight: 1.7, marginBottom: "2rem" }}>Whether you have a quick question, need a custom quote, or want to discuss a large-scale project — our team is ready to help.</p>
            {[["📍","Location","123 Print Street, Commerce City, CA 90210"],["📞","Phone","(555) 123-4567"],["✉️","Email","hello@wideprintlabs.com"],["⏰","Hours","Mon–Fri: 8am–6pm | Sat: 9am–3pm"]].map(([ico,lbl,val]) => (
              <div key={lbl} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.2rem" }}>
                <div style={{ width: 44, height: 44, ...gBg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>{ico}</div>
                <div><strong style={{ display: "block", fontSize: ".85rem", color: DARK }}>{lbl}</strong><span style={{ fontSize: ".85rem", color: "#888" }}>{val}</span></div>
              </div>
            ))}
          </div>
          <div style={{ background: "#fff", borderRadius: 24, padding: "2.5rem", boxShadow: "0 5px 30px rgba(227,24,55,.08)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "2rem" }}>
                <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🎉</div>
                <p style={{ fontWeight: 700, color: R, fontSize: "1.1rem" }}>Thanks! We'll be in touch within a few hours.</p>
              </div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  <div><label style={{ display: "block", fontSize: ".85rem", fontWeight: 600, color: "#444", marginBottom: 4 }}>First Name</label><input style={inp} value={form.first} onChange={set("first")} placeholder="John" /></div>
                  <div><label style={{ display: "block", fontSize: ".85rem", fontWeight: 600, color: "#444", marginBottom: 4 }}>Last Name</label><input style={inp} value={form.last} onChange={set("last")} placeholder="Doe" /></div>
                </div>
                {[["email","Email","john@company.com","email"],["phone","Phone","(555) 000-0000","tel"]].map(([k,l,ph,t]) => (
                  <div key={k} style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", fontSize: ".85rem", fontWeight: 600, color: "#444", marginBottom: 4 }}>{l}</label>
                    <input type={t} style={inp} value={form[k]} onChange={set(k)} placeholder={ph} />
                  </div>
                ))}
                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ display: "block", fontSize: ".85rem", fontWeight: 600, color: "#444", marginBottom: 4 }}>Service Needed</label>
                  <select style={inp} value={form.service} onChange={set("service")}>
                    {["Business Cards","Restaurant / Cafe Menus","Table Flag Menus","Flyers","Banners & Signage","Convention / Fair Displays","Other / Custom"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ display: "block", fontSize: ".85rem", fontWeight: 600, color: "#444", marginBottom: 4 }}>Tell Us About Your Project</label>
                  <textarea style={{ ...inp, minHeight: 110, resize: "vertical" }} value={form.msg} onChange={set("msg")} placeholder="Describe your print project, quantities, deadline, etc..." />
                </div>
                <button onClick={() => setSent(true)} style={{ width: "100%", padding: "1rem", ...gBg, color: "#fff", border: "none", borderRadius: 25, fontSize: "1rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 5px 20px rgba(227,24,55,.3)" }}>
                  Send Message ✉️
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Shop ──────────────────────────────────────────────────────────────────
function Shop({ onClose }) {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  return (
    <div style={{ position: "fixed", inset: 0, background: "#fff", zIndex: 2000, overflowY: "auto" }}>
      <button onClick={onClose} style={{ position: "fixed", top: "1.2rem", left: "1.2rem", background: "#fff", border: "none", borderRadius: 25, padding: "8px 18px", cursor: "pointer", fontWeight: 700, color: R, boxShadow: "0 3px 15px rgba(0,0,0,.12)", zIndex: 2001, fontSize: 14 }}>← Back to Site</button>
      <div style={{ ...gBg, padding: "5rem 2rem 3rem", textAlign: "center", color: "#fff" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: ".5rem" }}>🛒 Print Shop</h1>
        <p style={{ opacity: .85 }}>Browse our full range — order online in minutes.</p>
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 2rem" }}>
        <div style={{ display: "flex", gap: ".8rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2.5rem" }}>
          {["all","cards","menus","banners","flyers"].map(c => (
            <button key={c} onClick={() => setFilter(c)}
              style={{ padding: "7px 18px", borderRadius: 20, border: `2px solid ${filter === c ? R : "#eee"}`, background: "#fff", color: filter === c ? R : "#555", fontWeight: 600, fontSize: ".85rem", cursor: "pointer", textTransform: "capitalize" }}>
              {c === "all" ? "All Products" : c}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "2rem" }}>
          {shown.map((p, i) => (
            <HoverCard key={p.name} style={{ borderRadius: 20, border: "2px solid #f0f0f0", overflow: "hidden" }}>
              {() => (
                <>
                  <div style={{ height: 150, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3.5rem", ...GRAD_CLASSES[i % GRAD_CLASSES.length], opacity: .85 }}>{p.icon}</div>
                  <div style={{ padding: "1.3rem" }}>
                    <div style={{ fontSize: ".72rem", fontWeight: 700, color: P, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 3 }}>{p.cat}</div>
                    <h3 style={{ fontSize: "1rem", fontWeight: 700, color: DARK, marginBottom: 3 }}>{p.name}</h3>
                    <div style={{ fontSize: ".8rem", color: "#aaa", marginBottom: ".8rem" }}>{p.sz}</div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "1.2rem", fontWeight: 800, color: R }}>{p.price}</span>
                      <button style={{ ...gBg, color: "#fff", border: "none", padding: "6px 14px", borderRadius: 20, fontSize: ".8rem", fontWeight: 700, cursor: "pointer" }}>Add to Cart</button>
                    </div>
                  </div>
                </>
              )}
            </HoverCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────
function Footer({ onShop }) {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer style={{ background: DARK, color: "rgba(255,255,255,.6)", padding: "3rem 2rem", textAlign: "center" }}>
      <div style={{ fontSize: "1.8rem", fontWeight: 900, ...gText, marginBottom: "1rem" }}>🖨️ WidePrintLabs</div>
      <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
        {["about","services","gallery","testimonials","contact"].map(id => (
          <button key={id} onClick={() => go(id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,.6)", cursor: "pointer", fontSize: ".9rem", textTransform: "capitalize" }}>{id}</button>
        ))}
        <button onClick={onShop} style={{ background: "none", border: "none", color: "rgba(255,255,255,.6)", cursor: "pointer", fontSize: ".9rem" }}>Shop</button>
      </div>
      <p style={{ fontSize: ".85rem", opacity: .45 }}>© 2025 WidePrintLabs. All rights reserved.</p>
    </footer>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [shop, setShop] = useState(false);
  return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", color: "#333" }}>
      {shop && <Shop onClose={() => setShop(false)} />}
      <Nav onShop={() => setShop(true)} />
      <Hero onShop={() => setShop(true)} />
      <About />
      <Info />
      <Services onShop={() => setShop(true)} />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer onShop={() => setShop(true)} />
    </div>
  );
}