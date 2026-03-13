import { useState, useEffect } from "react";

const PROFILE_IMG = "data:image/jpeg;base64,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";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
  :root{
    --bg:#0a0612;
    --bg2:#0f0a1a;
    --card:#130d22;
    --card2:#1a1230;
    --border:rgba(124,58,237,0.18);
    --border2:rgba(124,58,237,0.35);
    --purple:#7c3aed;
    --purple2:#a78bfa;
    --purple3:#ede9fe;
    --cyan:#22d3ee;
    --text:#f0ebf8;
    --muted:#9b8ec4;
    --soft:#6b5f8a;
  }
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;overflow-x:hidden;}
  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-track{background:var(--bg);}
  ::-webkit-scrollbar-thumb{background:var(--purple);border-radius:2px;}
  .container{max-width:1160px;margin:0 auto;padding:0 2rem;}

  /* ── NAV ── */
  nav{
    position:fixed;top:0;left:0;right:0;z-index:100;
    padding:1rem 0;
    background:rgba(10,6,18,0.8);
    backdrop-filter:blur(20px);
    border-bottom:1px solid var(--border);
    transition:all .3s;
  }
  .nav-in{display:flex;align-items:center;justify-content:space-between;}
  .logo{
    font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;
    background:linear-gradient(135deg,#a78bfa,#22d3ee);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    letter-spacing:-.02em;
  }
  .nav-links{display:flex;gap:2.5rem;list-style:none;}
  .nav-links a{
    color:var(--muted);font-size:.87rem;text-decoration:none;
    font-weight:500;letter-spacing:.03em;transition:color .2s;
  }
  .nav-links a:hover{color:var(--purple2);}
  .nav-btn{
    padding:.52rem 1.4rem;
    background:transparent;border:1.5px solid var(--purple);
    border-radius:6px;color:var(--purple2);font-size:.87rem;cursor:pointer;
    font-family:'DM Sans',sans-serif;font-weight:500;
    transition:all .22s;
  }
  .nav-btn:hover{background:var(--purple);color:#fff;box-shadow:0 4px 20px rgba(124,58,237,.4);}

  /* ── HERO ── */
  .hero{
    min-height:100vh;display:flex;align-items:center;
    padding-top:80px;position:relative;overflow:hidden;
  }
  /* Animated grid bg */
  .hero-grid-bg{
    position:absolute;inset:0;pointer-events:none;
    background-image:
      linear-gradient(rgba(124,58,237,.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,58,237,.06) 1px, transparent 1px);
    background-size:60px 60px;
    mask-image:radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%);
  }
  .glow-1{
    position:absolute;top:-200px;right:-100px;
    width:600px;height:600px;border-radius:50%;
    background:radial-gradient(circle,rgba(124,58,237,.18) 0%,transparent 70%);
    pointer-events:none;
  }
  .glow-2{
    position:absolute;bottom:-100px;left:-100px;
    width:400px;height:400px;border-radius:50%;
    background:radial-gradient(circle,rgba(34,211,238,.1) 0%,transparent 70%);
    pointer-events:none;
  }
  .hero-inner{
    display:grid;grid-template-columns:1.1fr 1fr;
    gap:3rem;align-items:center;position:relative;z-index:2;
    width:100%;
  }
  .hero-tag{
    display:inline-flex;align-items:center;gap:.5rem;
    background:rgba(124,58,237,.12);
    border:1px solid rgba(124,58,237,.3);
    border-radius:100px;padding:.38rem 1rem;
    font-size:.78rem;font-weight:600;color:var(--purple2);
    letter-spacing:.04em;margin-bottom:1.5rem;
  }
  .tag-dot{width:7px;height:7px;border-radius:50%;background:var(--cyan);animation:blink 2s infinite;}
  @keyframes blink{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.4;transform:scale(.8);}}
.hero h1{
    font-family:'Syne',sans-serif;font-weight:800;
    font-size:clamp(1.8rem,3.5vw,3rem);line-height:1.15;
    letter-spacing:-.03em;margin-bottom:1.5rem;color:#f5f0ff;
  }
  .hero h1 span{
    background:linear-gradient(135deg,#a78bfa,#22d3ee);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .hero-sub{
    font-size:1rem;color:var(--muted);line-height:1.85;
    max-width:460px;margin-bottom:2.5rem;font-weight:300;
  }
  .hero-acts{display:flex;gap:1rem;flex-wrap:wrap;}
  .btn-fill{
    padding:.82rem 2rem;
    background:linear-gradient(135deg,var(--purple),#5b21b6);
    color:#fff;border:none;border-radius:8px;
    font-size:.93rem;font-family:'DM Sans',sans-serif;font-weight:500;
    cursor:pointer;transition:all .22s;
    box-shadow:0 6px 24px rgba(124,58,237,.35);
  }
  .btn-fill:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(124,58,237,.5);}
  .btn-out{
    padding:.82rem 2rem;background:transparent;
    color:var(--purple2);border:1.5px solid var(--border2);
    border-radius:8px;font-size:.93rem;
    font-family:'DM Sans',sans-serif;font-weight:500;
    cursor:pointer;transition:all .22s;
  }
  .btn-out:hover{border-color:var(--purple);background:rgba(124,58,237,.08);}

  /* Hero photo side */
.hero-photo-wrap{
    position:relative;
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    padding:40px;
  }
  .photo-frame{
    width:320px;height:320px;
    border-radius:50%;overflow:hidden;
    position:relative;
    border:4px solid rgba(124,58,237,.5);
    box-shadow:
      0 0 0 10px rgba(124,58,237,.1),
      0 0 0 20px rgba(124,58,237,.05),
      0 40px 80px rgba(124,58,237,.3);
    background:linear-gradient(145deg,#1a1230,#2d1f4e);
  }
  .photo-frame img{
    width:110%;
    height:115%;
    object-fit:cover;
    object-position:center top;
    display:block;
    margin-left:-5%;
    margin-top:-5%;
  }
  .photo-frame::after{
    display:none;
  }
  .photo-frame::before{
    content:'';
    position:absolute;inset:0;border-radius:50%;
    background:linear-gradient(
      to bottom,
      transparent 50%,
      rgba(124,58,237,.15) 100%
    );
    z-index:1;pointer-events:none;
  }
  @keyframes glowpulse{
    0%,100%{box-shadow:0 0 0 8px rgba(124,58,237,.15),0 0 0 16px rgba(124,58,237,.08),0 32px 80px rgba(124,58,237,.35);}
    50%{box-shadow:0 0 0 12px rgba(124,58,237,.25),0 0 0 24px rgba(124,58,237,.12),0 32px 80px rgba(124,58,237,.5);}
  }
.photo-label{
    text-align:center;
    margin-top:1.2rem;
    background:rgba(124,58,237,.15);
    border:1px solid rgba(124,58,237,.3);
    border-radius:100px;
    padding:.5rem 1.4rem;
    font-size:.82rem;
    font-weight:600;
    color:var(--purple2);
    letter-spacing:.03em;
    white-space:nowrap;
  }
  .photo-corner{
    position:absolute;
    background:var(--card2);
    border:1px solid var(--border);
    border-radius:10px;padding:.55rem 1rem;
    font-size:.76rem;font-weight:500;color:var(--muted);
    display:flex;align-items:center;gap:.4rem;
    box-shadow:0 8px 24px rgba(0,0,0,.4);
    animation:floaty 3.5s ease-in-out infinite;white-space:nowrap;
  }
  .pc1{top:20px;left:-55px;animation-delay:0s;}
  .pc2{bottom:90px;right:-50px;animation-delay:1.8s;}
  .pc3{top:120px;left:-65px;animation-delay:1s;}
  .pc4{bottom:200px;right:-55px;animation-delay:2.8s;}
  @keyframes floaty{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}

  /* ── SECTION ── */
  section{padding:100px 0;}
  .s-alt{background:var(--bg2);}
  .s-lbl{
    font-size:.73rem;font-weight:700;letter-spacing:.16em;
    text-transform:uppercase;color:var(--cyan);margin-bottom:.7rem;
  }
  .s-title{
    font-family:'Syne',sans-serif;font-weight:800;
    font-size:clamp(2rem,4vw,2.9rem);color:#f5f0ff;
    line-height:1.1;letter-spacing:-.03em;margin-bottom:1rem;
  }
  .s-sub{color:var(--muted);font-size:1rem;max-width:520px;line-height:1.85;font-weight:300;}
  .s-hd{margin-bottom:3.5rem;}

  /* ── SKILLS ── */
  .sk-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem;}
  .sk-card{
    background:var(--card);border:1px solid var(--border);
    border-radius:16px;padding:1.8rem;
    position:relative;overflow:hidden;transition:all .3s;
  }
  .sk-card::before{
    content:'';position:absolute;top:0;left:0;width:3px;height:100%;
    background:linear-gradient(180deg,var(--purple),var(--cyan));
    transform:scaleY(0);transition:transform .3s;transform-origin:top;
  }
  .sk-card:hover{border-color:var(--border2);transform:translateY(-3px);box-shadow:0 16px 48px rgba(124,58,237,.12);}
  .sk-card:hover::before{transform:scaleY(1);}
  .sk-ico{
    width:44px;height:44px;border-radius:10px;
    background:rgba(124,58,237,.15);
    display:flex;align-items:center;justify-content:center;
    font-size:1.35rem;margin-bottom:1rem;
  }
  .sk-card h3{font-family:'Syne',sans-serif;font-size:.98rem;font-weight:700;color:var(--text);margin-bottom:.85rem;}
  .tags{display:flex;flex-wrap:wrap;gap:.4rem;}
  .tag{
    font-size:.72rem;font-weight:500;
    background:rgba(124,58,237,.1);color:var(--purple2);
    padding:.24rem .7rem;border-radius:100px;
    border:1px solid rgba(124,58,237,.2);
  }

  /* ── EXPERIENCE ── */
  .tl{position:relative;padding-left:2rem;}
  .tl::before{
    content:'';position:absolute;left:7px;top:6px;bottom:6px;width:2px;
    background:linear-gradient(180deg,var(--purple),rgba(124,58,237,.1));
  }
  .tl-item{margin-bottom:2.5rem;position:relative;}
  .tl-dot{
    position:absolute;left:-27px;top:5px;
    width:16px;height:16px;border-radius:50%;
    background:linear-gradient(135deg,var(--purple),var(--cyan));
    border:3px solid var(--bg);
  }
  .exp-card{
    background:var(--card);border:1px solid var(--border);
    border-radius:16px;padding:2rem;transition:all .3s;
  }
  .exp-card:hover{border-color:var(--border2);box-shadow:0 12px 40px rgba(124,58,237,.1);}
  .exp-top{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:.5rem;margin-bottom:.3rem;}
  .exp-role{font-family:'Syne',sans-serif;font-size:1.1rem;font-weight:700;color:var(--text);}
  .exp-date{
    font-size:.76rem;font-weight:600;
    background:rgba(34,211,238,.1);color:var(--cyan);
    padding:.28rem .85rem;border-radius:100px;
    border:1px solid rgba(34,211,238,.2);white-space:nowrap;
  }
  .exp-co{font-size:.87rem;color:var(--muted);margin-bottom:1.5rem;}
  .ph{
    font-size:.84rem;font-weight:600;color:var(--purple2);
    margin-bottom:.6rem;display:flex;align-items:center;gap:.4rem;
  }
  .ph::before{content:'▸';font-size:.8rem;color:var(--cyan);}
  ul.bl{list-style:none;display:flex;flex-direction:column;gap:.45rem;margin-bottom:1.2rem;}
  ul.bl li{font-size:.86rem;color:var(--muted);line-height:1.7;padding-left:1.1rem;position:relative;font-weight:300;}
  ul.bl li::before{content:'–';position:absolute;left:0;color:var(--purple);}

  /* ── PROJECTS ── */
  .pj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;}
  .pj-card{
    background:var(--card);border:1px solid var(--border);
    border-radius:16px;overflow:hidden;
    transition:all .3s;cursor:pointer;
  }
  .pj-card:hover{transform:translateY(-6px);border-color:var(--border2);box-shadow:0 20px 60px rgba(124,58,237,.2);}
  .pj-thumb{
    height:140px;
    background:linear-gradient(135deg,#1a1230,#0f0a1a);
    display:flex;align-items:center;justify-content:center;
    font-size:2.8rem;position:relative;overflow:hidden;
  }
  .pj-thumb::after{
    content:'';position:absolute;inset:0;
    background:linear-gradient(135deg,rgba(124,58,237,.12),rgba(34,211,238,.08));
  }
  .pj-body{padding:1.4rem 1.5rem;}
  .pj-type{font-size:.71rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--cyan);margin-bottom:.4rem;}
  .pj-name{font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;color:var(--text);margin-bottom:.6rem;}
  .pj-desc{font-size:.84rem;color:var(--muted);line-height:1.7;margin-bottom:1rem;font-weight:300;}
  .pj-link{font-size:.8rem;font-weight:600;color:var(--purple2);text-decoration:none;transition:color .2s;display:inline-flex;align-items:center;gap:.25rem;}
  .pj-link:hover{color:var(--cyan);}

  /* ── ABOUT ── */
  .ab-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:5rem;align-items:center;}
  .ab-vis{
    background:var(--card);border:1px solid var(--border);
    border-radius:24px;padding:2.5rem 2rem;
    text-align:center;position:relative;overflow:hidden;
  }
  .ab-vis::before{
    content:'';position:absolute;top:0;left:0;right:0;height:3px;
    background:linear-gradient(90deg,var(--purple),var(--cyan));
  }
  .ab-photo{
    width:100px;height:100px;border-radius:50%;overflow:hidden;
    border:2px solid var(--border2);
    margin:0 auto 1.2rem;box-shadow:0 0 0 4px rgba(124,58,237,.15);
  }
  .ab-photo img{width:100%;height:100%;object-fit:cover;object-position:center top;}
  .ab-name{font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:800;color:var(--text);margin-bottom:.25rem;}
  .ab-role{font-size:.83rem;color:var(--muted);margin-bottom:1.4rem;}
  .ab-pills{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin-bottom:1.5rem;}
  .pill{font-size:.72rem;font-weight:600;background:rgba(124,58,237,.12);color:var(--purple2);padding:.28rem .8rem;border-radius:100px;border:1px solid rgba(124,58,237,.2);}
  .ab-stats{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;}
  .ab-stat{background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:.9rem;text-align:center;}
  .ab-num{font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:var(--purple2);}
  .ab-lbl{font-size:.71rem;color:var(--soft);margin-top:.15rem;}
  .ab-text{font-size:1rem;color:var(--muted);line-height:1.9;margin-bottom:1.5rem;font-weight:300;}

  /* ── CONTACT ── */
  .ct-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:4rem;align-items:start;}
  .ct-items{display:flex;flex-direction:column;gap:1rem;}
  .ct-item{
    display:flex;align-items:center;gap:1rem;
    background:var(--card);border:1px solid var(--border);
    border-radius:12px;padding:1.1rem 1.4rem;transition:all .22s;
  }
  .ct-item:hover{border-color:var(--border2);box-shadow:0 6px 24px rgba(124,58,237,.1);}
  .ct-ico{width:40px;height:40px;border-radius:10px;background:rgba(124,58,237,.15);display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0;}
  .ct-lbl{font-size:.74rem;color:var(--soft);margin-bottom:.15rem;}
  .ct-val{font-size:.88rem;color:var(--text);font-weight:500;}
  .form{display:flex;flex-direction:column;gap:1rem;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
  .fg{display:flex;flex-direction:column;gap:.4rem;}
  .fg label{font-size:.78rem;font-weight:600;color:var(--muted);}
  .fg input,.fg textarea{
    background:var(--card);border:1.5px solid var(--border);
    border-radius:8px;padding:.75rem 1rem;
    color:var(--text);font-family:'DM Sans',sans-serif;font-size:.9rem;
    outline:none;transition:border-color .2s;
  }
  .fg input:focus,.fg textarea:focus{border-color:var(--purple);box-shadow:0 0 0 3px rgba(124,58,237,.1);}
  .fg input::placeholder,.fg textarea::placeholder{color:var(--soft);}
  .fg textarea{resize:vertical;min-height:110px;}

  /* ── FOOTER ── */
  footer{border-top:1px solid var(--border);padding:2rem 0;text-align:center;color:var(--soft);font-size:.82rem;}
  .ft-links{display:flex;justify-content:center;gap:2rem;list-style:none;margin-bottom:.9rem;}
  .ft-links a{color:var(--muted);text-decoration:none;font-size:.83rem;transition:color .2s;}
  .ft-links a:hover{color:var(--purple2);}

  @media(max-width:768px){
    .hero-inner,.ab-grid,.ct-grid{grid-template-columns:1fr;}
    .hero-photo-wrap{display:none;}
    .sk-grid,.pj-grid{grid-template-columns:1fr;}
    .nav-links{display:none;}
    .form-row{grid-template-columns:1fr;}
  }
`;

const skills = [
  { icon:"🤖", title:"Generative AI & LLMs", tags:["RAG Pipelines","Prompt Engineering","LoRA Fine-tuning","OpenAI","LLaMA","Mistral","Gemma","DeepSeek","LangChain","LangGraph","Embeddings"] },
  { icon:"⚙️", title:"Backend & APIs", tags:["Python","FastAPI","REST APIs","JWT Auth","PostgreSQL"] },
  { icon:"🧠", title:"Machine Learning & Doc AI", tags:["PDF Classification","Text Extraction","Feature Engineering","Model Inference"] },
  { icon:"☁️", title:"Cloud & MLOps", tags:["Docker","CI/CD","AWS Lambda","S3","ECR","GPU A100/H100","CUDA","vLLM"] },
];

const projects = [
  { 
    emoji:"🔍", 
    type:"AI / LLM", 
    name:"RAG Pipelines", 
    desc:"End-to-end unstructured data extraction and Retrieval-Augmented Generation workflows for intelligent database querying.", 
    link:"https://github.com/Kalyan-sundar1/" 
  },
  { 
    emoji:"📊", 
    type:"Data Visualization", 
    name:"AI-Powered Visualization", 
    desc:"FastAPI-based LIDA pipeline generating charts from PostgreSQL using OpenAI Vision and GPT-4o-mini.", 
    link:"https://github.com/Kalyan-sundar1/" 
  },
  { 
    emoji:"☁️", 
    type:"GenAI / Cloud", 
    name:"AWS Bedrock RAG Chatbot", 
    desc:"Cloud-based chatbot built using AWS Bedrock with RAG integration for intelligent document querying and context-aware responses.", 
    link:"https://github.com/Kalyan-sundar1/" 
  },
  { 
    emoji:"📄", 
    type:"Machine Learning", 
    name:"PDF Document Classifier", 
    desc:"ML-based system to classify invoices, receipts, and reports from uploaded PDFs with real-time predictions.", 
    link:"https://github.com/Kalyan-sundar1/" 
  },
  { 
    emoji:"⚙️", 
    type:"LLM Fine-Tuning", 
    name:"Open-Source LLM Fine-Tuning & Deployment", 
    desc:"Fine-tuned the Mistral model using LoRA and PEFT techniques and deployed it on a custom GPU server for efficient inference and domain-specific responses.", 
    link:"https://github.com/Kalyan-sundar1/" 
  }
];

const navLinks = ["home","skills","experience","projects","about","contact"];

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  return (
    <>
      <style>{css}</style>

      <nav style={{ boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,.5)" : "none" }}>
        <div className="container">
          <div className="nav-in">
            <div className="logo">KS</div>
            <ul className="nav-links">
              {navLinks.map(s => (
                <li key={s}><a href={`#${s}`} onClick={e=>{e.preventDefault();go(s);}}>{s[0].toUpperCase()+s.slice(1)}</a></li>
              ))}
            </ul>
            <button className="nav-btn" onClick={() => go("contact")}>Contact Me</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-grid-bg" />
        <div className="glow-1" />
        <div className="glow-2" />
        <div className="container">
          <div className="hero-inner">
            <div>
              <div className="hero-tag"><span className="tag-dot"/>Available for opportunities</div>
                <h1>
                  Hello! I'm <span>Kalyan Sundar</span><br />
                  AI / ML Engineer.
                </h1>
              <p className="hero-sub">
                Junior Software Engineer with 2+ years building production-grade RAG pipelines, LLMs, and scalable backend APIs — from data ingestion to GPU-powered deployment.
              </p>
              <div className="hero-acts">
                <button className="btn-fill" onClick={() => go("projects")}>View Projects</button>
                <button className="btn-out" onClick={() => go("contact")}>Get In Touch</button>
              </div>
            </div>

            <div className="hero-photo-wrap">
              <div className="pc1 photo-corner"><span>🔥</span>RAG Expert</div>
              <div className="pc3 photo-corner"><span>🤖</span>GenAI</div>
              <div className="photo-frame">
                <img src={PROFILE_IMG} alt="KalyaN Sundar" />
                {/* <div className="photo-label">Junior Software Engineer @ Xtract.io</div> */}
              </div>
              <div className="photo-label">Junior Software Engineer @ Xtract.io</div>
              <div className="pc2 photo-corner"><span>⚡</span>FastAPI + LLMs</div>
              <div className="pc4 photo-corner"><span>🧠</span>Agentic AI</div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="s-alt">
        <div className="container">
          <div className="s-hd">
            <div className="s-lbl">My Expertise</div>
            <h2 className="s-title">Skills & Technologies</h2>
            <p className="s-sub">From fine-tuning LLMs to deploying GPU-accelerated inference and cloud-native backends.</p>
          </div>
          <div className="sk-grid">
            {skills.map(s => (
              <div key={s.title} className="sk-card">
                <div className="sk-ico">{s.icon}</div>
                <h3>{s.title}</h3>
                <div className="tags">{s.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="container">
          <div className="s-hd">
            <div className="s-lbl">Work History</div>
            <h2 className="s-title">Experience</h2>
          </div>
          <div className="tl">
            <div className="tl-item">
              <div className="tl-dot"/>
              <div className="exp-card">
                <div className="exp-top">
                  <div className="exp-role">Junior Software Engineer</div>
                  <div className="exp-date">Jul 2024 – Present</div>
                </div>
                <div className="exp-co">Xtract.io Technology Solutions Pvt. Ltd. · Chennai</div>
                <div className="ph">RAG Pipelines & Generative AI</div>
                <ul className="bl">
                  <li>Designed end-to-end unstructured data extraction pipelines and RAG workflows for intelligent querying.</li>
                  <li>Built GenAI solutions using OpenAI, LLaMA, Mistral, Gemma, DeepSeek; fine-tuned via LoRA & instruction tuning.</li>
                  <li>Implemented GPU-accelerated inference on A100/H100 using CUDA, vLLM, and batching.</li>
                  <li>Containerized and deployed AI services via Docker and AWS (Lambda, S3, ECR).</li>
                  <li>Built CI/CD pipelines and collaborated via Azure DevOps for production releases.</li>
                </ul>
                <div className="ph">AI-Powered Visualization & Image Analytics</div>
                <ul className="bl">
                  <li>Developed FastAPI-based LIDA pipeline to generate charts from PostgreSQL using OpenAI Vision & GPT-4o-mini.</li>
                  <li>Integrated AWS Bedrock LLM services for intelligent insight generation from structured and unstructured data.</li>
                </ul>
                <div className="ph">PDF Document Classification (ML)</div>
                <ul className="bl">
                  <li>Built ML-based system to classify invoices, receipts, and reports from uploaded PDFs in real-time.</li>
                </ul>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"/>
              <div className="exp-card">
                <div className="exp-top">
                  <div className="exp-role">Software Trainee</div>
                  <div className="exp-date">Nov 2023 – Jun 2024</div>
                </div>
                <div className="exp-co">Mobius Knowledge Services · Chennai</div>
                <ul className="bl">
                  <li>Developed web scrapers and automation bots to extract structured and unstructured data at scale.</li>
                  <li>Implemented serverless workflows using AWS Lambda for scalable execution.</li>
                  <li>Built Dockerized bots stored in AWS ECR and triggered via ActiveMQ.</li>
                  <li>Integrated bots with backend APIs for real-time processing and enterprise automation.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="s-alt">
        <div className="container">
          <div className="s-hd">
            <div className="s-lbl">Portfolio</div>
            <h2 className="s-title">Featured Projects</h2>
            <p className="s-sub">Production-grade AI systems built with focus on performance, scalability, and reliability.</p>
          </div>
          <div className="pj-grid">
            {projects.map(p => (
              <div key={p.name} className="pj-card">
                <div className="pj-thumb">{p.emoji}</div>
                <div className="pj-body">
                  <div className="pj-type">{p.type}</div>
                  <div className="pj-name">{p.name}</div>
                  <div className="pj-desc">{p.desc}</div>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="pj-link">View on GitHub →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="container">
          <div className="ab-grid">
            <div className="ab-vis">
              <div className="ab-photo"><img src={PROFILE_IMG} alt="Kalyan Sundar"/></div>
              <div className="ab-name">Kalyan Sundar R</div>
              <div className="ab-role">Junior Software Engineer · Chennai, India</div>
              <div className="ab-pills">
                <span className="pill">🤖 AI / ML</span>
                <span className="pill">⚙️ Backend</span>
                <span className="pill">☁️ Cloud</span>
                <span className="pill">📊 Data</span>
              </div>
              <div className="ab-stats">
                <div className="ab-stat"><div className="ab-num">2+</div><div className="ab-lbl">Years Exp</div></div>
                <div className="ab-stat"><div className="ab-num">4+</div><div className="ab-lbl">Projects</div></div>
                <div className="ab-stat"><div className="ab-num">A100</div><div className="ab-lbl">GPU Infra</div></div>
                <div className="ab-stat"><div className="ab-num">8.21</div><div className="ab-lbl">B.E (CSE) CGPA</div></div>
              </div>
            </div>
            <div>
              <div className="s-lbl">About Me</div>
              <h2 className="s-title">Building the future<br />with AI</h2>
              <p className="ab-text">Junior Software Engineer with 2+ years of experience building and deploying production-grade backend and Generative AI solutions. Strong expertise in RAG, LLMs, FastAPI, and scalable API services.</p>
              <p className="ab-text">Experienced in GPU-based inference, cloud deployments, and automation pipelines — designing end-to-end AI systems from data ingestion to production with a relentless focus on performance and reliability.</p>
              <button className="btn-fill" onClick={() => go("contact")}>Let's Connect →</button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="s-alt">
        <div className="container">
          <div className="s-hd">
            <div className="s-lbl">Get In Touch</div>
            <h2 className="s-title">Let's Work Together</h2>
            <p className="s-sub">Have an AI project or backend challenge? I'd love to hear about it.</p>
          </div>
          <div className="ct-grid">
            <div className="ct-items">
            {[
              {ico:"📧",lbl:"Email",val:"kalyanasundaramr09@gmail.com", href:"mailto:kalyanasundaramr09@gmail.com"},
              {ico:"📱",lbl:"Phone",val:"+91 9025967417", href:"tel:+919025967417"},
              {ico:"💼",lbl:"LinkedIn",val:"linkedin.com/in/kalyana-sundaram-r", href:"https://www.linkedin.com/in/kalyana-sundaram-r/"},
              {ico:"🐙",lbl:"GitHub",val:"github.com/Kalyan-sundar1", href:"https://github.com/Kalyan-sundar1/"},
              {ico:"📍",lbl:"Location",val:"Vadapalani, Chennai, India", href:"https://maps.google.com/?q=Vadapalani,Chennai,India"},
            ].map(c => (
              <a key={c.lbl} className="ct-item" href={c.href} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
                <div className="ct-ico">{c.ico}</div>
                <div><div className="ct-lbl">{c.lbl}</div><div className="ct-val">{c.val}</div></div>
              </a>
            ))}
            </div>
            <form className="form" action="https://formspree.io/f/mnjgznvz" method="POST">
              <div className="form-row">
                <div className="fg"><label>Name</label><input type="text" placeholder="Your name" name="name"  /></div>
                <div className="fg"><label>Email</label><input type="email" placeholder="your@email.com" name="email" /></div>
              </div>
              <div className="fg"><label>Subject</label><input type="text" placeholder="Project inquiry..." name="subject" /></div>
              <div className="fg"><label>Message</label><textarea placeholder="Tell me about your project..." name="message"/></div>
              <button type="submit" className="btn-fill">Send Message →</button>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <ul className="ft-links">
            {navLinks.map(s => (
              <li key={s}><a href={`#${s}`} onClick={e=>{e.preventDefault();go(s);}}>{s[0].toUpperCase()+s.slice(1)}</a></li>
            ))}
          </ul>
          <p>© 2025 Kalyan Sundar R · Built with React</p>
        </div>
      </footer>
    </>
  );
}
