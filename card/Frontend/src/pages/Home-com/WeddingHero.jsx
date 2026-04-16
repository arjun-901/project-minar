import { useEffect } from "react";
import { Link } from "react-router-dom";

/* ─── inline styles (mirrors styles.css) ─── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@200;300;400;500&display=swap');

.wedding-hero-page{
  font-family:'Jost',sans-serif;
  background:#f5f0e8;
  color:#1a1a18;
  overflow-x:hidden;
}

/* HERO */
.hero{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:80px 48px 80px;position:relative;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:linear-gradient(135deg,#f5f0e8 0%,#ede7d6 50%,#e8dfc8 100%)}

/* rings */
.hero-ring-wrap{position:absolute;top:50%;left:57%;transform:translate(-50%,-50%);width:560px;height:560px;pointer-events:none}
.hero-ring{position:absolute;border-radius:50%;border-style:solid;border-color:transparent}
.ring1{inset:0;border-width:1.5px;border-top-color:#c9a84c;border-right-color:#e8d08a;animation:spinCW 12s linear infinite}
.ring2{inset:22px;border-width:1px;border-bottom-color:#7a8c6e;border-left-color:#b5c4a8;animation:spinCCW 18s linear infinite}
.ring3{inset:52px;border-width:2px;border-top-color:#e8d08a;border-bottom-color:#b5c4a8;animation:spinCW 26s linear infinite}
.ring4{inset:88px;border-width:1px;border-right-color:#c9a84c;border-left-color:#7a8c6e;animation:spinCCW 10s linear infinite}
@keyframes spinCW{to{transform:rotate(360deg)}}
@keyframes spinCCW{to{transform:rotate(-360deg)}}

/* petals */
.petal{position:absolute;border-radius:50% 0;opacity:.1;animation:floatPetal 8s ease-in-out infinite}
@keyframes floatPetal{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-18px) rotate(15deg)}}

/* hero content */
.hero-content{position:relative;z-index:2}
.hero-tag{display:inline-flex;align-items:center;gap:10px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#c9a84c;margin-bottom:24px;animation:fadeUp .8s ease .2s both}
.hero-tag::before,.hero-tag::after{content:'';width:32px;height:1px;background:#c9a84c;opacity:.6}
.hero-h1{font-family:'Cormorant Garamond',serif;font-size:clamp(46px,5.5vw,74px);font-weight:300;line-height:1.1;letter-spacing:-.01em;color:#1a1a18;animation:fadeUp .8s ease .4s both}
.hero-h1 em{font-style:italic;color:#4a5c40;position:relative}
.hero-h1 em::after{content:'';position:absolute;bottom:4px;left:0;right:0;height:2px;background:linear-gradient(90deg,#c9a84c,#b5c4a8);transform:scaleX(0);transform-origin:left;animation:lineReveal 1s ease 1.2s forwards}
@keyframes lineReveal{to{transform:scaleX(1)}}
.hero-p{margin-top:20px;max-width:380px;font-size:15px;font-weight:300;line-height:1.8;color:#6b6b60;animation:fadeUp .8s ease .6s both}
.hero-cta{margin-top:36px;display:flex;gap:16px;align-items:center;animation:fadeUp .8s ease .8s both}
.btn-primary{background:#4a5c40;color:#f5f0e8;border:none;padding:14px 32px;font-family:'Jost',sans-serif;font-size:12px;font-weight:400;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;position:relative;overflow:hidden;transition:transform .3s,box-shadow .3s}
.btn-primary::before{content:'';position:absolute;inset:0;background:#7a8c6e;transform:scaleX(0);transform-origin:left;transition:transform .4s ease}
.btn-primary:hover::before{transform:scaleX(1)}.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(74,92,64,.35)}
.btn-primary span{position:relative;z-index:1}
.btn-ghost{background:transparent;color:#4a5c40;border:1px solid #4a5c40;padding:13px 32px;font-family:'Jost',sans-serif;font-size:12px;font-weight:400;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;transition:all .3s ease}
.btn-ghost:hover{background:#4a5c40;color:#f5f0e8;transform:translateY(-2px)}

/* hero card stack */
.hero-visual{position:relative;z-index:2;display:flex;justify-content:center;align-items:center}
.hero-card-stack{position:relative;width:300px;height:380px}
.hero-card-back{position:absolute;top:28px;left:28px;right:-28px;bottom:-28px;background:#7a8c6e;border-radius:4px;animation:cardFloat2 6s ease-in-out infinite}
.hero-card-front{position:absolute;inset:0;background:linear-gradient(135deg,#4a5c40 0%,#2d3d25 100%);border-radius:4px;overflow:hidden;box-shadow:0 8px 40px rgba(26,26,24,.22);animation:cardFloat 6s ease-in-out infinite;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:40px}
.hero-card-front::before{content:'';position:absolute;inset:12px;border:1px solid rgba(201,168,76,.4);border-radius:2px;pointer-events:none}
.card-names{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:400;letter-spacing:.04em;color:#f5f0e8;text-align:center;line-height:1.6}
.card-names em{color:#e8d08a;font-style:italic}
.card-line{width:48px;height:1px;background:#c9a84c;margin:0 auto}
.card-date{font-size:10px;letter-spacing:.25em;text-transform:uppercase;color:rgba(245,240,232,.45);text-align:center}
@keyframes cardFloat{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-12px) rotate(-2deg)}}
@keyframes cardFloat2{0%,100%{transform:translateY(0) rotate(3deg)}50%{transform:translateY(-8px) rotate(3deg)}}

/* SECTION HELPERS */
.section{padding:100px 48px}
.section-label{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#c9a84c;text-align:center;margin-bottom:12px}
.section-title{font-family:'Cormorant Garamond',serif;font-size:clamp(30px,4vw,50px);font-weight:300;text-align:center;line-height:1.2;color:#1a1a18;margin-bottom:16px}
.section-div{width:48px;height:1px;background:#c9a84c;margin:0 auto 60px;position:relative}
.section-div::before,.section-div::after{content:'';position:absolute;top:-3px;width:6px;height:6px;background:#c9a84c;border-radius:50%}
.section-div::before{left:-10px}.section-div::after{right:-10px}

@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

/* COLLECTIONS */
.collections{background:#ffffff}
.collections-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.coll-card{position:relative;overflow:hidden;cursor:pointer;aspect-ratio:1/1.2;border-radius:2px}
.coll-bg{position:absolute;inset:0;transition:transform .6s ease}
.coll-card:hover .coll-bg{transform:scale(1.07)}
.coll-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.7) 0%,transparent 60%);transition:opacity .4s}
.coll-card:hover .coll-overlay{opacity:.92}
.coll-info{position:absolute;bottom:0;left:0;right:0;padding:24px 20px}
.coll-info h3{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;color:#fff;margin-bottom:6px}
.coll-info p{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:#c9a84c;transition:letter-spacing .3s}
.coll-card:hover .coll-info p{letter-spacing:.34em}
.coll-mock{position:absolute;top:50%;left:50%;transform:translate(-50%,-68%);display:flex;gap:8px;align-items:flex-end}
.coll-rect{border-radius:2px;transition:transform .5s ease}
.coll-card:hover .coll-rect:first-child{transform:rotate(-10deg) translateY(-4px)}
.coll-card:hover .coll-rect:last-child{transform:rotate(6deg) translateY(-8px)}

/* PRODUCTS */
.products{background:#f5f0e8}
.products-header{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:40px}
.products-header .section-title{text-align:left;margin-bottom:0}
.prod-label{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#c9a84c;margin-bottom:8px}
.prod-nav{display:flex;gap:10px}
.prod-arrow{width:40px;height:40px;border:1px solid #1a1a18;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;transition:all .3s;color:#1a1a18}
.prod-arrow:hover{background:#1a1a18;color:#f5f0e8}
.products-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.prod-card{background:#fff;cursor:pointer;transition:transform .35s ease,box-shadow .35s ease;position:relative;overflow:hidden}
.prod-card:hover{transform:translateY(-6px);box-shadow:0 20px 48px rgba(26,26,24,.15)}
.prod-img{aspect-ratio:1;overflow:hidden;position:relative}
.prod-img-bg{position:absolute;inset:0;transition:transform .6s ease}
.prod-card:hover .prod-img-bg{transform:scale(1.06)}
.prod-img-icon{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);opacity:.25;font-size:64px}
.prod-info{padding:16px}
.prod-info h4{font-family:'Cormorant Garamond',serif;font-size:16px;font-weight:400;color:#1a1a18;margin-bottom:4px}
.prod-info .price{font-size:14px;font-weight:300;color:#6b6b60;margin-bottom:12px}
.atc{width:100%;padding:10px;border:1px solid #4a5c40;background:transparent;color:#4a5c40;font-family:'Jost',sans-serif;font-size:10px;font-weight:400;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;position:relative;overflow:hidden;transition:color .3s}
.atc::before{content:'';position:absolute;inset:0;background:#4a5c40;transform:scaleY(0);transform-origin:bottom;transition:transform .3s ease}
.atc:hover{color:#f5f0e8}.atc:hover::before{transform:scaleY(1)}
.atc span{position:relative;z-index:1}

/* GALLERY */
.gallery{background:#1a1a18;padding:100px 48px}
.gallery .section-title{color:#f5f0e8}
.gallery-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.gal-item{overflow:hidden;cursor:pointer;position:relative;aspect-ratio:1}
.gal-item:nth-child(2){grid-row:span 2;aspect-ratio:auto}
.gal-img{position:absolute;inset:0;transition:transform .6s ease}
.gal-item:hover .gal-img{transform:scale(1.08)}
.gal-overlay{position:absolute;inset:0;background:rgba(201,168,76,0);display:flex;align-items:center;justify-content:center;transition:background .4s}
.gal-item:hover .gal-overlay{background:rgba(201,168,76,.1)}
.gal-plus{width:40px;height:40px;border:1px solid #c9a84c;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#c9a84c;font-size:22px;opacity:0;transform:scale(.5);transition:opacity .4s,transform .4s}
.gal-item:hover .gal-plus{opacity:1;transform:scale(1)}
.gal-label{position:absolute;bottom:12px;left:14px;font-family:'Cormorant Garamond',serif;font-size:13px;color:rgba(245,240,232,.35);letter-spacing:.04em}

/* TESTIMONIAL */
.testi{background:#ede7d6;text-align:center;padding:100px 48px}
.quote-mark{font-family:'Cormorant Garamond',serif;font-size:110px;line-height:.5;color:#c9a84c;opacity:.22;margin-bottom:24px;display:block}
.testi-text{font-family:'Cormorant Garamond',serif;font-size:clamp(20px,2.5vw,28px);font-style:italic;font-weight:300;line-height:1.75;max-width:700px;margin:0 auto 32px;color:#1a1a18}
.testi-author{display:flex;flex-direction:column;align-items:center;gap:6px}
.author-av{width:48px;height:48px;border-radius:50%;background:#7a8c6e;display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond',serif;font-size:18px;color:#f5f0e8}
.author-name{font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:#6b6b60}
.author-sub{font-size:11px;color:#c9a84c;letter-spacing:.1em}

/* FOOTER */
.footer{background:#1a1a18;color:#f5f0e8;padding:80px 48px 40px}
.footer-top{display:grid;grid-template-columns:repeat(3,1fr);gap:48px;margin-bottom:60px}
.footer-col h4{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#c9a84c;margin-bottom:20px}
.footer-col p,.footer-col a{font-size:13px;font-weight:300;line-height:2;color:rgba(245,240,232,.55);text-decoration:none;display:block;transition:color .3s}
.footer-col a:hover{color:#c9a84c}
.contact-item{display:flex;align-items:flex-start;gap:10px;font-size:13px;font-weight:300;color:rgba(245,240,232,.55);line-height:1.6;margin-bottom:12px}
.contact-dot{width:6px;height:6px;border-radius:50%;background:#c9a84c;flex-shrink:0;margin-top:6px}
.footer-hr{height:1px;background:rgba(245,240,232,.08);margin-bottom:40px}
.footer-bot{display:grid;grid-template-columns:repeat(4,1fr);gap:32px}
.footer-bot-col h5{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:400;color:#f5f0e8;margin-bottom:14px}
.footer-bot-col p{font-size:12px;font-weight:300;line-height:1.8;color:rgba(245,240,232,.4)}
.footer-bot-col a{display:block;font-size:12px;font-weight:300;line-height:2.2;color:rgba(245,240,232,.4);text-decoration:none;transition:color .3s}
.footer-bot-col a:hover{color:#c9a84c}
.footer-copy{text-align:center;font-size:11px;color:rgba(245,240,232,.2);margin-top:40px;letter-spacing:.08em}

/* REVEAL */
.reveal{opacity:0;transform:translateY(32px);transition:opacity .8s ease,transform .8s ease}
.reveal.visible{opacity:1;transform:translateY(0)}

/* RESPONSIVE */
@media(max-width:1024px){.collections-grid,.products-grid{grid-template-columns:repeat(2,1fr)}.footer-bot{grid-template-columns:repeat(2,1fr)}}
@media(max-width:768px){
  .nav{padding:14px 20px}.nav-links{display:none}
  .hero{grid-template-columns:1fr;padding:100px 20px 60px;gap:48px}
  .hero-ring-wrap{left:50%;width:320px;height:320px}
  .section,.gallery,.testi,.footer{padding:64px 20px}
  .footer-top{grid-template-columns:1fr;gap:32px}
  .footer-bot{grid-template-columns:1fr 1fr}
  .gallery-grid{grid-template-columns:1fr 1fr}
  .gal-item:nth-child(2){grid-row:span 1;aspect-ratio:1}
  .products-header{flex-direction:column;align-items:flex-start;gap:16px}
}
@media(max-width:480px){.collections-grid,.products-grid,.gallery-grid,.footer-bot{grid-template-columns:1fr}}
`;

/* ─── data ─── */
const collections = [
  { id:"cc1", bg:"linear-gradient(160deg,#1a2e3a,#0d1b22)", name:"Designer Cards", r1:"#1e4060", r2:"#2a5580", light:false },
  { id:"cc2", bg:"linear-gradient(160deg,#f0ede8,#d4cec5)", name:"Theme Cards",    r1:"#bbb5aa", r2:"#a09a90", light:true  },
  { id:"cc3", bg:"linear-gradient(160deg,#2c2418,#1a150d)", name:"Royal Scroll",   r1:"#8B6914", r2:"#c9a84c", light:false },
  { id:"cc4", bg:"linear-gradient(160deg,#1a1a18,#0a0a09)", name:"Conceptual",     r1:"#3a3a38", r2:"#555550", light:false },
];
const products = [
  { bg:"linear-gradient(135deg,#c41e3a,#8b0000)", icon:"🌹", name:"Flower Wedding Card", price:"₹790"  },
  { bg:"linear-gradient(135deg,#e8e0d4,#c8bfb0)", icon:"📦", name:"Wedding Box",         price:"₹950"  },
  { bg:"linear-gradient(135deg,#b8b0a0,#888070)", icon:"🕊️", name:"Linen Suite",          price:"₹950"  },
  { bg:"linear-gradient(135deg,#d4a8b0,#b88090)", icon:"🌸", name:"Blush Botanica",       price:"₹1,200" },
];
const galItems = [
  { bg:"linear-gradient(135deg,#2a2a28,#1a1a18)", label:"Invitation" },
  { bg:"linear-gradient(135deg,#1c1c1a,#0f0f0e)", label:"Safe Work" },
  { bg:"linear-gradient(135deg,#222220,#141412)", label:"Conceptual" },
  { bg:"linear-gradient(135deg,#181816,#0d0d0c)", label:"Ceremony" },
  { bg:"radial-gradient(ellipse at center,#2a2820,#151412)", label:"Bloom" },
  { bg:"linear-gradient(135deg,#1e1e1c,#101010)", label:"Luxury" },
];

/* ─── Reveal hook ─── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ════════════════════════════════════════
   COMPONENT
════════════════════════════════════════ */
export default function App() {
  useReveal();

  return (
    <>
      <style>{css}</style>
      <div className="wedding-hero-page">
      {/* ── HERO ── */}
      <section className="hero" id="home">
        <div className="hero-bg" />
        {/* floating petals */}
        {[
          {w:60,h:60,bg:"#c9a84c",t:"15%",l:"8%",d:0},
          {w:40,h:40,bg:"#7a8c6e",t:"65%",l:"12%",d:2},
          {w:80,h:80,bg:"#e8d08a",t:"28%",r:"9%",d:4},
          {w:30,h:30,bg:"#b5c4a8",t:"74%",r:"14%",d:1},
        ].map((p,i) => (
          <div key={i} className="petal" style={{
            width:p.w,height:p.h,background:p.bg,
            top:p.t,left:p.l,right:p.r,
            animationDelay:`${p.d}s`
          }}/>
        ))}

        {/* rings */}
        <div className="hero-ring-wrap">
          {["ring1","ring2","ring3","ring4"].map(r => (
            <div key={r} className={`hero-ring ${r}`}/>
          ))}
        </div>

        {/* left content */}
        <div className="hero-content">
          <div className="hero-tag">Exquisite Craftsmanship</div>
          <h1 className="hero-h1">
            A Fresh<br/>Approach<br/><em>To Wedding</em><br/>Cards
          </h1>
          <p className="hero-p">
            Exquisite craftsmanship meets botanical elegance.
            Discover a collection curated for the most memorable moments of your life.
          </p>
          <div className="hero-cta">
            <Link className="btn-primary" to="/dashboard">
              <span>Explore Collection</span>
            </Link>
            <a className="btn-ghost" href="/#about">
              View Gallery
            </a>
          </div>
        </div>

        {/* right: card stack */}
        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="hero-card-back"/>
            <div className="hero-card-front">
              <div className="card-names">
                <em>Naina &amp; Arjun</em>
              </div>
              <div className="card-line"/>
              <div className="card-names" style={{fontSize:14,opacity:.7}}>
                Solemnly United
              </div>
              <div className="card-date">December 14 · 2025 · Jaipur, India</div>
              <div className="card-date" style={{marginTop:8,opacity:.4}}>
                Together in every beginning
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section className="section collections" id="about">
        <div className="reveal">
          <div className="section-label">Our Collections</div>
          <div className="section-title">Curation of Excellence</div>
          <div className="section-div"/>
        </div>
        <div className="collections-grid reveal">
          {collections.map((c,i) => (
            <div key={c.id} className="coll-card" style={{animationDelay:`${i*0.1}s`}}>
              <div className="coll-bg" style={{background:c.bg}}/>
              {/* mock card visuals */}
              <div className="coll-mock">
                <div className="coll-rect" style={{width:62,height:82,background:c.r1,border:`1px solid ${c.r2}`,opacity:.8}}/>
                <div className="coll-rect" style={{width:48,height:66,background:c.r2,opacity:.6}}/>
              </div>
              <div className="coll-overlay"/>
              <div className="coll-info">
                <h3 style={c.light ? {color:"#1a1a18"} : {}}>{c.name}</h3>
                <p>View Gallery</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="section products">
        <div className="reveal products-header">
          <div>
            <div className="prod-label">Trending Designs</div>
            <div className="section-title" style={{textAlign:"left",marginBottom:0}}>Featured Products</div>
          </div>
          <div className="prod-nav">
            <button className="prod-arrow">←</button>
            <button className="prod-arrow">→</button>
          </div>
        </div>
        <div className="products-grid reveal">
          {products.map((p,i) => (
            <div key={i} className="prod-card">
              <div className="prod-img">
                <div className="prod-img-bg" style={{background:p.bg}}/>
                <div className="prod-img-icon">{p.icon}</div>
              </div>
              <div className="prod-info">
                <h4>{p.name}</h4>
                <div className="price">{p.price}</div>
                <button className="atc"><span>+ Add To Cart</span></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="gallery">
        <div className="reveal" style={{marginBottom:0}}>
          <div className="section-label">Visual Stories</div>
          <div className="section-title">Gallery of Invitations</div>
          <div className="section-div" style={{marginBottom:48}}/>
        </div>
        <div className="gallery-grid reveal">
          {galItems.map((g,i) => (
            <div key={i} className="gal-item">
              <div className="gal-img" style={{background:g.bg}}/>
              <div className="gal-overlay">
                <div className="gal-plus">+</div>
              </div>
              <div className="gal-label">{g.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="testi" id="contact">
        <div className="reveal">
          <span className="quote-mark">"</span>
          <p className="testi-text">
            The quality of the cards and the attention to detail is simply unmatched.
            Eternal Vows helped make our special day feel even more royal and personal.
            Highly recommended for their professional approach.
          </p>
          <div className="testi-author">
            <div className="author-av">V</div>
            <div className="author-name">Vishal Oberoi</div>
            <div className="author-sub">Verified Customer</div>
          </div>
        </div>
      </section>

      </div>
    </>
  );
}
