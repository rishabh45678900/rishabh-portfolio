"use client";

import { useEffect, useState } from "react";

const projects = [
  { no:"01", title:"AI Career OS", kind:"AI PRODUCT", desc:"A ChatGPT-style career workspace for guidance, planning and AI-assisted career decisions.", tags:["AI","LLM","Product"], image:"/projects/ai-career-os.svg", href:"https://github.com/rishabh45678900/ai-career-os" },
  { no:"02", title:"Student Task Manager", kind:"FULL STACK", desc:"A productivity application built around authentication, CRUD workflows and clean task organization.", tags:["React","Node.js","MongoDB"], image:"/projects/task-manager.svg", href:"#" },
  { no:"03", title:"E-Learning Platform", kind:"WEB APP", desc:"A learning dashboard concept focused on course discovery, progress tracking and a simple user flow.", tags:["React","Node.js","MongoDB"], image:"/projects/elearning.svg", href:"#" },
];

const skills = [
  ["01","Java & OOP","Strong foundation for backend engineering"],
  ["02","Backend","Node.js · REST APIs · server-side logic"],
  ["03","Frontend","React · HTML · CSS · responsive UI"],
  ["04","Databases","SQL · MongoDB · data modelling"],
  ["05","AI Engineering","LLM concepts · AI products · RAG direction"],
  ["06","CS Core","DSA · DBMS · OS · Computer Networks"],
];

export default function Home() {
  const [menu,setMenu] = useState(false);
  const [active,setActive] = useState(0);
  const [scrolled,setScrolled] = useState(false);
  const [tilt,setTilt] = useState({x:0,y:0});

  useEffect(() => {
    const onScroll=()=>setScrolled(window.scrollY>20);
    const onMove=(e:MouseEvent)=>{
      if(window.innerWidth<900)return;
      setTilt({x:(e.clientX/window.innerWidth-.5)*8,y:(e.clientY/window.innerHeight-.5)*-8});
    };
    window.addEventListener("scroll",onScroll);
    window.addEventListener("mousemove",onMove);
    return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("mousemove",onMove)};
  },[]);

  const close=()=>setMenu(false);

  return (
    <main>
      <div className="grain" />
      <header className={`nav shell ${scrolled?"navScrolled":""}`}>
        <a href="#home" className="brand" onClick={close}><span>RV</span><b>RISHABH VERMA</b></a>
        <nav className={menu?"navLinks open":"navLinks"}>
          <a href="#about" onClick={close}>About</a>
          <a href="#work" onClick={close}>Work</a>
          <a href="#skills" onClick={close}>Skills</a>
          <a href="#experience" onClick={close}>Experience</a>
        </nav>
        <a className="resumeBtn desktopOnly" href="/resume.pdf" target="_blank">Resume <span>↗</span></a>
        <button className="menuBtn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu"><i/><i/></button>
      </header>

      <section id="home" className="hero shell">
        <div className="heroCopy">
          <div className="kicker"><span/> SOFTWARE DEVELOPER · BACKEND · AI</div>
          <h1>Building <i>useful</i><br/>software with<br/><strong>depth.</strong></h1>
          <p>I’m a Computer Science student focused on backend engineering, full-stack products and practical AI. I like turning ideas into clean, usable software.</p>
          <div className="buttons">
            <a className="primaryBtn" href="#work">View selected work <b>↘</b></a>
            <a className="secondaryBtn" href="https://www.linkedin.com/in/rishabh-verma-3b5674397" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
          <div className="ticker"><span>JAVA</span><em/> <span>BACKEND</span><em/> <span>REACT</span><em/> <span>AI</span></div>
        </div>

        <div className="heroVisual" style={{transform:`rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`}}>
          <div className="halo haloA"/><div className="halo haloB"/>
          <div className="codeCard"><span>BUILD</span><b>01</b><small>AI / BACKEND</small></div>
          <div className="cube3d">
            <div className="cubeFace f1"><strong>RV</strong><small>BUILD / SHIP</small></div>
            <div className="cubeFace f2">AI</div><div className="cubeFace f3">01</div>
            <div className="cubeFace f4">CODE</div><div className="cubeFace f5">CREATE</div><div className="cubeFace f6">26</div>
          </div>
          <div className="orbit orbitA"/><div className="orbit orbitB"/>
          <div className="status"><span/> AVAILABLE TO BUILD</div>
        </div>
      </section>

      <section id="about" className="section shell">
        <div className="sectionLabel">01 / ABOUT</div>
        <div className="twoCol">
          <h2>Not just code.<br/><span>Useful software.</span></h2>
          <div className="copy"><p>I enjoy the space between engineering and product thinking — understanding a problem, designing the experience and building the system behind it.</p><p>My long-term direction is backend-heavy software engineering with AI integrated where it creates real value.</p></div>
        </div>
      </section>

      <section id="work" className="section shell work">
        <div className="sectionLabel">02 / SELECTED WORK</div>
        <div className="headingRow"><h2>Things I’ve <span>built.</span></h2><p>03 projects · product-minded development</p></div>
        <div className="projectGrid">
          {projects.map((p,i)=>(
            <article key={p.title} className={`project ${active===i?"isActive":""}`} onMouseEnter={()=>setActive(i)}>
              <div className="projectVisual"><img src={p.image} alt={`${p.title} preview`}/><span>VIEW PROJECT</span></div>
              <div className="projectBody">
                <div className="projectMeta"><small>{p.no}</small><small>{p.kind}</small></div>
                <h3>{p.title}</h3><p>{p.desc}</p>
                <div className="tags">{p.tags.map(t=><b key={t}>{t}</b>)}</div>
                {p.href.startsWith("http")?<a className="projectLink" href={p.href} target="_blank" rel="noreferrer">Open project <span>↗</span></a>:<span className="projectLink muted">Link coming soon</span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section shell">
        <div className="sectionLabel">03 / CAPABILITIES</div>
        <div className="twoCol skillsLayout">
          <h2>My current<br/><span>toolkit.</span></h2>
          <div className="skillGrid">{skills.map(s=><div className="skill" key={s[0]}><small>{s[0]}</small><div><b>{s[1]}</b><p>{s[2]}</p></div></div>)}</div>
        </div>
      </section>

      <section id="experience" className="section shell">
        <div className="sectionLabel">04 / EXPERIENCE</div>
        <div className="timeline">
          <div className="timelineItem"><div><small>2026</small><h3>Full Stack Developer Intern</h3><b>Enginou</b></div><p>Worked on web application development with a focus on practical product features, APIs and responsive interfaces.</p></div>
          <div className="timelineItem"><div><small>2026</small><h3>GeeksforGeeks Campus Lead</h3><b>Campus Community</b></div><p>Supported coding activities, student engagement and technical events within the campus community.</p></div>
          <div className="timelineItem"><div><small>2026</small><h3>Campus Ambassador</h3><b>Cognizance · IIT Roorkee</b></div><p>Contributed to outreach and student participation initiatives around a national technical festival.</p></div>
        </div>
      </section>

      <section className="contact shell">
        <div className="contactShape"><div/></div>
        <div><div className="sectionLabel">05 / LET’S CONNECT</div><h2>Have an idea?<br/><span>Let’s build it.</span></h2><div className="buttons"><a className="primaryBtn" href="mailto:rishabhverma1932007@gmail.com">Email me ↗</a><a className="secondaryBtn" href="https://github.com/rishabh45678900" target="_blank" rel="noreferrer">GitHub ↗</a><a className="secondaryBtn" href="/resume.pdf" target="_blank">Resume ↗</a></div></div>
      </section>

      <footer className="footer shell"><span>RISHABH VERMA © 2026</span><div><a href="https://github.com/rishabh45678900" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/rishabh-verma-3b5674397" target="_blank" rel="noreferrer">LinkedIn</a><a href="/resume.pdf" target="_blank">Resume</a></div></footer>
    </main>
  );
}
