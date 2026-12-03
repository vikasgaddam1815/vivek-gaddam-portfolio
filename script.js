const portfolio = {
  "shortFilms": [
    {
      "title": "Suit",
      "file": "works/short-films/01-suit.pdf"
    },
    {
      "title": "Call Tomorrow",
      "file": "works/short-films/02-call-tomorrow.pdf"
    },
    {
      "title": "Make a Wish",
      "file": "works/short-films/03-make-a-wish.pdf"
    },
    {
      "title": "Cooked",
      "file": "works/short-films/04-cooked.pdf"
    },
    {
      "title": "Criminology",
      "file": "works/short-films/05-criminology.pdf"
    },
    {
      "title": "1 Over Remain",
      "file": "works/short-films/06-one-over-remain.pdf"
    },
    {
      "title": "Silhouette",
      "file": "works/short-films/07-silhouette.pdf"
    },
    {
      "title": "Slippers",
      "file": "works/short-films/08-slippers.pdf"
    },
    {
      "title": "Snap",
      "file": "works/short-films/09-snap.pdf"
    },
    {
      "title": "Wolf and Moon",
      "file": "works/short-films/10-wolf-and-moon.pdf"
    },
    {
      "title": "Caffeine",
      "file": "works/short-films/11-caffeine.pdf"
    }
  ],
  "playScripts": [
    {
      "title": "Agastya Prayanam",
      "file": "works/play-scripts/01-agastya-prayanam.pdf"
    },
    {
      "title": "Neti Yuvatha",
      "file": "works/play-scripts/02-neti-yuvatha.pdf"
    },
    {
      "title": "Kali",
      "file": "works/play-scripts/03-kali.pdf"
    },
    {
      "title": "Harassment to Harmony",
      "file": "works/play-scripts/04-harassment-to-harmony.pdf"
    }
  ],
  "acting": [{"title":"Vivek Gaddam — Acting Portfolio","file":"works/acting/vivek-gaddam-acting-portfolio.pdf"}],
  "direction": [{"title":"Direction — YouTube Playlist","file":"https://youtube.com/playlist?list=PLYIU584HIQWo&si=cMIeROpP_Pz0fOaD"}],
  "advertisements": [
    {
      "title": "Frido Cushion — Rockstar Grandpa",
      "file": "works/advertisements/01-frido-rockstar-grandpa.pdf"
    },
    {
      "title": "Frido Cushion — The Long Ride",
      "file": "works/advertisements/02-frido-the-long-ride.pdf"
    },
    {
      "title": "Frido Cushion — Model Posture Fix",
      "file": "works/advertisements/03-frido-model-posture-fix.pdf"
    },
    {
      "title": "Frido Ad Scripts (DOCX copy)",
      "file": "works/advertisements/04-frido-ad-scripts-docx-copy.pdf"
    }
  ]
};
const categories=[
  {key:"acting",name:"Acting",index:"01",type:"pdf"},
  {key:"shortFilms",name:"Short Films",index:"02",type:"pdf"},
  {key:"playScripts",name:"Play Scripts",index:"03",type:"pdf"},
  {key:"advertisements",name:"Advertisements",index:"04",type:"pdf"},
  {key:"direction",name:"Direction",index:"05",type:"playlist"}
];
const root=document.getElementById("portfolio-list");
categories.forEach((category,i)=>{const items=portfolio[category.key];const section=document.createElement("section");section.className="category"+(i===0?" open":"");const button=document.createElement("button");button.className="category-head";button.setAttribute("aria-expanded",i===0?"true":"false");button.innerHTML=`<span class="category-index">${category.index}</span><span class="category-name">${category.name}</span><span class="category-meta"><span>${String(items.length).padStart(2,"0")} PROJECTS</span><span class="category-toggle">+</span></span>`;const list=document.createElement("div");list.className="project-list";items.forEach(item=>{const link=document.createElement("a");link.className="project-link";link.href=item.file;link.target="_blank";link.rel="noopener";link.innerHTML=`<span>${item.title}</span><small>${category.type === "playlist" ? "YOUTUBE PLAYLIST ↗" : "PDF ↗"}</small>`;list.appendChild(link)});button.addEventListener("click",()=>{const opening=!section.classList.contains("open");document.querySelectorAll(".category").forEach(el=>{el.classList.remove("open");el.querySelector("button").setAttribute("aria-expanded","false")});if(opening){section.classList.add("open");button.setAttribute("aria-expanded","true")}});section.append(button,list);root.appendChild(section)});
document.getElementById("year").textContent=new Date().getFullYear();const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("active");menu.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("active");menu.setAttribute("aria-expanded","false")}));
