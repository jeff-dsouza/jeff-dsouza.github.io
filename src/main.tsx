import React, {useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion} from 'motion/react'
import {ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Phone, Menu, X, MapPin, Sun, Moon, ChartNoAxesCombined, Code2, Database, GraduationCap, Award, Check, ExternalLink, BriefcaseBusiness} from 'lucide-react'
import './style.css'

const email='jeffd1605@gmail.com'
const emailSubject='Portfolio enquiry'
const mailtoHref=`mailto:${email}?subject=${encodeURIComponent(emailSubject)}`
const gmailHref=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(emailSubject)}`
const outlookHref=`https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}&subject=${encodeURIComponent(emailSubject)}`
const phone='+91 7559487287'
const phoneHref='tel:+917559487287'
const linkedin='https://in.linkedin.com/in/jeff-dsouza-123503261'
const github='https://github.com/jeff-dsouza'
const resumeHref='./Jeff_Dsouza_Resume.pdf'
const embeddedSite=window.self!==window.top
// Embedded previews can block the HTML download attribute; open the PDF
// outside the preview instead, where the browser's Save/Download works.
function ResumeLink({className,children}:{className:string,children:React.ReactNode}){
 return <a className={className} href={resumeHref} target="_blank" rel="noopener noreferrer" download={embeddedSite?undefined:'Jeff_Dsouza_Resume.pdf'} title={embeddedSite?'Open resume PDF in a new tab to save it':'Download resume PDF'}>{children}</a>
}
const nav=[['Work','#work'],['Projects','#projects'],['Certifications','#certifications'],['About','#about']]
const skills=['SQL','Python','Power BI','Excel','DAX','Power Query','Pandas','Data Modeling','Postman','Jira','KPI Analysis']
const certificates=[
 {name:'Business Analytics Capstone',issuer:'Wharton Online · University of Pennsylvania',platform:'Coursera',category:'Analytics',mark:'W',color:'#182d55'},
 {name:'IBM Data Analytics Capstone',issuer:'IBM',platform:'Coursera',category:'Analytics',mark:'IBM',color:'#204dba'},
 {name:'Power BI for Beginners',issuer:'Simplilearn',platform:'Simplilearn',category:'Business intelligence',mark:'BI',color:'#a67a17',date:'Jan 2025'},
 {name:'SQL for Data Science',issuer:'University of California, Davis',platform:'Coursera',category:'Programming',mark:'SQL',color:'#2c4961'},
 {name:'The Complete Python Bootcamp From Zero to Hero in Python',issuer:'Jose Portilla · Pierian Training',platform:'Udemy',category:'Programming',mark:'Py',color:'#5e46a5'},
]
const projects=[
 {name:'Global University Analysis',type:'Business intelligence',metric:'30+ countries',desc:'Explored university performance, rankings and student demographics through an interactive Power BI dashboard.',tools:['Power BI','DAX','Power Query'],kind:'university',detail:'Country-wise university counts, international and female student demographics, three ranking indexes and enrollment trends. Built an interactive dashboard to make cross-country comparisons easier.'},
 {name:'Heart Disease Prediction',type:'Machine learning',metric:'85–88% accuracy',desc:'Built a machine learning model to predict heart disease using clinical data and evaluated its predictive performance.',tools:['Python','Pandas','scikit-learn'],kind:'heart',demoUrl:'https://jeff-dsouza-heart-disease-predictor-heart-predictor-r2hpvt.streamlit.app/',detail:'Prepared clinical features, handled missing values, standardized numerical data and compared classification approaches. Evaluated model performance against held-out data. This is an academic project, not a clinical diagnostic tool.'},
 {name:'Loan Eligibility Prediction',type:'Applied machine learning',metric:'87% accuracy',desc:'Developed a predictive model and interactive Streamlit application for loan eligibility assessment.',tools:['Python','Streamlit','XGBoost'],kind:'loan',demoUrl:'https://loan-eligibility-prediction-app-mjjpxfappcmbe6wac4sdpla.streamlit.app/',detail:'Cleaned and encoded loan application data, compared classification approaches and built an interactive interface for model inference. The model was developed for learning and is not intended for real lending decisions.'},
 {name:'CRM & Business Analytics',type:'Professional work',metric:'KPI reporting',desc:'Supported reporting and data quality for real estate operations with dashboards, SQL queries and automated reports.',tools:['SQL','Excel','Power BI'],kind:'crm',detail:'Analyzed operational and lead generation data, created performance and KPI dashboards, validated CRM datasets and investigated data inconsistencies. Confidential business data is not displayed.'},
]
type Project=typeof projects[number]
const ease=[0.22,1,0.36,1] as const
function Reveal({children,className='',delay=0}:{children:React.ReactNode,className?:string,delay?:number}){
 const reduced=useReducedMotion()
 return <motion.div className={className} initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.13}} transition={{duration:0.75,delay,ease}}>{children}</motion.div>
}
function Cursor(){
 const [visible,setVisible]=useState(false), [active,setActive]=useState(false)
 const x=useMotionValue(-30),y=useMotionValue(-30)
 const sx=useSpring(x,{stiffness:250,damping:30,mass:0.3}),sy=useSpring(y,{stiffness:250,damping:30,mass:0.3})
 useEffect(()=>{
  if(!window.matchMedia('(pointer:fine)').matches)return
  const move=(e:PointerEvent)=>{x.set(e.clientX);y.set(e.clientY);setVisible(true);setActive(Boolean((e.target as HTMLElement)?.closest('[data-cursor]')))}
  const leave=()=>setVisible(false)
  window.addEventListener('pointermove',move);document.addEventListener('pointerleave',leave)
  return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave)}
 },[x,y])
 return <motion.div aria-hidden="true" className="cursor" style={{x:sx,y:sy}} animate={{opacity:visible?1:0,width:active?68:10,height:active?68:10,marginLeft:active?-34:-5,marginTop:active?-34:-5}}>{active?'View':''}</motion.div>
}
function Portrait({className=''}:{className?:string}){
 const ref=useRef<HTMLDivElement>(null), reduced=useReducedMotion()
 function move(e:React.PointerEvent<HTMLDivElement>){
  if(reduced||e.pointerType==='touch')return
  const r=e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--rx',((e.clientY-r.top-r.height/2)/r.height*-12)+'deg')
  e.currentTarget.style.setProperty('--ry',((e.clientX-r.left-r.width/2)/r.width*12)+'deg')
 }
 return <div ref={ref} className={'portrait-scene '+className} onPointerMove={move} onPointerLeave={e=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')}}>
  <div className="portrait-halo"/><div className="portrait-depth"/><img className="portrait" src="./portrait-hd.webp" alt="Jeff Dsouza in a navy suit"/>
 </div>
}
function Brand(){return <a className="brand" href="#top" aria-label="Jeff Dsouza home">JD<span>.</span></a>}
type Theme = 'dark' | 'light'
function ThemeSwitch(){
 const [theme,setTheme]=useState<Theme>(()=>document.documentElement.dataset.theme==='light'?'light':'dark')
 function toggle(){
  const next=theme==='dark'?'light':'dark'
  document.documentElement.dataset.theme=next
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',next==='light'?'#f7f7f5':'#0f0f0f')
  try{localStorage.setItem('jeff-portfolio-theme',next)}catch{}
  setTheme(next)
 }
 return <button type="button" className="theme-switch" role="switch" aria-checked={theme==='light'} aria-label="Light theme" title={theme==='dark'?'Switch to light theme':'Switch to dark theme'} onClick={toggle}><span className={theme==='light'?'theme-option selected':'theme-option'}><Sun size={17} aria-hidden="true"/></span><span className={theme==='dark'?'theme-option selected':'theme-option'}><Moon size={17} aria-hidden="true"/></span></button>
}
function Header(){
 const [open,setOpen]=useState(false)
 useEffect(()=>{if(!open)return;const f=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[open])
 return <header className="site-header"><div className="header-inner"><ThemeSwitch/><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([n,h])=><a key={h} href={h}>{n}</a>)}</nav><a href="#contact" className="button button-coral nav-contact">Contact me</a><button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button></div>
 <AnimatePresence>{open&&<motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{opacity:0,y:-15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}}>{nav.map(([n,h])=><a key={h} href={h} onClick={()=>setOpen(false)}>{n}<ArrowUpRight/></a>)}<a href="#contact" onClick={()=>setOpen(false)}>Contact me<ArrowUpRight/></a></motion.nav>}</AnimatePresence></header>
}
function Hero(){
 const reduced=useReducedMotion()
 return <section className="hero" id="top">
  <div className="hero-kicker shell"><span className="eyebrow">DATA ANALYST · AI & DATA SCIENCE</span><span className="location"><MapPin size={14}/> MUMBAI, INDIA</span></div>
  <div className="hero-stage">
   <h1 className="sr-only">Jeff Dsouza</h1>
   <div className="hero-name name-first" aria-hidden="true"><motion.span initial={reduced?false:{y:110,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:1,ease}}>JEFF</motion.span></div>
   <motion.div className="hero-portrait" initial={reduced?false:{scale:1.06,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1.2,delay:0.25,ease}}><Portrait/></motion.div>
   <div className="hero-name name-last" aria-hidden="true"><motion.span initial={reduced?false:{y:120,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:1,delay:0.12,ease}}>DSOUZA<span className="name-period">.</span></motion.span></div>
   <div className="hero-side-note"><span className="tiny-line"/> BUILT ON CURIOSITY.</div>
  </div>
  <motion.div className="hero-bottom shell" initial={reduced?false:{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.55,duration:.65}}>
  <div className="hero-statement"><span className="eyebrow">FROM DATA TO DECISIONS</span><p>I turn complex data into clear insights<br className="desktop-break"/> and smarter business decisions.</p></div>
  <div className="hero-actions"><a href="#projects" className="button button-coral">Explore my work <ArrowDown size={17}/></a><ResumeLink className="button button-outline"><Download size={17}/> Resume</ResumeLink></div>
  </motion.div>
 </section>
}
function Marquee(){return <section className="marquee" aria-label="Technical skills"><div className="marquee-inner">{[0,1].map(copy=><div className="marquee-set" key={copy} aria-hidden={copy===1}>{skills.map(skill=><span key={skill}>{skill}<i/></span>)}</div>)}</div></section>}
function SectionHead({label,title,aside}:{label:string,title:React.ReactNode,aside?:string}){return <Reveal className="section-head"><div><p className="eyebrow">{label}</p><h2>{title}</h2></div>{aside&&<p className="section-aside">{aside}</p>}</Reveal>}
function Work(){return <section id="work" className="section shell">
 <SectionHead label="WHAT I DO" title={<>Make the data <em>useful.</em></>} aside="From raw records to reliable reports, I enjoy solving problems that improve how teams work."/>
 <div className="services">{[
  {icon:ChartNoAxesCombined,title:'Business intelligence',body:'Interactive dashboards, KPI reporting and visual stories that put the right information in front of the right people.',tags:'Power BI · DAX · Excel'},
  {icon:Database,title:'Data quality & analysis',body:'Exploring, cleaning and validating operational datasets to surface trends, spot inconsistencies and support confident decisions.',tags:'SQL · Power Query · Pandas'},
  {icon:Code2,title:'Applied machine learning',body:'Building practical predictive analytics projects with clean pipelines, thoughtful evaluation and accessible interfaces.',tags:'Python · scikit-learn · Streamlit'}
 ].map((s,i)=><Reveal className="service" key={s.title} delay={i*.07}><s.icon size={31} strokeWidth={1.6}/><h3>{s.title}</h3><p>{s.body}</p><span className="skill-line">{s.tags}</span></Reveal>)}</div>
 <Reveal className="experience"><div className="experience-label"><BriefcaseBusiness size={20}/><span className="eyebrow">EXPERIENCE</span></div><div className="experience-company"><h3>PropJini</h3><p>Quality Assurance Tester & Data Analyst Trainee</p><span>Jan 2026 — Jun 2026 · Mumbai</span></div><ul><li>Analyzed lead generation and operational data to support reporting and decision-making.</li><li>Built Power BI dashboards and automated reports for business KPIs.</li><li>Cleaned and validated CRM data and investigated inconsistencies with cross-functional teams.</li></ul></Reveal>
 </section>}
function ProjectVisual({kind}:{kind:string}){
 if(kind==='university')return <div className="project-art art-university"><img className="dashboard-screenshot" src="./university-dashboard.png" alt="Jeff's Power BI Global University Analysis dashboard showing university counts, student demographics and rankings"/><span className="art-caption">Actual Power BI dashboard</span></div>
 if(kind==='heart')return <div className="project-art art-heart"><div className="pulse-grid"/><div className="clinical-card"><span className="panel-label">CLASSIFICATION MODEL</span><div className="pulse-graphic"><svg viewBox="0 0 260 75" fill="none" aria-hidden="true"><path d="M0 42h45l10-14 12 29 17-49 15 62 13-40 13 12h35l10-13 11 26 16-43 11 50 10-20h43" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></div><b>85–88<span>%</span></b><small>Model accuracy</small></div><span className="art-caption">Model concept</span></div>
 if(kind==='loan')return <div className="project-art art-loan"><div className="loan-ui"><div className="mini-top"><span>LOAN ELIGIBILITY</span><div><i/><i/><i/></div></div><div className="loan-fields"><div>Applicant income<span/></div><div>Loan amount<span/></div><div>Credit history<span/></div></div><div className="loan-result"><Check size={18}/><div><b>Prediction output</b><small>Model inference</small></div></div></div><span className="art-caption">Application concept</span></div>
 return <div className="project-art art-crm"><div className="crm-ui"><div className="mini-top"><span>OPERATIONS REPORTING</span><div><i/><i/><i/></div></div><div className="crm-panels"><div><small>Activity trend</small><div className="chart-line"><svg viewBox="0 0 180 55" fill="none"><path d="M0 50L29 34 58 39 88 16 116 28 145 7 180 12" stroke="#ff795e" strokeWidth="3" strokeLinecap="round"/></svg></div></div><div><small>KPI categories</small><div className="horizontal-bars"><i/><i/><i/><i/></div></div></div><div className="data-table">{[1,2,3].map(n=><div key={n}><i/><i/><i/><i/></div>)}</div></div><span className="art-caption">Reporting concept · no client data</span></div>
}
function Projects(){
 const [selected,setSelected]=useState<Project|null>(null)
 const close=useRef<HTMLButtonElement>(null)
 const selectedButton=useRef<HTMLButtonElement|null>(null)
 useEffect(()=>{if(!selected)return;close.current?.focus();const esc=(e:KeyboardEvent)=>{if(e.key==='Escape')setSelected(null);if(e.key==='Tab'){const els=document.querySelectorAll<HTMLElement>('.project-modal button,.project-modal a');const first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}};document.addEventListener('keydown',esc);const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old;document.removeEventListener('keydown',esc);selectedButton.current?.focus()}},[selected])
 return <section id="projects" className="section shell">
  <SectionHead label="SELECTED PROJECTS" title={<>Work that <em>makes sense.</em></>} aside="A selection of analytics, business intelligence and machine learning work."/>
  <div className="projects-grid">{projects.map((p,i)=><Reveal key={p.name} delay={i%2*.08}><button type="button" className="project-card" data-cursor onClick={e=>{selectedButton.current=e.currentTarget;setSelected(p)}}><div className="project-image"><ProjectVisual kind={p.kind}/></div><div className="project-meta"><span className="eyebrow">{p.type}</span><span className="metric">{p.metric}</span></div><div className="project-title"><h3>{p.name}</h3><ArrowUpRight size={22}/></div><p>{p.desc}</p><div className="tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div></button>{p.demoUrl&&<a className="button button-outline project-demo" href={p.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo: ${p.name} (opens in a new tab)`}>Live demo <ExternalLink size={16} aria-hidden="true"/></a>}</Reveal>)}</div>
  <a href={github} target="_blank" rel="noreferrer" className="button button-outline github-button"><Github size={18}/> Explore my GitHub</a>
  <AnimatePresence>{selected&&<motion.div role="presentation" className="modal-backdrop" onClick={()=>setSelected(null)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={e=>e.stopPropagation()} initial={{y:35,opacity:0,scale:.98}} animate={{y:0,opacity:1,scale:1}} exit={{y:20,opacity:0}}><button className="modal-close" ref={close} onClick={()=>setSelected(null)} aria-label="Close project"><X/></button><ProjectVisual kind={selected.kind}/><div className="modal-content"><span className="eyebrow">{selected.type}</span><h2>{selected.name}</h2><div className="modal-metric">{selected.metric}</div><p>{selected.detail}</p><div className="tags">{selected.tools.map(t=><span key={t}>{t}</span>)}</div>{selected.kind==='university'&&<a className="button button-outline" href="./Global_Univ_Analysis.pdf" target="_blank" rel="noreferrer">View full dashboard PDF <ExternalLink size={17}/></a>}{selected.demoUrl&&<a className="button button-coral" href={selected.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo: ${selected.name} (opens in a new tab)`}>Live demo <ExternalLink size={17} aria-hidden="true"/></a>}{selected.kind!=='crm'&&<a className={selected.demoUrl?"button button-outline":"button button-coral"} href={github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile</a>}</div></motion.div></motion.div>}</AnimatePresence>
 </section>
}
function Certifications(){
 const [filter,setFilter]=useState('All')
 const categories=['All','Analytics','Business intelligence','Programming']
 return <section id="certifications" className="section shell">
  <SectionHead label="CERTIFICATIONS" title={<>Always <em>learning.</em></>} aside="Professional coursework across analytics, business intelligence and programming."/>
  <div className="filters" aria-label="Filter certifications">{categories.map(c=><button key={c} aria-pressed={filter===c} className={filter===c?'active':''} onClick={()=>setFilter(c)}>{c}</button>)}</div>
  <div className="cert-grid">{certificates.filter(c=>filter==='All'||c.category===filter).map((c)=><motion.article layout initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="certificate" key={c.name}><span className="cert-mark" style={{background:c.color}}>{c.mark}</span><div className="cert-text"><span className="cert-category">{c.category}</span><h3>{c.name}</h3><p>{c.issuer}</p><span className="cert-platform">{c.platform}{c.date?' · '+c.date:''}</span></div><Award size={20} className="award-icon"/></motion.article>)}</div>
  <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">View LinkedIn profile <ExternalLink size={15}/></a>
 </section>
}
function About(){return <section className="section shell" id="about"><div className="about-grid"><Reveal className="about-photo"><div className="about-frame"><Portrait/></div><div className="about-photo-caption"><span>JEFF DSOUZA</span><span>MUMBAI, INDIA</span></div></Reveal><Reveal className="about-content"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curiosity.<br/><em>Clarity. Impact.</em></h2><p>I'm Jeff Dsouza, a Data Analyst and Artificial Intelligence & Data Science graduate based in Mumbai. I enjoy finding the story behind the numbers and turning it into something people can use.</p><p>My experience spans business reporting, data visualization, CRM data validation and predictive analytics. I work with SQL, Python, Excel and Power BI to connect technical analysis with real business needs.</p><p>I'm interested in opportunities where I can grow in data analytics, business intelligence and trustworthy data practices.</p><div className="education"><GraduationCap size={28} strokeWidth={1.5}/><div><h3>B.E. in AI & Data Science</h3><p>Fr. Conceicao Rodrigues College of Engineering<br/>Mumbai University · 2022 — 2026</p></div></div><div className="resume-links"><ResumeLink className="text-link">{embeddedSite?'View / save my resume':'Download my resume'} <Download size={17}/></ResumeLink>{!embeddedSite&&<a className="text-link" href={resumeHref} target="_blank" rel="noopener noreferrer">Open PDF <ExternalLink size={16}/></a>}</div></Reveal></div></section>}
function Contact(){
 const [copyStatus,setCopyStatus]=useState<'idle'|'copied'|'manual'>('idle')
 const emailRef=useRef<HTMLAnchorElement>(null)
 const resetTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
 useEffect(()=>()=>{if(resetTimer.current)clearTimeout(resetTimer.current)},[])
 async function copy(){
  if(resetTimer.current)clearTimeout(resetTimer.current)
  try{
   await navigator.clipboard.writeText(email)
   setCopyStatus('copied')
   resetTimer.current=setTimeout(()=>setCopyStatus('idle'),2500)
  }catch{
   // Some embedded previews do not grant clipboard permission.
   if(emailRef.current){
    const selection=window.getSelection()
    const range=document.createRange()
    range.selectNodeContents(emailRef.current)
    selection?.removeAllRanges()
    selection?.addRange(range)
   }
   setCopyStatus('manual')
  }
 }
 return <section id="contact" className="contact">
  <div className="shell contact-grid">
   <Reveal><p className="eyebrow">LET'S CONNECT</p><h2>Good data.<br/>Better decisions.</h2></Reveal>
   <Reveal className="contact-right">
    <p>I'm open to opportunities in data analytics, business intelligence and data-driven roles. If you'd like to work together, let's talk.</p>
    <a ref={emailRef} className="email-address" href={gmailHref} target="_blank" rel="noopener noreferrer" title="Compose in Gmail">{email}</a>
    <a className="contact-phone" href={phoneHref} aria-label={`Call Jeff at ${phone}`}><Phone size={20} aria-hidden="true"/>{phone}</a>
    <div className="contact-actions">
     <a className="button button-dark" href={gmailHref} target="_blank" rel="noopener noreferrer" title="Compose in Gmail (opens in a new tab)"><Mail size={19} aria-hidden="true"/> Send me an email</a>
     <button type="button" className="button button-copy" onClick={copy}>{copyStatus==='copied'?<><Check size={17} aria-hidden="true"/> Copied!</>:'Copy email'}</button>
    </div>
    <div className="email-options"><span>Opens Gmail.</span><a href={outlookHref} target="_blank" rel="noopener noreferrer">Use Outlook</a><a href={mailtoHref}>Use mail app</a></div>
    <div className="email-copy-status" role="status" aria-live="polite">{copyStatus==='manual'?'Email selected above. Copy it using your device’s copy command.':copyStatus==='copied'?'Email address copied.':''}</div>
    <div className="contact-social"><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/> LinkedIn</a><a href={github} target="_blank" rel="noreferrer"><Github size={19}/> GitHub</a></div>
   </Reveal>
  </div>
 </section>
}
function Footer(){return <footer className="footer shell"><Brand/><span>© 2026 Jeff Dsouza</span><span>Designed around data and curiosity.</span><a href="#top" className="back-top">Back to top <ArrowUpRight size={15}/></a></footer>}
function App(){return <><Cursor/><Header/><main><Hero/><Marquee/><Work/><Projects/><Certifications/><About/><Contact/></main><Footer/></>}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
