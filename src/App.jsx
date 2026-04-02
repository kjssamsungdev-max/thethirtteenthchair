import { useState, useEffect } from "react";

const HASHES = {
  layer1: "aa969aaf2f3487d6e93c40d61db01c8cce4304506bbda36bac2f419b2612f04d",
  layer2: "6d7c14aa7dc1006d24e23b16b2cc858a8d23975c0fdb5557b08737832d17441b",
  layer3: "6016b850ad4c0be99b0c86bd45872104b88c7e3c1beee4fd312da186f1cda1c5",
  final: "9641770d03b47dba04c3f52bc8cbbfa1dcd1c18b7c69cbbb488e2407b422a5d6",
};

async function sha256(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

const AMAZON_URL = "https://www.amazon.com/dp/YOUR_ASIN_HERE";
const noise = 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.04\'/%3E%3C/svg%3E")';

function sGet(k){try{return localStorage.getItem(k)}catch{return null}}
function sSet(k,v){try{localStorage.setItem(k,v)}catch{}}

const S = {
  app:{minHeight:"100vh",background:"#0a0a0a",backgroundImage:noise,color:"#d4c5a9",fontFamily:"'Cormorant Garamond','Georgia',serif"},
  nav:{display:"flex",justifyContent:"center",gap:"1.25rem",padding:"1.5rem 1rem",borderBottom:"1px solid rgba(212,197,169,0.15)",flexWrap:"wrap"},
  box:{maxWidth:"720px",margin:"0 auto",padding:"3rem 1.5rem"},
  h1:{fontSize:"clamp(2rem,5vw,3.5rem)",fontWeight:300,color:"#c9a84c",textAlign:"center",letterSpacing:"0.15em",marginBottom:"0.5rem",lineHeight:1.2},
  sub:{fontSize:"1.1rem",fontStyle:"italic",textAlign:"center",color:"#8a7d6b",marginBottom:"3rem"},
  p:{fontSize:"1.05rem",lineHeight:1.8,color:"#b8a88a",marginBottom:"1.5rem"},
  h2:{fontSize:"1.4rem",color:"#c9a84c",fontWeight:400,letterSpacing:"0.1em",marginTop:"2.5rem",marginBottom:"1rem",textTransform:"uppercase"},
  inp:{width:"100%",padding:"0.75rem 1rem",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(212,197,169,0.2)",color:"#d4c5a9",fontFamily:"'Cormorant Garamond',serif",fontSize:"1rem",marginBottom:"0.75rem",outline:"none",boxSizing:"border-box"},
  btn:{padding:"0.75rem 2rem",background:"rgba(201,168,76,0.15)",border:"1px solid #c9a84c",color:"#c9a84c",fontFamily:"'Cormorant Garamond',serif",fontSize:"1rem",letterSpacing:"0.15em",textTransform:"uppercase",cursor:"pointer",transition:"all 0.3s",marginTop:"1rem"},
  buy:{display:"inline-block",padding:"1rem 3rem",background:"#c9a84c",color:"#0a0a0a",fontFamily:"'Cormorant Garamond',serif",fontSize:"1.1rem",fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",textDecoration:"none",cursor:"pointer",border:"none"},
  div:{width:"60px",height:"1px",background:"rgba(201,168,76,0.3)",margin:"2rem auto"},
  err:{color:"#8b4444",fontStyle:"italic",fontSize:"0.9rem",marginTop:"0.5rem"},
  ok:{color:"#4a8b4a",fontStyle:"italic",fontSize:"1rem",marginTop:"0.5rem",padding:"1rem",border:"1px solid rgba(74,139,74,0.3)",background:"rgba(74,139,74,0.05)"},
  q:{borderLeft:"2px solid rgba(201,168,76,0.3)",paddingLeft:"1.5rem",fontStyle:"italic",color:"#8a7d6b",margin:"2rem 0"},
  card:{border:"1px solid rgba(201,168,76,0.2)",padding:"1.5rem",marginBottom:"1rem",background:"rgba(201,168,76,0.03)"},
};
const NB=(a)=>({background:"none",border:"none",color:a?"#c9a84c":"#8a7d6b",fontFamily:"'Cormorant Garamond',serif",fontSize:"0.8rem",letterSpacing:"0.18em",textTransform:"uppercase",cursor:"pointer",padding:"0.5rem 0",borderBottom:a?"1px solid #c9a84c":"1px solid transparent",transition:"all 0.3s"});
const LB=(d)=>({display:"inline-block",padding:"0.3rem 0.75rem",fontSize:"0.75rem",letterSpacing:"0.15em",textTransform:"uppercase",border:`1px solid ${d?"#4a8b4a":"rgba(212,197,169,0.2)"}`,color:d?"#4a8b4a":"#8a7d6b"});

export default function App(){
  const[pg,setPg]=useState("home");
  const[l1,sL1]=useState(sGet("tc1")==="1");
  const[l2,sL2]=useState(sGet("tc2")==="1");
  const[l3,sL3]=useState(sGet("tc3")==="1");
  const[att,sAtt]=useState(parseInt(sGet("tca")||"0",10));
  const[err,sErr]=useState(false);
  const[done,sDone]=useState(false);
  const[fade,sFade]=useState(false);

  useEffect(()=>{const h=location.hash.replace("#","")||"home";setPg(h);const f=()=>setPg(location.hash.replace("#","")||"home");addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
  useEffect(()=>{sFade(false);const t=setTimeout(()=>sFade(true),80);return()=>clearTimeout(t)},[pg]);
  useEffect(()=>{
    document.title="The Thirteenth Chair — The Grail was never a cup";
    const m=(p,c)=>{let e=document.querySelector(`meta[property='${p}']`)||document.querySelector(`meta[name='${p}']`);if(!e){e=document.createElement("meta");e.setAttribute(p.startsWith("og:")?"property":"name",p);document.head.appendChild(e);}e.setAttribute("content",c);};
    m("og:title","The Thirteenth Chair — The Grail was never a cup");
    m("og:description","A literary thriller about furniture, freedom, and what happens when the invisible becomes visible.");
    m("og:image","https://thethirteenthchair.com/cover.jpg");
    m("og:type","website");m("twitter:card","summary_large_image");
    m("description","The Thirteenth Chair by KJS. The Grail was never a cup. A literary thriller.");
  },[]);

  const go=(p)=>{location.hash=p;window.scrollTo(0,0);};
  const win=(n)=>{if(n===1){sL1(true);sSet("tc1","1")}if(n===2){sL2(true);sSet("tc2","1")}if(n===3){sL3(true);sSet("tc3","1")}sErr(false);};
  const fail=()=>{const n=att+1;sAtt(n);sSet("tca",String(n));sErr(true);};
  const cs={...S.box,opacity:fade?1:0,transform:fade?"translateY(0)":"translateY(10px)",transition:"all 0.5s ease"};

  // PAGES
  const Home=()=>{const[de,sDE]=useState("");const[ds,sDS]=useState(false);const hd=async()=>{if(!de||!de.includes("@"))return;try{await fetch("/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:de})})}catch{}sDS(true)};return(
    <div style={cs}>
      <div style={{textAlign:"center",marginBottom:"2rem"}}><div style={{fontSize:"0.8rem",letterSpacing:"0.3em",color:"#8a7d6b",textTransform:"uppercase",marginBottom:"1rem"}}>A Novel by KJS</div><h1 style={S.h1}>THE THIRTEENTH CHAIR</h1><p style={S.sub}>The Grail was never a cup</p></div>
      <p style={S.p}>In 33 CE, a carpenter built a chair. Anyone who sits in it sees the invisible architecture that has controlled humanity for two thousand years — not through armies or governments, but through furniture.</p>
      <p style={S.p}>A former SAS soldier. An assassin who quotes the Quran. A dead woman's pregnancy test. A vault beneath a Swiss bank. And twelve embedded operatives sent to prevent a single birth.</p>
      <div style={S.q}>"Soldiers don't stop for furniture."</div>
      <div style={{marginBottom:"2rem"}}><p style={{color:"#c9a84c",fontSize:"0.8rem",letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:"1rem"}}>What to expect</p><p style={{...S.p,fontSize:"0.95rem"}}>Modern intelligence and conspiracy. Secret societies and assassin orders. Historical echoes across twenty centuries. An artifact that rewrites the rules of power. Globe-spanning escalation from London to Sarajevo to a vault beneath a Swiss bank. And a child named for a carpenter whose birth could end it all.</p></div>
      <div style={{textAlign:"center"}}><a href={AMAZON_URL} target="_blank" rel="noopener noreferrer" style={S.buy}>Buy Now on Amazon</a><p style={{fontSize:"0.8rem",color:"#8a7d6b",marginTop:"1rem"}}>Kindle $4.99 · Paperback $14.99</p></div>
      <div style={S.div}/>
      <div style={{fontSize:"0.9rem",color:"#8a7d6b",fontStyle:"italic",textAlign:"center"}}>If you liked <em>The Da Vinci Code</em>, <em>Foucault's Pendulum</em>, or <em>The Spy Who Came in from the Cold</em> — but wished they'd asked who built the furniture — this is your book.</div>
      <div style={S.div}/>
      <div style={{textAlign:"center"}}><button style={{...S.btn,fontSize:"0.9rem"}} onClick={()=>go("read")}>Read Chapter 1 Free</button></div>
      <div style={S.div}/>
      <div style={{border:"1px solid rgba(201,168,76,0.2)",padding:"1.5rem",textAlign:"center",background:"rgba(201,168,76,0.03)"}}>
        <p style={{color:"#c9a84c",letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:"0.75rem"}}>The Sessilis Dossier</p>
        <p style={{...S.p,fontSize:"0.9rem",marginBottom:"1rem"}}>A classified operations memo from 1947. Six furniture contracts that shaped history. Free.</p>
        {ds?<div style={S.ok}>Check your email. The Dossier is on its way.</div>:<><input style={{...S.inp,maxWidth:"320px",display:"inline-block",textAlign:"center"}} placeholder="Your email" value={de} onChange={e=>sDE(e.target.value)}/><br/><button style={{...S.btn,marginTop:"0.5rem",fontSize:"0.85rem"}} onClick={hd}>Get the Dossier</button></>}
        <p style={{fontSize:"0.7rem",color:"#5a5347",marginTop:"0.75rem"}}>Plus sequel updates. Unsubscribe anytime.</p>
      </div>
      <div style={S.div}/>
      <div style={{textAlign:"center"}}><p style={{...S.p,fontSize:"1.1rem",color:"#c9a84c"}}>Hidden in this book is a puzzle.</p><p style={S.p}>Three layers. Three locks. One vault. Solve it by reading.</p><button style={S.btn} onClick={()=>go("puzzle")}>Enter the Puzzle</button></div>
      <div style={S.div}/>
      <div style={{textAlign:"center"}}><p style={{fontSize:"0.8rem",color:"#8a7d6b",letterSpacing:"0.1em"}}>THE FOURTEENTH CHAIR — September 11, 2026</p></div>
    </div>);};

  const Read=()=>(<div style={cs}>
    <div style={{fontSize:"0.75rem",color:"#8a7d6b",letterSpacing:"0.2em",textTransform:"uppercase",textAlign:"center",marginBottom:"1rem"}}>Chapter 1</div>
    <h1 style={{...S.h1,fontSize:"clamp(1.8rem,4vw,2.8rem)"}}>THE DEAL</h1>
    <p style={{...S.sub,marginBottom:"2rem"}}>Edgware Road, London — Six Months Before</p>
    <div style={{...S.p,fontStyle:"italic"}}>Every assassin inherits a chair.</div>
    <div style={{...S.p,fontStyle:"italic"}}>Not a throne — thrones are for kings who want to be seen. Assassins inherit something simpler: a position. A place in a geometry that stretches back centuries.</div>
    <p style={S.p}>London could swallow a man whole and still look innocent doing it.</p>
    <p style={S.p}>Abdul had grown up around Iraqis — their language, their food, their griefs folded tight like letters never posted. From Edgware Road down toward Marble Arch the Arabic changed by the doorway: Iraqi next to Lebanese next to Gulf money, all of it floating through shisha smoke and diesel and the smell of lamb fat hitting hot metal.</p>
    <p style={S.p}>He should have felt homesick. Instead he felt — absurdly — British.</p>
    <p style={S.p}>The pavement outside a narrow coffee place was crowded with little black tables and chairs — metal legs, wobbly feet, cigarette burns on the edges.</p>
    <p style={S.p}>Abdul noted the chairs automatically. These were designed to make customers uncomfortable enough to leave quickly — to turn over tables, to maximise profit. Even here, someone had made choices about where bodies would sit and how long they would stay.</p>
    <p style={{...S.p,fontStyle:"italic"}}>The Sessilis aren't the only ones who understand, he thought. They just think they are.</p>
    <p style={S.p}>A man in a black T-shirt stopped at the smallest table. Sat with practised heaviness.</p>
    <p style={S.p}>Boris. The courier.</p>
    <p style={S.p}>Abdul watched from across the street. The fake Rolex. The long nail on the little finger — cocaine habit. The nervous energy of a man who had done something that would change his life.</p>
    <p style={S.p}>Or end it.</p>
    <p style={S.p}>The transaction was simple.</p>
    <p style={S.p}>Abdul approached. Sat opposite Boris. Ordered a vodka orange.</p>
    <p style={S.p}>"So," Boris said. "You sorted the money?"</p>
    <p style={S.p}>Abdul smiled as if money was the easiest thing in London.</p>
    <p style={S.p}>"Don't worry about the money. You'll be paid." He dropped a thick envelope on the table — heavy enough to sound final. "My associates are pleased."</p>
    <p style={S.p}>The merchandise was a Sessilis operations ledger. Handwritten. Seventeenth century. Stolen from a private archive in St. Petersburg by a man who did not know what he was selling.</p>
    <p style={S.p}>Boris read the card inside. His face shifted from disbelief to greed.</p>
    <p style={S.p}>"Cheers," Boris said, raising his glass.</p>
    <p style={S.p}>"Cheers. To men of good virtue."</p>
    <p style={S.p}>Boris laughed too loud. "Good virtue. So tell me — what would a man with good virtue want with a four-hundred-year-old book full of names?"</p>
    <p style={S.p}>Abdul held his gaze without blinking.</p>
    <p style={S.p}>"All assassins do," he said. And smiled.</p>
    <p style={S.p}>It wasn't a joke.</p>
    <p style={S.p}>Abdul's hand drifted to the silver chain at his wrist — three small links, a pause, then three more. The charm at the end: a tiny angular shape. A mountain fortress.</p>
    <p style={S.p}>Alamut.</p>
    <div style={S.div}/>
    <p style={S.p}>Boris's face emptied. "Malik… I'm just a courier. I don't do the dark side."</p>
    <p style={S.p}>"Boris." Abdul lifted a hand. "Relax. I was joking."</p>
    <p style={S.p}>Boris exhaled too quickly.</p>
    <p style={S.p}>Abdul stood and extended his hand. "You've got your money. Two days to vanish. Flight to Moscow?"</p>
    <p style={S.p}>"Tomorrow morning. I'll be gone."</p>
    <p style={S.p}>"Good. Take care of yourself."</p>
    <p style={S.p}>Abdul walked out and hailed a cab.</p>
    <p style={S.p}>He didn't look back.</p>
    <p style={S.p}>Boris would never make it to Moscow.</p>
    <p style={S.p}>The waiter — Andrew, his name was — had already put something in his water. Something slow. Something that would look like a heart attack.</p>
    <p style={S.p}>The system had many ways of dealing with problems.</p>
    <p style={S.p}>And the waiter's real name wasn't Andrew.</p>
    <p style={{...S.p,fontWeight:600,color:"#c9a84c"}}>It was Marcus Stewart.</p>
    <div style={S.div}/>
    <div style={{textAlign:"center",marginTop:"2rem"}}><a href={AMAZON_URL} target="_blank" rel="noopener noreferrer" style={S.buy}>Continue Reading — Buy Now</a><p style={{fontSize:"0.8rem",color:"#8a7d6b",marginTop:"1rem"}}>Kindle $4.99 · Paperback $14.99</p></div>
  </div>);

  const Puzz=()=>(<div style={cs}><h1 style={S.h1}>THE PUZZLE</h1><p style={S.sub}>Three layers. Three locks. One vault.</p><p style={S.p}>Hidden in <em>The Thirteenth Chair</em> are the components of an unlock code. You cannot Google them. You must read the book carefully.</p><div style={S.div}/><h2 style={S.h2}>Layer 1 — The Sessilis Index</h2><p style={S.p}>Five guardians sat in the chair across two thousand years. Name them chronologically. First names only.</p><div style={LB(l1)}>{l1?"✓ Unlocked":"Locked"}</div><h2 style={S.h2}>Layer 2 — The Chair Geometry Code</h2><p style={S.p}>Five materials or parts of the chair named in the historical chapters. Order by century (earliest first). Hyphenated.</p><div style={LB(l2)}>{l2?"✓ Unlocked":"Locked"}</div><h2 style={S.h2}>Layer 3 — Vault Coordinates</h2><p style={S.p}>The vault number and the year the bank was founded. Format: VAULT-[number]-[year].</p><div style={LB(l3)}>{l3?"✓ Unlocked":"Locked"}</div><div style={S.div}/><h2 style={S.h2}>Prizes</h2><div style={S.card}><div style={{color:"#c9a84c",letterSpacing:"0.1em",marginBottom:"0.5rem"}}>GRAND PRIZE</div><p style={{...S.p,marginBottom:0}}>Your name becomes a character in <em>The Fourteenth Chair</em>. Plus a private Zoom call with KJS.</p></div><div style={S.card}><div style={{color:"#c9a84c",letterSpacing:"0.1em",marginBottom:"0.5rem"}}>FINALISTS (2nd — 25th)</div><p style={{...S.p,marginBottom:0}}>Early access to first three sequel chapters. Name in acknowledgements.</p></div><div style={{textAlign:"center",marginTop:"2rem"}}><button style={S.btn} onClick={()=>go("unlock")}>Enter the Vault</button></div><div style={{textAlign:"center",marginTop:"1rem"}}><button style={NB(false)} onClick={()=>go("rules")}>Official Rules</button></div></div>);

  const Unlk=()=>{const[idx,sIdx]=useState(["","","","",""]);const[geo,sGeo]=useState("");const[crd,sCrd]=useState("");const[fin,sFin]=useState("");const chk=async(ly,raw,n)=>{const h=await sha256(raw.trim().toLowerCase());if(h===HASHES[ly]){win(n);return true}fail();return false};
    if(att>=15)return<div style={cs}><h1 style={S.h1}>ACCESS DENIED</h1><p style={S.p}>Too many attempts. The vault has sealed itself.</p></div>;
    return(<div style={cs}><h1 style={S.h1}>UNLOCK THE VAULT</h1><p style={S.sub}>{att>0?`${15-att} attempts remaining`:"Solve each layer"}</p>
    <h2 style={S.h2}>Layer 1</h2>{l1?<div style={S.ok}>Unlocked.</div>:<>{[0,1,2,3,4].map(i=><input key={i} style={S.inp} placeholder={`Guardian ${i+1}`} value={idx[i]} onChange={e=>{const n=[...idx];n[i]=e.target.value;sIdx(n)}}/>)}<button style={S.btn} onClick={()=>chk("layer1",idx.map(s=>s.trim().toLowerCase()).join(","),1)}>Submit</button></>}
    <div style={S.div}/>
    <h2 style={S.h2}>Layer 2</h2>{l2?<div style={S.ok}>Unlocked.</div>:<><input style={S.inp} placeholder="word-word-word-word-word" value={geo} onChange={e=>sGeo(e.target.value)}/><button style={S.btn} onClick={()=>chk("layer2",geo,2)}>Submit</button></>}
    <div style={S.div}/>
    <h2 style={S.h2}>Layer 3</h2>{l3?<div style={S.ok}>Unlocked.</div>:<><input style={S.inp} placeholder="VAULT-__-____" value={crd} onChange={e=>sCrd(e.target.value)}/><button style={S.btn} onClick={()=>chk("layer3",crd,3)}>Submit</button></>}
    <div style={S.div}/>
    {l1&&l2&&l3&&<><h2 style={{...S.h2,fontSize:"1.6rem"}}>THE FINAL LOCK</h2><p style={S.p}>The organisation. The place. The city where the carpenter built it. Three words, hyphenated.</p><input style={{...S.inp,borderColor:"#c9a84c",fontSize:"1.2rem",textAlign:"center",letterSpacing:"0.15em"}} value={fin} onChange={e=>sFin(e.target.value)}/><div style={{textAlign:"center"}}><button style={{...S.btn,background:"rgba(201,168,76,0.25)",fontSize:"1.1rem"}} onClick={async()=>{if(await chk("final",fin,4))go("vault")}}>Open the Vault</button></div></>}
    {err&&<p style={S.err}>Incorrect. The chair does not recognise this sequence.</p>}
    </div>);};

  const Vlt=()=>{const[nm,sNm]=useState("");const[em,sEm]=useState("");const[co,sCo]=useState("");const[tb,sTb]=useState("");const sub=async()=>{if(!nm||!em||!co)return;try{await fetch("/api/entry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:nm,email:em,country:co,tiebreaker:tb,ts:Date.now()})})}catch{}sDone(true)};return(
    <div style={cs}><div style={{textAlign:"center",marginBottom:"2rem"}}><div style={{fontSize:"4rem",color:"#c9a84c",animation:"pulse 2s infinite"}}>◈</div><h1 style={{...S.h1,fontSize:"clamp(2rem,6vw,3rem)"}}>THE VAULT IS OPEN</h1><p style={S.sub}>You found it.</p></div>
    {done?<div style={{...S.ok,textAlign:"center",padding:"2rem"}}><div style={{fontSize:"1.3rem",color:"#4a8b4a",marginBottom:"1rem"}}>Entry received.</div><p style={{color:"#8a7d6b"}}>Winner announced September 11, 2026.</p><div style={{marginTop:"2rem",color:"#5a5347",fontStyle:"italic"}}>"Don't let him near the carpentry shop. Not yet."</div></div>:
    <><h2 style={S.h2}>Claim Your Entry</h2><input style={S.inp} placeholder="Your name" value={nm} onChange={e=>sNm(e.target.value)}/><input style={S.inp} placeholder="Email" value={em} onChange={e=>sEm(e.target.value)}/><input style={S.inp} placeholder="Country" value={co} onChange={e=>sCo(e.target.value)}/><textarea style={{...S.inp,height:"100px",resize:"vertical"}} placeholder="In 25 words: which character would you want to be?" value={tb} onChange={e=>sTb(e.target.value)}/><div style={{textAlign:"center"}}><button style={S.btn} onClick={sub}>Submit Entry</button></div></>}
    </div>);};

  const Rul=()=>(<div style={cs}><h1 style={S.h1}>OFFICIAL RULES</h1><div style={{...S.p,fontSize:"0.9rem",lineHeight:2}}><p><strong style={{color:"#c9a84c"}}>Sponsor:</strong> KJS. puzzle@thethirteenthchair.com</p><p><strong style={{color:"#c9a84c"}}>Eligibility:</strong> Worldwide, 18+.</p><p><strong style={{color:"#c9a84c"}}>Period:</strong> Publication date to September 10, 2026 11:59 PM PHT.</p><p><strong style={{color:"#c9a84c"}}>Selection:</strong> First 25 correct entries are finalists. Winner by tiebreaker, author's decision final.</p><p><strong style={{color:"#c9a84c"}}>Prizes:</strong> Grand: name in sequel + Zoom. Finalists: early chapters + acknowledgements.</p><p><strong style={{color:"#c9a84c"}}>No Purchase Necessary:</strong> Email puzzle@thethirteenthchair.com with subject "Free Entry".</p><p><strong style={{color:"#c9a84c"}}>Privacy:</strong> Data for contest only. Not sold.</p></div></div>);

  const Th=()=>(<div style={cs}><h1 style={S.h1}>THE CHAIR AS INSTRUMENT OF POWER</h1><p style={S.sub}>Seated Conformity, Hierarchical Conditioning, and Democratic Collapse</p><p style={S.p}>This thesis argues that the chair is the primary instrument through which hierarchical power is established and normalised. From the household throne to the electric chair, seating architecture determines who commands and who obeys.</p><div style={S.q}>"Every chair you have ever sat in was designed to tell you where you belong."</div><div style={{textAlign:"center",marginTop:"2rem"}}><a href="/TheChairAsInstrumentOfPower.pdf" target="_blank" rel="noopener noreferrer" style={S.btn}>Download Thesis (PDF)</a></div><div style={{textAlign:"center",marginTop:"1rem"}}><button style={NB(false)} onClick={()=>go("groove")}>The Groove →</button></div></div>);

  const Gr=()=>(<div style={cs}><h1 style={S.h1}>THE GROOVE</h1><p style={S.sub}>Feedback Loop Severance as Civilisational Failure</p><div style={{...S.q,borderLeftColor:"rgba(139,90,43,0.4)"}}><p>For her. Met in Kosovo, 1999. Lost three years ago. The energy did not stop.</p></div><p style={S.p}>Every major civilisational crisis shares one mechanism: the severing of feedback loops. When the groove is cut, civilisations continue perfectly — in the wrong direction.</p><div style={{textAlign:"center",marginTop:"2rem"}}><a href="/TheGroove.pdf" target="_blank" rel="noopener noreferrer" style={S.btn}>Download Thesis (PDF)</a></div><div style={{textAlign:"center",marginTop:"1rem"}}><button style={NB(false)} onClick={()=>go("thesis")}>← Chair Thesis</button></div></div>);

  const Mu=()=>(<div style={cs}><h1 style={S.h1}>THE MUSIC</h1><p style={S.sub}>The soundtrack to the chair</p><div style={S.div}/>

    <h2 style={S.h2}>I Can See Clearly Now</h2>
    <p style={{color:"#c9a84c",fontSize:"0.9rem",marginBottom:"1rem"}}>Hothouse Flowers (1990) · from the album <em>Home</em></p>
    <p style={S.p}>This song carried a young Scottish soldier through military training. On the days when the weight was too much and the ground was too cold and the voice in your head said stop — this was the voice that said keep going. Not a war song. Not an anthem. A man singing about the rain being gone and being able to see clearly. Which is all any soldier has ever wanted.</p>
    <p style={S.p}>It is also, whether the Hothouse Flowers knew it or not, a song about what the chair shows you. The rain is the architecture. The clarity is what remains when someone removes the furniture between you and the world.</p>

    <div style={{margin:"2rem 0",padding:"2rem",border:"1px solid rgba(201,168,76,0.2)",background:"rgba(201,168,76,0.03)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"1.5rem",flexWrap:"wrap",justifyContent:"center"}}>
        <div style={{width:"120px",height:"120px",background:"linear-gradient(135deg, #2a1f0e 0%, #4a3520 50%, #2a1f0e 100%)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <div style={{color:"#c9a84c",fontSize:"0.7rem",textAlign:"center",letterSpacing:"0.1em",lineHeight:1.6}}>HOTHOUSE<br/>FLOWERS<br/><span style={{fontSize:"0.6rem",color:"#8a7d6b"}}>Home · 1990</span></div>
        </div>
        <div style={{textAlign:"left",flex:1,minWidth:"200px"}}>
          <div style={{color:"#c9a84c",fontSize:"1.1rem",marginBottom:"0.75rem"}}>I Can See Clearly Now</div>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
            <a href="https://open.spotify.com/track/4mxutS3UOEqZD6UOaIJUCB" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Spotify</a>
            <a href="https://music.apple.com/gb/music-video/i-can-see-clearly-now/1717212927" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Apple Music</a>
            <a href="https://www.youtube.com/watch?v=Y1HRcoHGmi4" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ YouTube</a>
          </div>
        </div>
      </div>
    </div>

    <div style={{margin:"2rem 0",borderRadius:"12px",overflow:"hidden"}}><iframe style={{borderRadius:"12px",border:"none",width:"100%",height:"152px"}} src="https://open.spotify.com/embed/track/4mxutS3UOEqZD6UOaIJUCB?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify"/></div>
    <div style={{margin:"2rem 0",position:"relative",paddingBottom:"56.25%",height:0,overflow:"hidden"}}><iframe style={{position:"absolute",top:0,left:0,width:"100%",height:"100%",border:"none"}} src="https://www.youtube.com/embed/Y1HRcoHGmi4" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title="YouTube" loading="lazy"/></div>

    <div style={S.div}/>

    <h2 style={S.h2}>Changes</h2>
    <p style={{color:"#c9a84c",fontSize:"0.9rem",marginBottom:"1rem"}}>David Bowie (1971) · from the album <em>Hunky Dory</em></p>
    <p style={S.p}>Between the soldier and the writer, there was a man who had to turn and face the strange. Every posting, every country, every identity shed and rebuilt — Kosovo, Iraq, Afghanistan, then a paradise island, then a widow's kitchen. Bowie understood what most people never learn: that change is not something that happens to you. It is something you do to yourself, deliberately, because the person you were cannot survive what comes next.</p>
    <p style={S.p}>Marcus Stewart sits in the chair and becomes the Silver Surfer. KJS sat in grief and became a novelist. The mechanism is the same. You turn and face the strange, or the strange faces you.</p>
    <p style={{...S.p,fontSize:"0.95rem",color:"#8a7d6b"}}>In <em>Labyrinth</em> (1986), Bowie sat on a throne — the Goblin King, ruling a maze through geometry, controlling everyone who entered it. The only person who escaped was the girl who refused to sit down. He understood the thesis before the thesis was written.</p>
    <div style={{margin:"2rem 0",padding:"1.5rem",borderLeft:"2px solid rgba(201,168,76,0.4)",background:"rgba(201,168,76,0.02)"}}>
      <p style={{fontSize:"0.85rem",color:"#8a7d6b",fontStyle:"italic",marginBottom:"0.5rem"}}>A side note — Labyrinth was my son's favourite movie as a child. A child who never saw much of his father.</p>
      <p style={{fontSize:"1rem",color:"#c9a84c",lineHeight:1.8,marginBottom:"2rem"}}>Dillon, stand up in life. Don't let seats constrain your passion, young man. Love you, Dad.</p>
      <p style={{fontSize:"0.85rem",color:"#8a7d6b",fontStyle:"italic",marginBottom:"0.5rem"}}>To my father —</p>
      <p style={{fontSize:"1rem",color:"#c9a84c",lineHeight:1.8}}>Dad, Mum passed, it left a void for us both, then when my wife died, I then, only truly understood. Thank you for furnishing me to succeed. Love, your son.</p>
    </div>

    <div style={{margin:"2rem 0",padding:"2rem",border:"1px solid rgba(201,168,76,0.2)",background:"rgba(201,168,76,0.03)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"1.5rem",flexWrap:"wrap",justifyContent:"center"}}>
        <div style={{width:"120px",height:"120px",background:"linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <div style={{color:"#c9a84c",fontSize:"0.7rem",textAlign:"center",letterSpacing:"0.1em",lineHeight:1.6}}>DAVID<br/>BOWIE<br/><span style={{fontSize:"0.6rem",color:"#8a7d6b"}}>Hunky Dory · 1971</span></div>
        </div>
        <div style={{textAlign:"left",flex:1,minWidth:"200px"}}>
          <div style={{color:"#c9a84c",fontSize:"1.1rem",marginBottom:"0.75rem"}}>Changes</div>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
            <a href="https://open.spotify.com/track/0LrwgdLsFaWh9VXIjBRe8t" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Spotify</a>
            <a href="https://music.apple.com/us/album/changes-2015-remaster/1039796527?i=1039797040" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Apple Music</a>
            <a href="https://www.youtube.com/watch?v=pl3vxEudif8" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ YouTube</a>
          </div>
        </div>
      </div>
    </div>

    <div style={{margin:"2rem 0",borderRadius:"12px",overflow:"hidden"}}><iframe style={{borderRadius:"12px",border:"none",width:"100%",height:"152px"}} src="https://open.spotify.com/embed/track/0LrwgdLsFaWh9VXIjBRe8t?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Changes - Spotify"/></div>

    <div style={S.div}/>

    <h2 style={S.h2}>Father and Son</h2>
    <p style={{color:"#c9a84c",fontSize:"0.9rem",marginBottom:"1rem"}}>Yusuf / Cat Stevens (1970) · from the album <em>Tea for the Tillerman</em></p>
    <p style={S.p}>Two voices singing over each other — the father saying sit down, take it slowly, you're still young; the son saying I have to go, I know I have to go. Neither fully hears the other. Both are right. Cat Stevens wrote the only song that sounds like the silence between a soldier and his boy, between a son and the man who furnished him. The song where love is loudest in the gap between the verses.</p>
    <p style={S.p}>Stevens became Yusuf Islam — changed his name, his faith, his entire identity. A man who understood that the person you were cannot survive what comes next, and that the people you love will not always understand why you had to leave. The father stays. The son goes. Both carry the chair.</p>

    <div style={{margin:"2rem 0",padding:"2rem",border:"1px solid rgba(201,168,76,0.2)",background:"rgba(201,168,76,0.03)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"1.5rem",flexWrap:"wrap",justifyContent:"center"}}>
        <div style={{width:"120px",height:"120px",background:"linear-gradient(135deg, #2e1a0e 0%, #5a3a1a 50%, #3a2210 100%)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <div style={{color:"#c9a84c",fontSize:"0.65rem",textAlign:"center",letterSpacing:"0.1em",lineHeight:1.6}}>YUSUF /<br/>CAT STEVENS<br/><span style={{fontSize:"0.55rem",color:"#8a7d6b"}}>Tea for the<br/>Tillerman · 1970</span></div>
        </div>
        <div style={{textAlign:"left",flex:1,minWidth:"200px"}}>
          <div style={{color:"#c9a84c",fontSize:"1.1rem",marginBottom:"0.75rem"}}>Father and Son</div>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
            <a href="https://open.spotify.com/track/19slC7k8bsPOAKDjHYLU2W" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Spotify</a>
            <a href="https://music.apple.com/us/album/father-and-son/1440831009?i=1440831195" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Apple Music</a>
            <a href="https://www.youtube.com/watch?v=P6zaCV4niKk" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ YouTube</a>
          </div>
        </div>
      </div>
    </div>

    <div style={{margin:"2rem 0",borderRadius:"12px",overflow:"hidden"}}><iframe style={{borderRadius:"12px",border:"none",width:"100%",height:"152px"}} src="https://open.spotify.com/embed/track/19slC7k8bsPOAKDjHYLU2W?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Father and Son - Spotify"/></div>

    <div style={S.div}/>

    <h2 style={S.h2}>Breathe Again</h2>
    <p style={{color:"#c9a84c",fontSize:"0.9rem",marginBottom:"1rem"}}>KJS (2025)</p>
    <p style={S.p}>Written during a three-year recovery after losing the person who made sense of the world. Not a love song. Not a grief song. A breathing song. The kind you write when a stray dog is watching you from the kitchen doorway and he has opinions about whether you get up in the morning.</p>
    <p style={S.p}>This song is the reason The Thirteenth Chair exists. The novel was part of the same recovery. Both were ways of building a chair when the one you were sitting in broke.</p>

    <div style={{margin:"2rem 0",padding:"2rem",border:"1px solid rgba(201,168,76,0.2)",background:"rgba(201,168,76,0.03)",textAlign:"center"}}>
      <img src="/breathe-again-cover.jpg" alt="Breathe Again — KJS" style={{width:"100%",maxWidth:"300px",marginBottom:"1.5rem",opacity:0.9,display:"block",marginLeft:"auto",marginRight:"auto"}}/>
      <p style={{color:"#c9a84c",fontSize:"1.1rem",letterSpacing:"0.1em",marginBottom:"1rem"}}>▶ BREATHE AGAIN</p>
      <audio controls preload="none" style={{width:"100%",maxWidth:"400px"}}><source src="/breathe-again.mp3" type="audio/mpeg"/></audio>
      <p style={{fontSize:"0.75rem",color:"#5a5347",marginTop:"1rem"}}>Written and performed by KJS · © 2025 Kevin J. Skinner</p>
    </div>

    <div style={S.div}/>
    <div style={S.q}>"A soldier who loses the person who made sense of the world has two choices: sit in the chair or build one. He built one."</div>

    <div style={S.div}/>

    <h2 style={S.h2}>Lean on Me</h2>
    <p style={{color:"#c9a84c",fontSize:"0.9rem",marginBottom:"1rem"}}>Bill Withers (1972) · from the album <em>Still Bill</em></p>
    <p style={S.p}>The last song is not about the soldier or the father or the grief. It is about the people who were there when the chair broke — the ones who didn't ask what happened, just sat with you until you could stand. Bill Withers wrote the simplest song ever written about the hardest thing humans do: asking for help. And offering it.</p>

    <div style={{margin:"2rem 0",padding:"1.5rem",borderLeft:"2px solid rgba(201,168,76,0.4)",background:"rgba(201,168,76,0.02)"}}>
      <p style={{fontSize:"1rem",color:"#c9a84c",lineHeight:1.8}}>To all my friends — thank you for letting me be me. A shoulder in times of need, or just a good laugh. You're forever welcome to share bread at my table.</p>
    </div>

    <div style={{margin:"2rem 0",padding:"2rem",border:"1px solid rgba(201,168,76,0.2)",background:"rgba(201,168,76,0.03)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"1.5rem",flexWrap:"wrap",justifyContent:"center"}}>
        <div style={{width:"120px",height:"120px",background:"linear-gradient(135deg, #1a1208 0%, #3a2a10 50%, #1a1208 100%)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <div style={{color:"#c9a84c",fontSize:"0.7rem",textAlign:"center",letterSpacing:"0.1em",lineHeight:1.6}}>BILL<br/>WITHERS<br/><span style={{fontSize:"0.6rem",color:"#8a7d6b"}}>Still Bill · 1972</span></div>
        </div>
        <div style={{textAlign:"left",flex:1,minWidth:"200px"}}>
          <div style={{color:"#c9a84c",fontSize:"1.1rem",marginBottom:"0.75rem"}}>Lean on Me</div>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
            <a href="https://open.spotify.com/track/3M8FzayQWtkvOhqMn2V4T2" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Spotify</a>
            <a href="https://music.apple.com/us/album/lean-on-me/1440833971?i=1440834232" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Apple Music</a>
            <a href="https://www.youtube.com/watch?v=fOZ-MySzAac" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ YouTube</a>
          </div>
        </div>
      </div>
    </div>

    <div style={{margin:"2rem 0",borderRadius:"12px",overflow:"hidden"}}><iframe style={{borderRadius:"12px",border:"none",width:"100%",height:"152px"}} src="https://open.spotify.com/embed/track/3M8FzayQWtkvOhqMn2V4T2?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Lean on Me - Spotify"/></div>

    <div style={S.div}/>
    <div style={{textAlign:"center",fontStyle:"italic",color:"#8a7d6b",fontSize:"0.9rem"}}>The soundtrack ends. The chair remains. Pull one up.</div>

    <div style={S.div}/>

    <h2 style={{...S.h2,textAlign:"center"}}>Dancing in the Sky</h2>
    <p style={{color:"#c9a84c",fontSize:"0.9rem",marginBottom:"1rem",textAlign:"center"}}>Dani and Lizzy (2015)</p>

    <div style={{margin:"2rem 0",padding:"2rem",borderLeft:"2px solid rgba(201,168,76,0.5)",borderRight:"2px solid rgba(201,168,76,0.5)",background:"rgba(201,168,76,0.03)",textAlign:"center"}}>
      <p style={{fontSize:"0.8rem",color:"#8a7d6b",letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:"1.5rem"}}>Final Dedication</p>
      <p style={{fontSize:"1.05rem",color:"#c9a84c",lineHeight:2}}>To the two women that moulded me to be strong and succeed in any endeavour or challenge. My dear mother, and my wife — departed too early. I know you're both singing and dancing in heaven.</p>
    </div>

    <div style={{margin:"2rem 0",padding:"2rem",border:"1px solid rgba(201,168,76,0.2)",background:"rgba(201,168,76,0.03)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"1.5rem",flexWrap:"wrap",justifyContent:"center"}}>
        <div style={{width:"120px",height:"120px",background:"linear-gradient(135deg, #1a1020 0%, #2a1a30 50%, #1a1020 100%)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <div style={{color:"#c9a84c",fontSize:"0.7rem",textAlign:"center",letterSpacing:"0.1em",lineHeight:1.6}}>DANI AND<br/>LIZZY<br/><span style={{fontSize:"0.6rem",color:"#8a7d6b"}}>2015</span></div>
        </div>
        <div style={{textAlign:"left",flex:1,minWidth:"200px"}}>
          <div style={{color:"#c9a84c",fontSize:"1.1rem",marginBottom:"0.75rem"}}>Dancing in the Sky</div>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
            <a href="https://open.spotify.com/track/4kdl5LATOjf8q4bvubBlBI" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ Spotify</a>
            <a href="https://www.youtube.com/results?search_query=dani+and+lizzy+dancing+in+the+sky" target="_blank" rel="noopener noreferrer" style={{...S.btn,padding:"0.5rem 1.25rem",fontSize:"0.8rem",marginTop:0,textDecoration:"none"}}>▶ YouTube</a>
          </div>
        </div>
      </div>
    </div>

    <div style={{margin:"2rem 0",borderRadius:"12px",overflow:"hidden"}}><iframe style={{borderRadius:"12px",border:"none",width:"100%",height:"152px"}} src="https://open.spotify.com/embed/track/4kdl5LATOjf8q4bvubBlBI?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Dancing in the Sky - Spotify"/></div>

  </div>);

  const Ab=()=>(<div style={cs}><h1 style={S.h1}>THE AUTHOR</h1><div style={{textAlign:"center",margin:"2rem 0"}}><img src="/author-photo.jpg" alt="KJS" style={{width:"100%",maxWidth:"400px",opacity:0.9}}/></div><div style={S.div}/><p style={S.p}>KJS is Scottish, raised across three continents, and has never stayed anywhere long enough to unpack properly. A former British soldier turned international contractor for governments and agencies, he spent two decades in conflict and post-conflict zones.</p><p style={S.p}>He met his wife while working for the Kosovo Special Prosecution Office in the early 2000s. Together and often apart, they worked in some of the most difficult places on earth. Both retired to a paradise island in the Philippines. She passed in 2022 after more than twenty years together.</p><p style={S.p}>He wrote this novel because a soldier who loses the person who made sense of the world has two choices: sit in the chair or build one. He built one.</p><div style={S.div}/><div style={{textAlign:"center"}}><p style={{color:"#c9a84c",fontStyle:"italic"}}>The Thirteenth Chair is his first novel.</p><p style={{color:"#8a7d6b",fontSize:"0.9rem"}}>The Fourteenth Chair — September 11, 2026</p></div></div>);

  const nav=[["home","Home"],["read","Read Ch.1"],["puzzle","Puzzle"],["unlock","Unlock"],["thesis","Thesis"],["groove","Groove"],["music","Music"],["about","Author"]];

  return(<div style={S.app}>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap" rel="stylesheet"/>
    <style>{`*{box-sizing:border-box;margin:0;padding:0}button:hover{opacity:0.85}a:hover{opacity:0.85}input:focus,textarea:focus{border-color:#c9a84c!important}@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}::selection{background:rgba(201,168,76,0.3)}html{scroll-behavior:smooth}`}</style>
    <nav style={S.nav}>{nav.map(([k,l])=><button key={k} style={NB(pg===k)} onClick={()=>go(k)}>{l}</button>)}</nav>
    {pg==="home"&&<Home/>}{pg==="read"&&<Read/>}{pg==="puzzle"&&<Puzz/>}{pg==="unlock"&&<Unlk/>}{pg==="vault"&&<Vlt/>}{pg==="rules"&&<Rul/>}{pg==="thesis"&&<Th/>}{pg==="groove"&&<Gr/>}{pg==="music"&&<Mu/>}{pg==="about"&&<Ab/>}
    <footer style={{textAlign:"center",padding:"2rem",borderTop:"1px solid rgba(212,197,169,0.1)",fontSize:"0.75rem",color:"#5a5347",letterSpacing:"0.1em"}}>
      <div style={{fontStyle:"italic",color:"#8a7d6b",fontSize:"0.9rem",fontFamily:"'Cormorant Garamond',serif",marginBottom:"1.5rem"}}>"Every story has a deeper story behind it. The deeper story has a chair in it."<br/><span style={{fontSize:"0.75rem",color:"#5a5347"}}>— KJS</span></div>
      <div style={{marginBottom:"0.5rem"}}>© 2026 KJS · thethirteenthchair.com</div>
      <a href="mailto:kevinjskinner@aol.com" style={{color:"#8a7d6b",textDecoration:"none",fontSize:"0.7rem"}}>kevinjskinner@aol.com</a>
    </footer>
  </div>);
}
