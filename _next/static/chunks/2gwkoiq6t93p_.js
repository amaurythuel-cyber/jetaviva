(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,76190,e=>{"use strict";var r=e.i(43476),t=e.i(71645);let a="#0B0E13",i="#F4F2ED",n="#C9A96A",s="#3E4C5E",l="#7FA8C9";function o(e){let r=e.replace("#","");return{r:parseInt(r.slice(0,2),16),g:parseInt(r.slice(2,4),16),b:parseInt(r.slice(4,6),16)}}function c(e,r,t){return Math.min(t,Math.max(r,e))}function m(e){let r=(0,t.useCallback)(r=>{let t=window.matchMedia(e);return t.addEventListener("change",r),()=>t.removeEventListener("change",r)},[e]);return(0,t.useSyncExternalStore)(r,()=>window.matchMedia(e).matches,()=>!1)}function v(){return m("(prefers-reduced-motion: reduce)")}function d(){let e=(0,t.useRef)(null),a=(0,t.useRef)(null),i=m("(hover: hover) and (pointer: fine)");return((0,t.useEffect)(()=>{if(!i)return;let r=window.innerWidth/2,t=window.innerHeight/2,n=r,s=t,l=0,o=r=>{n=r.clientX,s=r.clientY,e.current&&(e.current.style.transform="translate3d("+n+"px,"+s+"px,0)")},c=()=>{r+=(n-r)*.16,t+=(s-t)*.16,a.current&&(a.current.style.transform="translate3d("+r+"px,"+t+"px,0)"),l=requestAnimationFrame(c)};return window.addEventListener("mousemove",o),l=requestAnimationFrame(c),()=>{window.removeEventListener("mousemove",o),cancelAnimationFrame(l)}},[i]),i)?(0,r.jsxs)("div",{className:"jv-cursor","aria-hidden":"true",children:[(0,r.jsx)("div",{className:"jv-cursor-dot",ref:e}),(0,r.jsx)("div",{className:"jv-cursor-ring",ref:a})]}):(0,r.jsx)("div",{className:"jv-cursor-noop"})}function p(){return(0,r.jsx)("div",{className:"jv-grain","aria-hidden":"true",children:(0,r.jsx)("svg",{width:"0",height:"0",children:(0,r.jsxs)("filter",{id:"jvGrainFilter",children:[(0,r.jsx)("feTurbulence",{type:"fractalNoise",baseFrequency:"0.82",numOctaves:"2",stitchTiles:"stitch"}),(0,r.jsx)("feColorMatrix",{type:"saturate",values:"0"})]})})})}function j({progress:e}){return(0,r.jsx)("div",{className:"jv-progress","aria-hidden":"true",children:(0,r.jsx)("div",{className:"jv-progress-fill",style:{transform:"scaleX("+e+")"}})})}function u({children:e,onClick:a,href:i,variant:n}){let s=(0,t.useRef)(null),l=(0,t.useCallback)(e=>{let r=s.current;if(!r)return;let t=r.getBoundingClientRect(),a=e.clientX-(t.left+t.width/2),i=e.clientY-(t.top+t.height/2);r.style.transition="transform 60ms linear",r.style.transform="translate("+.35*a+"px, "+.35*i+"px)"},[]),o=(0,t.useCallback)(()=>{let e=s.current;e&&(e.style.transition="transform 500ms cubic-bezier(0.16, 1, 0.3, 1)",e.style.transform="translate(0px, 0px)")},[]),c="jv-magnetic"+(n?" jv-magnetic--"+n:"");return i?(0,r.jsx)("a",{ref:s,href:i,className:c,onMouseMove:l,onMouseLeave:o,onClick:a,children:(0,r.jsx)("span",{children:e})}):(0,r.jsx)("button",{ref:s,type:"button",className:c,onMouseMove:l,onMouseLeave:o,onClick:a,children:(0,r.jsx)("span",{children:e})})}function h({children:e,variant:a,delay:i,as:n,className:s}){let l=(0,t.useRef)(null),[o,c]=(0,t.useState)(!1),m=v();(0,t.useEffect)(()=>{if(m)return;let e=l.current;if(!e)return;let r=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(c(!0),r.unobserve(e.target))})},{threshold:.2});return r.observe(e),()=>r.disconnect()},[m]);let d="jv-reveal jv-reveal--"+(a||"rise")+(o||m?" is-visible":"")+(s?" "+s:"");return(0,r.jsx)(n||"div",{ref:l,className:d,style:{transitionDelay:(i||0)+"ms"},children:e})}function f(){return(0,r.jsxs)("svg",{className:"jv-blueprint",viewBox:"0 0 900 320",xmlns:"http://www.w3.org/2000/svg",role:"img","aria-label":"Silhouette technique d'un jet d'affaires, vue de profil, cotée",children:[(0,r.jsxs)("g",{fill:"none",stroke:n,strokeWidth:"1.1",opacity:"0.9",children:[(0,r.jsx)("path",{d:"M 842 158 C 820 134 762 122 654 120 L 262 120 C 202 121 160 128 130 146 L 116 156 L 116 162 L 130 174 C 160 191 202 197 262 198 L 654 198 C 762 196 820 184 842 160 Z"}),(0,r.jsx)("path",{d:"M 182 120 L 236 40 L 260 120"}),(0,r.jsx)("path",{d:"M 144 148 L 96 142 L 100 156 L 144 158",opacity:"0.55"}),(0,r.jsx)("path",{d:"M 556 196 L 486 246 L 432 246 L 498 196",opacity:"0.7"}),(0,r.jsx)("ellipse",{cx:"318",cy:"204",rx:"52",ry:"12",opacity:"0.55"}),(0,r.jsx)("line",{x1:"318",y1:"204",x2:"318",y2:"198",opacity:"0.4"}),(0,r.jsx)("path",{d:"M 754 128 Q 776 134 788 144",opacity:"0.65"})]}),(0,r.jsxs)("g",{fill:n,opacity:"0.55",children:[(0,r.jsx)("circle",{cx:"300",cy:"152",r:"4.2"}),(0,r.jsx)("circle",{cx:"352",cy:"152",r:"4.2"}),(0,r.jsx)("circle",{cx:"404",cy:"152",r:"4.2"}),(0,r.jsx)("circle",{cx:"456",cy:"152",r:"4.2"}),(0,r.jsx)("circle",{cx:"508",cy:"152",r:"4.2"}),(0,r.jsx)("circle",{cx:"560",cy:"152",r:"4.2"}),(0,r.jsx)("circle",{cx:"612",cy:"152",r:"4.2"})]}),(0,r.jsxs)("g",{stroke:l,strokeWidth:"0.8",opacity:"0.5",children:[(0,r.jsx)("line",{x1:"116",y1:"256",x2:"842",y2:"256"}),(0,r.jsx)("line",{x1:"116",y1:"249",x2:"116",y2:"263"}),(0,r.jsx)("line",{x1:"842",y1:"249",x2:"842",y2:"263"})]}),(0,r.jsx)("text",{x:"479",y:"280",textAnchor:"middle",className:"jv-blueprint-label",children:"23.4 M · 6-8 PASSAGERS"}),(0,r.jsx)("text",{x:"792",y:"34",textAnchor:"end",className:"jv-blueprint-label",children:"F-HJVA"}),(0,r.jsx)("text",{x:"792",y:"52",textAnchor:"end",className:"jv-blueprint-label jv-blueprint-label--dim",children:"43.6584° N · 7.2159° E"}),(0,r.jsx)("text",{x:"116",y:"34",className:"jv-blueprint-label",children:"FL410"}),(0,r.jsx)("text",{x:"116",y:"52",className:"jv-blueprint-label jv-blueprint-label--dim",children:"MACH 0.74"})]})}function g(){let a=(0,t.useRef)(null);return(0,t.useEffect)(()=>{let r,t=0,i=!1;return(async()=>{let n=await e.A(21442);if(i||!a.current)return;let s=a.current.clientWidth,l=a.current.clientHeight,o=new n.Scene,c=new n.PerspectiveCamera(55,s/l,.1,100);c.position.z=8,(r=new n.WebGLRenderer({alpha:!0,antialias:!0})).setPixelRatio(Math.min(window.devicePixelRatio,2)),r.setSize(s,l),a.current.appendChild(r.domElement);let m=new Float32Array(1020);for(let e=0;e<340;e+=1)m[3*e]=(Math.random()-.5)*18,m[3*e+1]=(Math.random()-.5)*10,m[3*e+2]=(Math.random()-.5)*10;let v=new n.BufferGeometry;v.setAttribute("position",new n.BufferAttribute(m,3));let d=new n.PointsMaterial({color:0x9fb4c9,size:.028,transparent:!0,opacity:.55}),p=new n.Points(v,d);o.add(p);let j=()=>{if(!a.current)return;let e=a.current.clientWidth,t=a.current.clientHeight;c.aspect=e/t,c.updateProjectionMatrix(),r.setSize(e,t)};window.addEventListener("resize",j);let u=!0,h=()=>{u&&(p.rotation.y+=35e-5,p.rotation.x+=12e-5,r.render(o,c),t=requestAnimationFrame(h))};h();let f=new IntersectionObserver(e=>{e.forEach(e=>{(u=e.isIntersecting)?(cancelAnimationFrame(t),h()):cancelAnimationFrame(t)})},{threshold:0});return a.current&&f.observe(a.current),()=>{window.removeEventListener("resize",j),f.disconnect()}})(),()=>{i=!0,cancelAnimationFrame(t),r&&(r.dispose(),r.domElement&&r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement))}},[]),(0,r.jsx)("div",{className:"jv-particles",ref:a,"aria-hidden":"true"})}function x({scrolled:e}){let a=(0,t.useCallback)(e=>{e.preventDefault();let r=document.getElementById("demande");r&&r.scrollIntoView({behavior:"smooth",block:"start"})},[]);return(0,r.jsx)("header",{className:"jv-nav"+(e?" is-scrolled":""),children:(0,r.jsxs)("div",{className:"jv-nav-inner",children:[(0,r.jsx)("div",{className:"jv-nav-mark",children:"JETAVIVA"}),(0,r.jsxs)("div",{className:"jv-nav-status",children:[(0,r.jsx)("span",{className:"jv-pip","aria-hidden":"true"}),(0,r.jsx)("span",{children:"Opérations ouvertes · Réponse < 2 h"})]}),(0,r.jsx)(u,{href:"#demande",onClick:a,variant:"nav",children:"Demander un vol"})]})})}function b(){let[e,a]=(0,t.useState)(!1),i=v();(0,t.useEffect)(()=>{let e=requestAnimationFrame(()=>a(!0));return()=>cancelAnimationFrame(e)},[]);let n=(0,t.useCallback)(e=>{e.preventDefault();let r=document.getElementById("demande");r&&r.scrollIntoView({behavior:"smooth",block:"start"})},[]);return(0,r.jsxs)("section",{className:"jv-hero"+(e||i?" is-in":""),id:"hero",children:[(0,r.jsxs)("div",{className:"jv-hero-atmosphere",children:[(0,r.jsx)(g,{}),(0,r.jsx)(f,{})]}),(0,r.jsx)("div",{className:"jv-hero-veil"}),(0,r.jsxs)("div",{className:"jv-hero-content",children:[(0,r.jsx)("div",{className:"jv-eyebrow jv-hero-eyebrow",children:"Affrètement privé · Jets légers & midsize"}),(0,r.jsxs)("h1",{className:"jv-hero-title",children:[(0,r.jsx)("span",{className:"jv-hero-line-wrap",children:(0,r.jsx)("span",{className:"jv-hero-line",style:{transitionDelay:"0ms"},children:"Le ciel,"})}),(0,r.jsx)("span",{className:"jv-hero-line-wrap",children:(0,r.jsx)("span",{className:"jv-hero-line",style:{transitionDelay:"90ms"},children:"à votre heure."})})]}),(0,r.jsx)("p",{className:"jv-hero-sub",children:"Affrètement privé · Nice — Paris — Genève — toute l’Europe"}),(0,r.jsx)(u,{onClick:n,variant:"hero",children:"Demander un vol"})]}),(0,r.jsx)("div",{className:"jv-hero-scrolldown","aria-hidden":"true",children:(0,r.jsx)("span",{})})]})}let y=["NICE → GENÈVE 0H55","PARIS → LONDRES 1H10","NICE → IBIZA 1H25","PARIS → MILAN 1H05","NICE → LONDRES 1H35","PARIS → GENÈVE 0H50","NICE → COURCHEVEL 0H35"];function w(){let e=y.join("  ·  ");return(0,r.jsx)("div",{className:"jv-ticker","aria-label":"Destinations et temps de vol indicatifs",children:(0,r.jsxs)("div",{className:"jv-ticker-track",children:[(0,r.jsxs)("span",{className:"jv-ticker-item",children:[e,"  ·  "]}),(0,r.jsxs)("span",{className:"jv-ticker-item",children:[e,"  ·  "]})]})})}let N=[{time:"09:00",label:"La demande",copy:"Un appel, un message. Départ souhaité, nombre de passagers, destination. Notre équipe confirme la disponibilité en moins de deux heures.",meta:"LFMN · NICE CÔTE D'AZUR"},{time:"12:00",label:"Le décollage",copy:"L'appareil est sur le tarmac, l'équipage à bord. Roulage, autorisation, poussée. Niveau de croisière atteint vingt-deux minutes après la mise en route.",meta:"FL410 · MACH 0.74"},{time:"14:45",label:"L'arrivée",copy:"Piste, puis tarmac privé. Un véhicule attend au pied de la passerelle. Quinze minutes d'avance sur une réunion prévue à 15h00.",meta:"LFPB · PARIS LE BOURGET"}];function k(){let e,l,m,d=(0,t.useRef)(null),p=(0,t.useRef)(null),j=(0,t.useRef)(1),[u,h]=(0,t.useState)(0),[f,g]=(0,t.useState)(1),[x,b]=(0,t.useState)(null),y=v();(0,t.useEffect)(()=>{if(p.current){let e=p.current.getTotalLength();j.current=e,g(e)}},[]),(0,t.useEffect)(()=>{let e=!1,r=()=>{e||(e=!0,requestAnimationFrame(()=>{let r=d.current;if(r){let e=r.getBoundingClientRect(),t=e.height-window.innerHeight,a=-e.top,i=t>0?c(a/t,0,1):0;h(i),p.current&&b(p.current.getPointAtLength(j.current*i))}e=!1}))};return r(),window.addEventListener("scroll",r,{passive:!0}),()=>window.removeEventListener("scroll",r)},[]);let w=Math.min(N.length-1,Math.floor(u*N.length)),k=y?a:(e=o(a),l=o("#141B24"),m=Math.round(e.r+(l.r-e.r)*u),"rgb("+m+", "+Math.round(e.g+(l.g-e.g)*u)+", "+Math.round(e.b+(l.b-e.b)*u)+")");return(0,r.jsx)("section",{className:"jv-narrative",ref:d,style:{backgroundColor:k},children:(0,r.jsxs)("div",{className:"jv-narrative-sticky",children:[(0,r.jsx)("div",{className:"jv-narrative-eyebrow jv-eyebrow",children:"Un vol, trois instants"}),(0,r.jsxs)("div",{className:"jv-narrative-grid",children:[(0,r.jsxs)("div",{className:"jv-narrative-text",children:[(0,r.jsx)("div",{className:"jv-narrative-time",children:N[w].time}),(0,r.jsx)("div",{className:"jv-narrative-label",children:N[w].label}),(0,r.jsx)("p",{className:"jv-narrative-copy",children:N[w].copy}),(0,r.jsx)("div",{className:"jv-narrative-meta",children:N[w].meta})]}),(0,r.jsx)("div",{className:"jv-narrative-visual",children:(0,r.jsxs)("svg",{viewBox:"0 0 800 260",className:"jv-narrative-svg","aria-hidden":"true",children:[(0,r.jsx)("path",{ref:p,d:"M 60 210 C 220 210 240 60 400 60 C 560 60 580 210 740 210",fill:"none",stroke:s,strokeWidth:"1",opacity:"0.4"}),(0,r.jsx)("path",{d:"M 60 210 C 220 210 240 60 400 60 C 560 60 580 210 740 210",fill:"none",stroke:n,strokeWidth:"1.6",strokeDasharray:f,strokeDashoffset:y?0:f*(1-u)}),(0,r.jsx)("circle",{cx:"60",cy:"210",r:"4",fill:i,opacity:"0.7"}),(0,r.jsx)("circle",{cx:"740",cy:"210",r:"4",fill:i,opacity:"0.7"}),x?(0,r.jsx)("circle",{cx:x.x,cy:x.y,r:"5.5",fill:n}):null,(0,r.jsx)("text",{x:"60",y:"234",className:"jv-narrative-svg-label",children:"NICE"}),(0,r.jsx)("text",{x:"740",y:"234",textAnchor:"end",className:"jv-narrative-svg-label",children:"PARIS"}),(0,r.jsx)("text",{x:"400",y:"42",textAnchor:"middle",className:"jv-narrative-svg-label jv-narrative-svg-label--dim",children:"FL410"})]})})]}),(0,r.jsx)("div",{className:"jv-narrative-index",children:N.map((e,t)=>(0,r.jsx)("span",{className:"jv-narrative-dot"+(t===w?" is-active":"")},e.time))})]})})}let z=[{category:"Léger",passengers:"6 – 8",range:"3 h de vol",mission:"Nice → Genève → Londres dans la même journée",example:"Catégorie type Phenom 300",image:"https://images.unsplash.com/photo-1684838200815-36eef38f353c?w=1920&q=80"},{category:"Midsize",passengers:"8 – 10",range:"4 h 30 de vol",mission:"Paris → Ibiza avec bagages complets, sans escale",example:"Catégorie type Citation XLS",image:"https://images.unsplash.com/photo-1758012391411-c0e0eb863c12?w=1920&q=80"}];function E({row:e,index:a}){let[i,n]=(0,t.useState)(!1);return(0,r.jsx)(h,{variant:"clip",delay:90*a,as:"div",className:"jv-fleet-row-wrap",children:(0,r.jsxs)("div",{className:"jv-fleet-row",onMouseEnter:()=>n(!0),onMouseLeave:()=>n(!1),children:[(0,r.jsxs)("div",{className:"jv-fleet-cell jv-fleet-cell--category",children:[(0,r.jsxs)("span",{className:"jv-fleet-index",children:["0",a+1]}),e.category]}),(0,r.jsx)("div",{className:"jv-fleet-cell",children:e.passengers}),(0,r.jsx)("div",{className:"jv-fleet-cell",children:e.range}),(0,r.jsx)("div",{className:"jv-fleet-cell jv-fleet-cell--mission",children:e.mission}),(0,r.jsx)("div",{className:"jv-fleet-cell jv-fleet-cell--example",children:e.example}),(0,r.jsx)("div",{className:"jv-fleet-image"+(i?" is-visible":""),children:(0,r.jsx)("img",{src:e.image,alt:"",loading:"lazy",width:"190",height:"120"})})]})})}function C(){return(0,r.jsxs)("section",{className:"jv-fleet",id:"flotte",children:[(0,r.jsxs)("div",{className:"jv-section-head",children:[(0,r.jsx)("div",{className:"jv-eyebrow",children:"La flotte"}),(0,r.jsx)("h2",{className:"jv-h2",children:"Deux catégories, une seule exigence."})]}),(0,r.jsxs)("div",{className:"jv-fleet-table",children:[(0,r.jsxs)("div",{className:"jv-fleet-header",children:[(0,r.jsx)("div",{className:"jv-fleet-cell jv-fleet-cell--category",children:"Catégorie"}),(0,r.jsx)("div",{className:"jv-fleet-cell",children:"Passagers"}),(0,r.jsx)("div",{className:"jv-fleet-cell",children:"Autonomie"}),(0,r.jsx)("div",{className:"jv-fleet-cell jv-fleet-cell--mission",children:"Exemple de mission"}),(0,r.jsx)("div",{className:"jv-fleet-cell jv-fleet-cell--example",children:"Référence"})]}),z.map((e,t)=>(0,r.jsx)(E,{row:e,index:t},e.category))]})]})}let L=[{route:"NICE → GENÈVE",date:"JEU. 16 JUIL",price:"DÈS 2 900 €"},{route:"PARIS → IBIZA",date:"VEN. 24 JUIL",price:"DÈS 4 100 €"},{route:"NICE → LONDRES",date:"DIM. 26 JUIL",price:"DÈS 3 600 €"}];function A(){return(0,r.jsxs)("section",{className:"jv-emptylegs",children:[(0,r.jsxs)("div",{className:"jv-section-head jv-section-head--light",children:[(0,r.jsx)("div",{className:"jv-eyebrow",children:"Empty legs"}),(0,r.jsx)("h2",{className:"jv-h2",children:"Vols de repositionnement, à prix réduit."})]}),(0,r.jsx)("div",{className:"jv-emptylegs-list",children:L.map((e,t)=>(0,r.jsxs)(h,{variant:"mono",delay:100*t,as:"div",className:"jv-emptylegs-row",children:[(0,r.jsx)("span",{className:"jv-emptylegs-route",children:e.route}),(0,r.jsx)("span",{className:"jv-emptylegs-date",children:e.date}),(0,r.jsx)("span",{className:"jv-emptylegs-price",children:e.price}),(0,r.jsx)("a",{href:"#demande",className:"jv-emptylegs-cta",children:"Réserver ce vol →"})]},e.route))})]})}let M=[{label:"Sécurité",text:"Chaque vol est opéré par un transporteur certifié AOC, sélectionné après audit de sa flotte, de son équipage et de son historique. Nous n'exploitons aucun appareil : nous choisissons celui qui convient."},{label:"Discrétion",text:"Aucune mention de vos déplacements en dehors des personnes qui les organisent. Accès tarmac privé, embarquement sans file, dossiers passagers effacés à la clôture du vol."},{label:"Service",text:"Un interlocuteur unique, du premier appel à l'atterrissage. Restauration, transport au sol et demandes particulières sont traitées avant le décollage, jamais pendant."}];function I(){return(0,r.jsx)("section",{className:"jv-engagements",children:(0,r.jsxs)("div",{className:"jv-engagements-inner",children:[(0,r.jsx)("div",{className:"jv-eyebrow",children:"Engagements"}),M.map((e,t)=>(0,r.jsxs)(h,{variant:"rise",delay:120*t,as:"div",className:"jv-engagement",children:[(0,r.jsx)("h3",{className:"jv-engagement-label",children:e.label}),(0,r.jsx)("p",{className:"jv-engagement-text",children:e.text})]},e.label))]})})}let S={depart:"",arrivee:"",date:"",passagers:"",contact:""};function q(){let[e,a]=(0,t.useState)(S),[i,n]=(0,t.useState)(!1),[s,l]=(0,t.useState)(!1),o=e=>r=>{a(t=>Object.assign({},t,{[e]:r.target.value}))};return i?(0,r.jsx)("section",{className:"jv-request",id:"demande",children:(0,r.jsxs)("div",{className:"jv-request-inner",children:[(0,r.jsx)("div",{className:"jv-eyebrow",children:"Demande de vol"}),(0,r.jsx)("p",{className:"jv-request-confirm",children:"Votre demande a été transmise. Notre équipe vous recontacte sous deux heures, au plus tard."})]})}):(0,r.jsx)("section",{className:"jv-request",id:"demande",children:(0,r.jsxs)("div",{className:"jv-request-inner",children:[(0,r.jsx)("div",{className:"jv-eyebrow",children:"Demande de vol"}),(0,r.jsx)("h2",{className:"jv-h2",children:"Décollage possible sous trois heures."}),(0,r.jsxs)("div",{className:"jv-request-grid",children:[(0,r.jsxs)("div",{className:"jv-field",children:[(0,r.jsx)("label",{className:"jv-field-label",htmlFor:"jv-depart",children:"Départ"}),(0,r.jsx)("input",{id:"jv-depart",className:"jv-field-input",type:"text",placeholder:"Nice, LFMN",value:e.depart,onChange:o("depart")})]}),(0,r.jsxs)("div",{className:"jv-field",children:[(0,r.jsx)("label",{className:"jv-field-label",htmlFor:"jv-arrivee",children:"Arrivée"}),(0,r.jsx)("input",{id:"jv-arrivee",className:"jv-field-input",type:"text",placeholder:"Paris, LFPB",value:e.arrivee,onChange:o("arrivee")})]}),(0,r.jsxs)("div",{className:"jv-field",children:[(0,r.jsx)("label",{className:"jv-field-label",htmlFor:"jv-date",children:"Date"}),(0,r.jsx)("input",{id:"jv-date",className:"jv-field-input",type:"date",value:e.date,onChange:o("date")})]}),(0,r.jsxs)("div",{className:"jv-field",children:[(0,r.jsx)("label",{className:"jv-field-label",htmlFor:"jv-passagers",children:"Passagers"}),(0,r.jsx)("input",{id:"jv-passagers",className:"jv-field-input",type:"number",min:"1",max:"19",placeholder:"4",value:e.passagers,onChange:o("passagers")})]}),(0,r.jsxs)("div",{className:"jv-field jv-field--wide",children:[(0,r.jsx)("label",{className:"jv-field-label",htmlFor:"jv-contact",children:"Contact"}),(0,r.jsx)("input",{id:"jv-contact",className:"jv-field-input",type:"text",placeholder:"Nom, e-mail ou téléphone",value:e.contact,onChange:o("contact")})]})]}),s?(0,r.jsx)("p",{className:"jv-request-error",children:"Départ, arrivée, date et contact sont nécessaires pour confirmer une disponibilité."}):null,(0,r.jsx)(u,{onClick:()=>{e.depart&&e.arrivee&&e.date&&e.contact?(l(!1),n(!0)):l(!0)},variant:"request",children:"Envoyer la demande"})]})})}function R(){return(0,r.jsx)("footer",{className:"jv-colophon",children:(0,r.jsxs)("div",{className:"jv-colophon-inner",children:[(0,r.jsx)("div",{className:"jv-colophon-mark",children:"JETAVIVA"}),(0,r.jsxs)("div",{className:"jv-colophon-info",children:[(0,r.jsx)("p",{children:"Jetaviva ne possède ni n’exploite d’aéronefs. Chaque vol est opéré par un transporteur tiers certifié AOC."}),(0,r.jsx)("p",{children:"+33 4 93 00 00 00 · operations@jetaviva.fr"})]}),(0,r.jsx)("div",{className:"jv-colophon-micro",children:"JETAVIVA · OPÉRATIONS 24/7 · LFMN"})]})})}let F=`
  .jv-root {
    --jv-ground: ${a};
    --jv-ink: ${i};
    --jv-accent: ${n};
    --jv-secondary: ${s};
    --jv-signal: ${l};
    --jv-status: #5F9E75;
    background: var(--jv-ground);
    color: var(--jv-ink);
    font-family: var(--font-body), -apple-system, sans-serif;
    position: relative;
    cursor: none;
  }

  @media (hover: none), (pointer: coarse) {
    .jv-root { cursor: auto; }
  }

  .jv-root ::selection {
    background: var(--jv-accent);
    color: var(--jv-ground);
  }

  .jv-root {
    scrollbar-width: thin;
    scrollbar-color: var(--jv-accent) var(--jv-ground);
  }
  .jv-root::-webkit-scrollbar { width: 10px; }
  .jv-root::-webkit-scrollbar-track { background: var(--jv-ground); }
  .jv-root::-webkit-scrollbar-thumb { background: rgba(201,169,106,0.5); border: 2px solid var(--jv-ground); border-radius: 0; }

  .jv-eyebrow {
    font-family: var(--font-mono), monospace;
    font-size: clamp(0.6875rem, 0.8vw, 0.75rem);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--jv-accent);
  }

  .jv-h2 {
    font-family: var(--font-display), Georgia, serif;
    font-weight: 400;
    font-size: clamp(2rem, 4.2vw, 3.5rem);
    letter-spacing: -0.02em;
    line-height: 1.05;
    margin: 0.6em 0 0;
    max-width: 20ch;
    text-wrap: balance;
  }

  .jv-grain {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 60;
    opacity: 0.05;
  }
  .jv-grain::after {
    content: "";
    position: absolute;
    inset: -20%;
    filter: url(#jvGrainFilter);
  }

  .jv-progress {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: rgba(244,242,237,0.08);
    z-index: 70;
  }
  .jv-progress-fill {
    height: 100%;
    width: 100%;
    background: var(--jv-accent);
    transform-origin: left;
    transform: scaleX(0);
  }

  .jv-cursor { position: fixed; inset: 0; pointer-events: none; z-index: 80; }
  .jv-cursor-dot, .jv-cursor-ring {
    position: fixed;
    top: 0;
    left: 0;
    border-radius: 50%;
    pointer-events: none;
    will-change: transform;
  }
  .jv-cursor-dot {
    width: 5px;
    height: 5px;
    margin-left: -2.5px;
    margin-top: -2.5px;
    background: var(--jv-accent);
  }
  .jv-cursor-ring {
    width: 30px;
    height: 30px;
    margin-left: -15px;
    margin-top: -15px;
    border: 1px solid rgba(201,169,106,0.5);
  }

  .jv-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    padding: clamp(0.75rem, 1.4vw, 1.1rem) clamp(1.25rem, 3vw, 2.5rem);
    transition: background-color 400ms cubic-bezier(0.33,1,0.68,1), border-color 400ms cubic-bezier(0.33,1,0.68,1), backdrop-filter 400ms;
    border-bottom: 1px solid transparent;
  }
  .jv-nav.is-scrolled {
    background: rgba(11,14,19,0.82);
    backdrop-filter: blur(10px);
    border-bottom-color: rgba(244,242,237,0.1);
  }
  .jv-nav-inner {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  .jv-nav-mark {
    font-family: var(--font-mono), monospace;
    font-size: 0.8125rem;
    letter-spacing: 0.16em;
    color: var(--jv-ink);
  }
  .jv-nav-status {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.06em;
    color: rgba(244,242,237,0.6);
    justify-content: center;
    white-space: nowrap;
  }
  .jv-pip {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--jv-status);
    box-shadow: 0 0 0 0 rgba(95,158,117,0.7);
    animation: jvPipPulse 2.4s cubic-bezier(0.33,1,0.68,1) infinite;
    flex-shrink: 0;
  }
  @keyframes jvPipPulse {
    0% { box-shadow: 0 0 0 0 rgba(95,158,117,0.55); }
    70% { box-shadow: 0 0 0 7px rgba(95,158,117,0); }
    100% { box-shadow: 0 0 0 0 rgba(95,158,117,0); }
  }
  .jv-nav-inner > .jv-magnetic { justify-self: end; }

  @media (max-width: 640px) {
    .jv-nav-status { display: none; }
    .jv-nav-inner { grid-template-columns: 1fr auto; }
  }

  .jv-magnetic {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--jv-ground);
    background: var(--jv-accent);
    border: none;
    padding: 0.7em 1.4em;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: filter 200ms ease-out;
  }
  .jv-magnetic:hover { filter: brightness(1.1); }
  .jv-magnetic:focus-visible {
    outline: 2px solid var(--jv-signal);
    outline-offset: 2px;
  }
  .jv-magnetic--hero {
    font-size: 0.8125rem;
    padding: 1em 2em;
  }
  .jv-magnetic--request { margin-top: 2.5rem; }

  .jv-hero {
    position: relative;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
  }
  .jv-hero-atmosphere {
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  .jv-particles {
    position: absolute;
    inset: 0;
  }
  .jv-blueprint {
    position: absolute;
    right: -6%;
    top: 50%;
    transform: translateY(-50%);
    width: min(64vw, 900px);
    height: auto;
    opacity: 0.85;
  }
  .jv-blueprint-label {
    font-family: var(--font-mono), monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    fill: var(--jv-accent);
  }
  .jv-blueprint-label--dim { fill: rgba(201,169,106,0.55); }

  .jv-hero-veil {
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, rgba(11,14,19,0.98) 32%, rgba(11,14,19,0.72) 56%, rgba(11,14,19,0.35) 100%);
    z-index: 1;
  }

  .jv-hero-content {
    position: relative;
    z-index: 2;
    padding: 0 clamp(1.25rem, 6vw, 6rem);
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
  }

  .jv-hero-eyebrow {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 600ms cubic-bezier(0.16,1,0.3,1), transform 600ms cubic-bezier(0.16,1,0.3,1);
  }
  .jv-hero.is-in .jv-hero-eyebrow {
    opacity: 1;
    transform: translateY(0);
  }

  .jv-hero-title {
    margin: 0.75rem 0 1.25rem;
    font-family: var(--font-display), Georgia, serif;
    font-weight: 400;
    font-style: italic;
    font-size: clamp(2.75rem, 8vw, 7.5rem);
    line-height: 0.95;
    letter-spacing: -0.04em;
  }
  .jv-hero-line-wrap {
    display: block;
    overflow: hidden;
  }
  .jv-hero-line {
    display: block;
    clip-path: inset(0 100% 0 0);
    transform: translateY(6%);
    transition: clip-path 780ms cubic-bezier(0.16,1,0.3,1), transform 780ms cubic-bezier(0.16,1,0.3,1);
  }
  .jv-hero.is-in .jv-hero-line {
    clip-path: inset(0 0 0 0);
    transform: translateY(0);
  }

  .jv-hero-sub {
    font-family: var(--font-mono), monospace;
    font-size: clamp(0.8125rem, 1vw, 0.9375rem);
    letter-spacing: 0.04em;
    color: rgba(244,242,237,0.72);
    margin: 0 0 2.25rem;
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 600ms cubic-bezier(0.16,1,0.3,1) 320ms, transform 600ms cubic-bezier(0.16,1,0.3,1) 320ms;
  }
  .jv-hero.is-in .jv-hero-sub {
    opacity: 1;
    transform: translateY(0);
  }

  .jv-hero .jv-magnetic--hero {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 600ms cubic-bezier(0.16,1,0.3,1) 480ms, transform 600ms cubic-bezier(0.16,1,0.3,1) 480ms, filter 200ms ease-out;
  }
  .jv-hero.is-in .jv-magnetic--hero {
    opacity: 1;
    transform: translateY(0);
  }

  .jv-hero-scrolldown {
    position: absolute;
    bottom: clamp(1.5rem, 4vh, 3rem);
    left: clamp(1.25rem, 6vw, 6rem);
    z-index: 2;
    width: 1px;
    height: 46px;
    background: rgba(244,242,237,0.18);
    overflow: hidden;
  }
  .jv-hero-scrolldown span {
    display: block;
    width: 100%;
    height: 40%;
    background: var(--jv-accent);
    animation: jvScrollDown 2.4s cubic-bezier(0.65,0,0.35,1) infinite;
  }
  @keyframes jvScrollDown {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(250%); }
  }

  .jv-ticker {
    border-top: 1px solid rgba(244,242,237,0.1);
    border-bottom: 1px solid rgba(244,242,237,0.1);
    overflow: hidden;
    padding: 0.9rem 0;
    background: var(--jv-ground);
    position: relative;
    z-index: 2;
  }
  .jv-ticker-track {
    display: flex;
    width: max-content;
    animation: jvTicker 42s linear infinite;
  }
  .jv-ticker:hover .jv-ticker-track { animation-play-state: paused; }
  .jv-ticker-item {
    font-family: var(--font-mono), monospace;
    font-size: clamp(0.75rem, 1vw, 0.875rem);
    letter-spacing: 0.06em;
    color: rgba(244,242,237,0.55);
    white-space: nowrap;
  }
  @keyframes jvTicker {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  .jv-narrative {
    position: relative;
    height: 320vh;
  }
  .jv-narrative-sticky {
    position: sticky;
    top: 0;
    height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: clamp(1.25rem, 6vw, 6rem);
    max-width: 1500px;
    margin: 0 auto;
  }
  .jv-narrative-eyebrow { margin-bottom: 1.5rem; }
  .jv-narrative-grid {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: clamp(2rem, 6vw, 5rem);
    align-items: center;
  }
  .jv-narrative-time {
    font-family: var(--font-mono), monospace;
    font-size: clamp(2.5rem, 5.5vw, 4.5rem);
    color: var(--jv-accent);
    letter-spacing: -0.02em;
  }
  .jv-narrative-label {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.75rem, 3vw, 2.75rem);
    margin: 0.25rem 0 1.25rem;
  }
  .jv-narrative-copy {
    max-width: 46ch;
    font-size: clamp(1rem, 1.1vw, 1.125rem);
    line-height: 1.7;
    color: rgba(244,242,237,0.78);
    margin: 0 0 1.5rem;
  }
  .jv-narrative-meta {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: var(--jv-signal);
  }
  .jv-narrative-svg { width: 100%; height: auto; }
  .jv-narrative-svg-label {
    font-family: var(--font-mono), monospace;
    font-size: 12px;
    letter-spacing: 0.08em;
    fill: rgba(244,242,237,0.55);
  }
  .jv-narrative-svg-label--dim { fill: rgba(201,169,106,0.6); }
  .jv-narrative-index {
    display: flex;
    gap: 0.5rem;
    margin-top: clamp(2rem, 5vh, 3rem);
  }
  .jv-narrative-dot {
    width: 22px;
    height: 2px;
    background: rgba(244,242,237,0.2);
    transition: background 300ms ease-out;
  }
  .jv-narrative-dot.is-active { background: var(--jv-accent); }

  @media (max-width: 860px) {
    .jv-narrative { height: 340vh; }
    .jv-narrative-grid { grid-template-columns: 1fr; }
    .jv-narrative-visual { order: -1; }
  }

  .jv-section-head {
    padding: clamp(4rem, 10vh, 7rem) clamp(1.25rem, 6vw, 6rem) 0;
    max-width: 1500px;
    margin: 0 auto;
  }
  .jv-section-head--light .jv-h2 { color: var(--jv-ink); }

  .jv-fleet {
    padding-bottom: clamp(4rem, 10vh, 7rem);
    position: relative;
    z-index: 2;
    background: var(--jv-ground);
  }
  .jv-fleet-table {
    max-width: 1500px;
    margin: clamp(2.5rem, 6vh, 4rem) auto 0;
    padding: 0 clamp(1.25rem, 6vw, 6rem);
  }
  .jv-fleet-header, .jv-fleet-row {
    display: grid;
    grid-template-columns: 1.1fr 0.8fr 1fr 2fr 1.4fr;
    gap: 1.5rem;
    align-items: center;
    padding: 1.4rem 0;
  }
  .jv-fleet-header {
    border-bottom: 1px solid rgba(244,242,237,0.16);
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(244,242,237,0.45);
  }
  .jv-fleet-row-wrap { border-bottom: 1px solid rgba(244,242,237,0.1); }
  .jv-fleet-row {
    position: relative;
    transition: background 300ms ease-out;
  }
  .jv-fleet-row:hover { background: rgba(244,242,237,0.03); }
  .jv-fleet-cell { font-size: 0.9375rem; color: rgba(244,242,237,0.85); }
  .jv-fleet-cell--category {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.25rem, 1.6vw, 1.625rem);
    display: flex;
    align-items: baseline;
    gap: 0.75rem;
  }
  .jv-fleet-index {
    font-family: var(--font-mono), monospace;
    font-style: normal;
    font-size: 0.6875rem;
    color: var(--jv-accent);
  }
  .jv-fleet-cell--mission { color: rgba(244,242,237,0.65); }
  .jv-fleet-cell--example {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0.03em;
    color: rgba(244,242,237,0.5);
  }
  .jv-fleet-image {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%) translateX(12px);
    width: 190px;
    height: 120px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 380ms cubic-bezier(0.16,1,0.3,1), transform 380ms cubic-bezier(0.16,1,0.3,1);
    box-shadow: 0 20px 50px rgba(0,0,0,0.45);
  }
  .jv-fleet-image.is-visible {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
  }
  .jv-fleet-image img { width: 100%; height: 100%; object-fit: cover; display: block; }

  @media (max-width: 860px) {
    .jv-fleet-header { display: none; }
    .jv-fleet-row {
      grid-template-columns: 1fr;
      gap: 0.4rem;
    }
    .jv-fleet-image { display: none; }
  }

  .jv-emptylegs {
    background: var(--jv-secondary);
    padding-bottom: clamp(3.5rem, 8vh, 5rem);
    position: relative;
    z-index: 2;
  }
  .jv-emptylegs-list {
    max-width: 1500px;
    margin: clamp(2.5rem, 6vh, 3.5rem) auto 0;
    padding: 0 clamp(1.25rem, 6vw, 6rem);
  }
  .jv-emptylegs-row {
    display: flex;
    align-items: baseline;
    gap: clamp(1rem, 3vw, 2.5rem);
    padding: 1.1rem 0;
    border-bottom: 1px solid rgba(244,242,237,0.18);
    font-family: var(--font-mono), monospace;
    flex-wrap: wrap;
  }
  .jv-emptylegs-route {
    font-size: clamp(1rem, 1.4vw, 1.25rem);
    letter-spacing: 0.04em;
    color: var(--jv-ink);
  }
  .jv-emptylegs-date {
    font-size: 0.8125rem;
    color: rgba(244,242,237,0.68);
  }
  .jv-emptylegs-price {
    font-size: 0.8125rem;
    color: var(--jv-accent);
    margin-left: auto;
  }
  .jv-emptylegs-cta {
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    color: var(--jv-ink);
    text-decoration: none;
    border-bottom: 1px solid rgba(244,242,237,0.4);
    transition: opacity 200ms ease-out;
  }
  .jv-emptylegs-cta:hover { opacity: 0.6; }

  .jv-engagements {
    background: var(--jv-ground);
    padding: clamp(5rem, 12vh, 8rem) clamp(1.25rem, 6vw, 6rem);
    position: relative;
    z-index: 2;
  }
  .jv-engagements-inner {
    max-width: 640px;
    margin: 0 auto;
  }
  .jv-engagement { margin-top: clamp(2rem, 5vh, 3rem); }
  .jv-engagement-label {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-weight: 400;
    font-size: clamp(1.375rem, 2vw, 1.75rem);
    margin: 0 0 0.6rem;
  }
  .jv-engagement-text {
    font-size: clamp(1rem, 1.05vw, 1.0625rem);
    line-height: 1.75;
    color: rgba(244,242,237,0.72);
    max-width: 58ch;
    margin: 0;
  }

  .jv-request {
    background: var(--jv-ground);
    padding: clamp(4rem, 10vh, 6rem) clamp(1.25rem, 6vw, 6rem) clamp(6rem, 14vh, 9rem);
    position: relative;
    z-index: 2;
    border-top: 1px solid rgba(244,242,237,0.1);
  }
  .jv-request-inner { max-width: 900px; margin: 0 auto; }
  .jv-request-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem 2.5rem;
    margin: clamp(2.5rem, 6vh, 3.5rem) 0 0.5rem;
  }
  .jv-field--wide { grid-column: 1 / -1; }
  .jv-field-label {
    display: block;
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(244,242,237,0.5);
    margin-bottom: 0.6rem;
  }
  .jv-field-input {
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(244,242,237,0.28);
    color: var(--jv-ink);
    font-family: var(--font-display), Georgia, serif;
    font-size: clamp(1.125rem, 1.6vw, 1.375rem);
    padding: 0.5rem 0;
    outline: none;
    transition: border-color 250ms ease-out;
  }
  .jv-field-input::placeholder { color: rgba(244,242,237,0.28); font-style: italic; }
  .jv-field-input:focus { border-bottom-color: var(--jv-accent); }
  .jv-request-error {
    font-family: var(--font-mono), monospace;
    font-size: 0.8125rem;
    color: var(--jv-signal);
    margin: 1rem 0 0;
  }
  .jv-request-confirm {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.5rem, 2.6vw, 2.25rem);
    max-width: 24ch;
    margin: 1.5rem 0 0;
    line-height: 1.3;
  }

  @media (max-width: 640px) {
    .jv-request-grid { grid-template-columns: 1fr; }
  }

  .jv-colophon {
    background: var(--jv-ground);
    border-top: 1px solid rgba(244,242,237,0.1);
    padding: clamp(2.5rem, 6vh, 3.5rem) clamp(1.25rem, 6vw, 6rem);
    position: relative;
    z-index: 2;
  }
  .jv-colophon-inner {
    max-width: 1500px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1.5rem;
  }
  .jv-colophon-mark {
    font-family: var(--font-mono), monospace;
    font-size: 0.875rem;
    letter-spacing: 0.16em;
  }
  .jv-colophon-info {
    font-size: 0.8125rem;
    color: rgba(244,242,237,0.55);
    max-width: 36ch;
  }
  .jv-colophon-info p { margin: 0 0 0.4rem; }
  .jv-colophon-micro {
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.1em;
    color: rgba(244,242,237,0.4);
    align-self: flex-end;
  }

  .jv-reveal { opacity: 0; }
  .jv-reveal--rise { transform: translateY(28px); transition: opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1); }
  .jv-reveal--rise.is-visible { opacity: 1; transform: translateY(0); }

  .jv-reveal--clip { clip-path: inset(0 0 0 0); transform: translateX(-16px); transition: opacity 650ms cubic-bezier(0.16,1,0.3,1), transform 650ms cubic-bezier(0.16,1,0.3,1); }
  .jv-reveal--clip.is-visible { opacity: 1; transform: translateX(0); }

  .jv-reveal--mono { letter-spacing: 0.3em; transition: opacity 600ms cubic-bezier(0.16,1,0.3,1), letter-spacing 600ms cubic-bezier(0.16,1,0.3,1); }
  .jv-reveal--mono.is-visible { opacity: 1; letter-spacing: normal; }

  .jv-reveal--fade { transition: opacity 700ms ease-out; }
  .jv-reveal--fade.is-visible { opacity: 1; }

  a, button { font: inherit; }
`;e.s(["default",0,function(){let e=function(){let[e,r]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{let e=()=>r(window.scrollY>24);return e(),window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)},[24]),e}(),a=function(){let[e,r]=(0,t.useState)(0);return(0,t.useEffect)(()=>{let e=!1,t=()=>{e||(e=!0,requestAnimationFrame(()=>{let t=document.documentElement.scrollHeight-window.innerHeight;r(t>0?c(window.scrollY/t,0,1):0),e=!1}))};return t(),window.addEventListener("scroll",t,{passive:!0}),()=>window.removeEventListener("scroll",t)},[]),e}();return(0,r.jsxs)("div",{className:"jv-root",children:[(0,r.jsx)("style",{children:F}),(0,r.jsx)(p,{}),(0,r.jsx)(j,{progress:a}),(0,r.jsx)(d,{}),(0,r.jsx)(x,{scrolled:e}),(0,r.jsxs)("main",{children:[(0,r.jsx)(b,{}),(0,r.jsx)(w,{}),(0,r.jsx)(k,{}),(0,r.jsx)(C,{}),(0,r.jsx)(A,{}),(0,r.jsx)(I,{}),(0,r.jsx)(q,{})]}),(0,r.jsx)(R,{})]})}])},21442,e=>{e.v(r=>Promise.all(["static/chunks/1cxyjnj-xozuv.js"].map(r=>e.l(r))).then(()=>r(32009)))}]);