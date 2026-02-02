/* THEME */
const toggle=document.getElementById("themeToggle");
toggle.onclick=()=>{document.body.classList.toggle("light");toggle.textContent=document.body.classList.contains("light")?"☀️":"🌙";};

/* NAV SHADOW */
const nav=document.getElementById("navbar");
window.addEventListener("scroll",()=>nav.classList.toggle("scrolled",window.scrollY>20));

/* ACTIVE LINKS */
const sections=document.querySelectorAll("section");
const links=document.querySelectorAll(".nav-link");
window.addEventListener("scroll",()=>{
  let current="";
  sections.forEach(s=>{
    if(window.scrollY>=s.offsetTop-150){current=s.id;}
  });
  links.forEach(l=>{
    l.classList.remove("active");
    if(l.getAttribute("href")==="#"+current){l.classList.add("active");}
  });
});

/* TYPING */
const roles=["Sales Representative","Full-Stack Developer","Client Relationship Specialist"];
let i=0,j=0; const typing=document.getElementById("typing");
function type(){ if(j<roles[i].length){typing.textContent+=roles[i][j++];setTimeout(type,100);}
else setTimeout(erase,2000);}
function erase(){ if(j>0){typing.textContent=roles[i].substring(0,--j);setTimeout(erase,50);}
else{i=(i+1)%roles.length;setTimeout(type,500);} }
type();
