import { useEffect, useState } from "react"
import { productsConfig } from "../config/products"
import focusIcon from "../assets/enfoco.png"
import aviIcon from "../assets/aviscan.png"
import logo from "../assets/krodev.webp"
import krobiIcon from "../assets/krobi.png"
import "./preview.css"

const mail = "mailto:contacto@krodev.com"
const android = "https://expo.dev/accounts/krodev/projects/enfoco-app/builds/647f3948-e4f6-419f-8e26-2f23afb95200"

const glyphs = [
  "M7 6 1 12l6 6M17 6l6 6-6 6M14 3l-4 18",
  "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 19h2",
  "M10 3Q10 12 1 13Q10 13 10 23Q11 13 20 13Q10 12 10 3ZM19 1v6m-3-3h6",
  "M13 2 3 14h8l-1 8 11-13h-9Z",
  "M4 20V12M12 20V4M20 20V8",
  "M10 14q3 3 6 0l5-5a4 4 0 0 0-6-6l-3 3M14 10q-3-3-6 0l-5 5a4 4 0 0 0 6 6l3-3"
]

function Glyph({id}:{id:number}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[id]}/></svg>
}

function Assembly() {
  return <div className="assembly" aria-hidden="true">
    <div className="wires">
      <svg viewBox="0 0 600 600" fill="none" stroke="#79b79b" strokeWidth="1.2">
        {["M85 154v85l215 126 210-121v-64","M46 353l254 146 257-146V280","M196 530v-71l279-161","M432 483V150L294 70 85 190"].map(d=>
          <g key={d}><path d={d} strokeDasharray="4 5"/><path d={d} pathLength="100" className="signal"/></g>)}
      </svg>
    </div>
    <div className="stack">
      <div className="slab base"/><div className="slab middle"/><div className="slab top"/>
      <img src={logo} alt=""/>
    </div>
    {glyphs.map((_,i)=><div key={i} className={"sat sat"+i}><div><Glyph id={i}/></div></div>)}
  </div>
}

const skills = [
  ["Ingeniería de software","Software engineering","Diseñamos sistemas por módulos para que cada parte pueda crecer con tu negocio.","We build modular systems so each part can grow with your business."],
  ["Aplicaciones móviles","Mobile apps","Llevamos tus procesos al teléfono con recorridos simples para cada tarea.","We bring your workflows to mobile with a clear path for each task."],
  ["Inteligencia artificial","Artificial intelligence","Convertimos documentos en datos estructurados que tu equipo puede revisar.","We turn documents into structured data your team can review."],
  ["Automatización","Automation","Conectamos los pasos de un proceso para que una acción active la siguiente.","We link the steps in a workflow so one action triggers the next."],
  ["Datos y analítica","Data & analytics","Reunimos los datos de operación en indicadores que puedes comparar.","We bring operational data together in metrics you can compare."],
  ["Integraciones","Integrations","Sincronizamos la información entre aplicaciones, bases de datos y servicios.","We synchronize information across apps, databases and services."]
]

function Visual({id}:{id:number}) {
  return <div className={"visual mode"+id} aria-hidden="true">
    {id===0 && [0,1,2].map(i=><div className="module" key={i}><Glyph id={[0,5,4][i]}/>{["UI","API","DB"][i]}<i/></div>)}
    {id===1 && <div className="mini"><Glyph id={1}/><div/><div/><div/><strong>✓</strong></div>}
    {id===2 && <div className="paper"><Glyph id={2}/><div/><div/><div/><div/><i/></div>}
    {id===4 && <div className="bars">{[28,52,42,64,58,87,76,98].map((n,i)=><i key={n} style={{height:n+"%",animationDelay:i*.08+"s"}}/>)}</div>}
    {(id===3 || id===5) && <div className="pipeline">
      <span><Glyph id={id===3?1:0}/></span><i/><span><Glyph id={id}/></span><i/><span><Glyph id={4}/></span>
    </div>}
  </div>
}

function Capabilities({en}:{en:boolean}) {
  const [id,setId]=useState(0)
  return <section className="block wrap" id="capacidades">
    <small>01 / {en?"Capabilities":"Capacidades"}</small>
    <h2>{en?"Explore what we build.":"Explora lo que construimos."}</h2>
    <div className="lab">
      <div className="options">{skills.map((s,i)=>
        <button key={i} aria-pressed={i===id} onClick={()=>setId(i)}>
          <Glyph id={i}/>{s[+en]}<span>↗</span>
        </button>)}</div>
      <div className="canvas" aria-live="polite">
        <Visual key={id} id={id}/>
        <div><h3>{skills[id][+en]}</h3><p>{skills[id][2 + +en]}</p></div>
      </div>
    </div>
  </section>
}

function ProductLink({name,icon,url,en}:{name:string,icon:string,url:string,en:boolean}) {
  const verb = en ? "View" : "Ver"
  return <div className="product">
    <img src={icon} alt="" loading="lazy" />{name}
    <a href={url} aria-label={verb+" "+name}>{verb} <b aria-hidden="true">↗</b></a>
  </div>
}

function KroBi({en}:{en:boolean}) {
  const [selected, setSelected] = useState(0)
  const topics = en ? ["Sales","Inventory","Operations"] : ["Ventas","Inventarios","Operaciones"]
  return <article className="story krobi">
    <div className="details">
      <ProductLink en={en} name="KroBi" icon={krobiIcon} url={productsConfig.krobi.landingUrl + "/"} />
      <h3>{en ? "Business intelligence." : "Inteligencia empresarial."}</h3>
      <p>{en ? "Bring sales, inventory and operations together in dashboards. Ask an AI agent questions about your data to guide your next decision."
        : "Reúne ventas, inventarios y operaciones en paneles de análisis. Consulta tus datos con un agente de IA para orientar tu próxima decisión."}</p>
      <div className="steps">{topics.map((topic,i)=>
        <button key={i} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{topic}</button>)}</div>
    </div>
    <div className="stage">
      <div className="biArt" aria-hidden="true">
        <img src={krobiIcon} width="176" height="186" loading="lazy" alt=""/>
        <div className="biChart" key={selected}>
          <svg viewBox="0 0 120 58" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            {selected===0 ? <path d="M6 49 35 27 56 36 87 10 112 7" pathLength="1"/> :
              selected===1 ? <path d="M12 50V30M36 50V11M60 50V36M84 50V23M108 50V7" strokeWidth="10" pathLength="1"/> :
              <g transform="translate(60 29)"><circle r="23" stroke="#d1ede8"/><circle r="23" strokeDasharray="96 150" transform="rotate(-90)" strokeWidth="9"/></g>}
          </svg>
          {topics[selected]}
        </div>
        <div className="biData"><Glyph id={4}/><span/><span/></div>
      </div>
      <small>{en ? "Concept demo" : "Demostración conceptual"}</small>
    </div>
  </article>
}

function Demo({en, avi=false}:{en:boolean, avi?:boolean}) {
  const [step,select] = useState(0)
  const name = avi ? "AviScan" : "EnFoco"
  const url = avi ? productsConfig.aviscan.landingUrl : productsConfig.enfoco.landingUrl
  const stages = avi
    ? en ? ["Photo capture","AI interpretation","Human review","Production metrics"] : ["Captura fotográfica","Interpretación con IA","Revisión humana","Indicadores productivos"]
    : en ? ["Tasks","Routines","Progress"] : ["Tareas","Rutinas","Progreso"]
  const icon = avi ? aviIcon : focusIcon
  return <article className={avi?"story avi":"story focus"}>
    <div className="details">
      <ProductLink en={en} name={name} icon={icon} url={url}/>
      <h3>{avi ? en?"From paper to farm insights.":"Del papel a los indicadores de tu granja.":
        en?"Your day, one task at a time.":"Tu día, una tarea a la vez."}</h3>
      <p>{avi ? en?"Capture a record, review the AI interpretation and track production metrics.":"Fotografía un registro, revisa la interpretación de la IA y consulta los indicadores productivos.":
        en?"Organize your tasks, build routines and see how far you’ve come.":"Organiza tus tareas, crea rutinas y descubre cuánto has avanzado."}</p>
      <div className="steps">{stages.map((s,i)=><button key={i} aria-pressed={i===step} onClick={()=>select(i)}>{s}</button>)}</div>
      <div className="links">
        {(!avi || productsConfig.aviscan.android.available) && <a href={avi?productsConfig.aviscan.android.downloadUrl:android}>{avi ? en?"Install Android pilot":"Instalar piloto Android":en?"Download for Android":"Descargar para Android"} ↗</a>}
        <a href={avi?url:mail+"?subject=EnFoco%20iPhone"}>iPhone · {en?"Request access":"Solicitar acceso"} ↗</a>
      </div>
    </div>
    <div className="stage">
      <div className="phone" aria-hidden="true">
        <img src={icon} alt=""/>{name}
        <div key={step} className="scene">
          {avi && step===3 ? <Visual id={4}/> : !avi && step===2 ? <div className="progress">✓</div> :
          <div className={avi?"sheet phase"+step:"tasks"}>
            {Array.from({length:avi?6:4},(_,i)=><div key={i}>{avi ? step===2?"✓":"":step?"↻":i<2?"✓":"○"}<span/></div>)}
          </div>}
        </div>
      </div>
      <div key={step} className="floatLabel"><Glyph id={(avi?[1,2,0,4]:[1,3,4])[step]}/>{stages[step]}</div>
      <small>{en?"Concept demo":"Demostración conceptual"}</small>
    </div>
  </article>
}

function Contact({en}:{en:boolean}) {
  const [interest,setInterest]=useState(0)
  const interests=en?["Mobile app","Custom software","Artificial intelligence","Automation","Another idea"]:
    ["Aplicación móvil","Software a medida","Inteligencia artificial","Automatización","Otra idea"]
  const subject=(en?"Project inquiry — ":"Consulta de proyecto — ")+interests[interest]
  return <footer id="contacto"><div className="wrap block">
    <small>03 / {en?"Contact":"Contacto"}</small>
    <h2>{en?"Great solutions start with ":"Las grandes soluciones comienzan con "}<em>{en?"a conversation.":"una conversación."}</em></h2>
    <fieldset><legend>{en?"What do you have in mind?":"¿Qué tienes en mente?"}</legend>
      {interests.map((item,i)=><button key={i} aria-pressed={i===interest} onClick={()=>setInterest(i)}>{item}</button>)}
    </fieldset>
    <a className="primary" href={mail+"?subject="+encodeURIComponent(subject)}>contacto@krodev.com <b>↗</b></a>
  </div></footer>
}
export default function LandingPreview() {
  const [en,setEn] = useState(false)
  const [open,toggle] = useState(false)
  useEffect(() => {
    if (open) document.querySelector<HTMLAnchorElement>(".v2 nav a")?.focus()
  }, [open])
  const nav = en?["Capabilities","Products","Contact"]:["Capacidades","Productos","Contacto"]

  useEffect(()=>{
    document.documentElement.lang=en?"en":"es"
    document.title=en?"Krodev — Intelligent systems":"Krodev — Sistemas inteligentes"
  },[en])
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible")
        observer.unobserve(entry.target)
      }
    }))
    document.querySelectorAll(".v2 article, .lab, .v2 footer").forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[])
  return <div className="v2" id="inicio" onKeyDown={e=>{if(e.key==="Escape" && open){toggle(false);document.querySelector<HTMLButtonElement>(".v2 .menu")?.focus()}}}>
    <header><div className="wrap bar">
      <a className="brand" href="#inicio" onClick={()=>toggle(false)}><img src={logo} alt=""/>Krodev</a>
      <nav className={open?"open":""}>{["capacidades","productos","contacto"].map((id,i)=><a key={id} href={"#"+id} onClick={()=>toggle(false)}>{nav[i]}</a>)}</nav>
      <div className="lang">{["ES","EN"].map((s,i)=><button key={s} aria-pressed={en===!!i} onClick={()=>setEn(!!i)}>{s}</button>)}</div>
      <button className="menu" aria-label={en?"Menu":"Menú"} aria-expanded={open} onClick={()=>toggle(!open)}>{open?"×":"☰"}</button>
    </div></header>
    <main>
      <section className="hero" onPointerMove={e=>{
        if(e.pointerType==="mouse"){
          e.currentTarget.style.setProperty("--x",(e.clientX/innerWidth-.5)*24+"px")
          e.currentTarget.style.setProperty("--y",(e.clientY/innerHeight-.5)*24+"px")
        }
      }}>
        <div className="wrap intro"><div className="copy">

          <small><i/> Krodev Intelligent Systems</small>
          <h1>{en?"We build":"Construimos"}<br/>{en?"technology.":"tecnología."}<br/><em>{en?"We create":"Creamos"}<br/>{en?"possibilities.":"posibilidades."}</em></h1>
          <p>{en?"We turn ideas into software, apps and intelligent systems.":"Transformamos ideas en software, aplicaciones y sistemas inteligentes."}</p>
          <div className="actions"><a className="primary" href="#contacto">{en?"Let’s talk about your project":"Hablemos de tu proyecto"} <b>↗</b></a>
          <a href="#productos">{en?"Explore products":"Explorar productos"} <b>↓</b></a></div>
        </div><Assembly/></div>
      </section>
      <Capabilities en={en}/>
      <section id="productos" className="wrap block">
        <small>02 / {nav[1]}</small><h2>{en?"Built by Krodev.":"Productos de Krodev."}</h2>
        <Demo en={en}/><Demo en={en} avi/>
        <KroBi en={en}/>
      </section>
    </main>
    <Contact en={en}/>
  </div>
}
