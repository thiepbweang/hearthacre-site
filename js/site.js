/* Hearth Acre shared: remember where a visitor left from, and a Back button that returns there */
(function(){
var HA=window.HA={};
function from(el){var s=el&&el.closest?el.closest("section[id],header[id],div.x-sec[id],[data-back-id]"):null;return s?(s.getAttribute("data-back-id")||s.id):""}
function save(el){try{sessionStorage.setItem("ha_back",JSON.stringify({p:(location.pathname.split("/").pop()||"us.html")+location.search,h:from(el),y:Math.round(scrollY)}))}catch(x){}}
HA.go=function(url,el){save(el);location.href=url};
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(/^(?!us\.html)[a-z-]+\.html/.test(h)&&!a.hasAttribute("data-back"))save(a)},true);
var NAMES={top:"the top",luxury:"High-value homes",situations:"Reasons to sell",walkthrough:"How it works",markets:"Where we buy",compare:"Why sell direct",about:"About",faq:"Questions",buyers:"Buyer list",houses:"Houses",land:"Land",steps:"How it works",facts:"Good to know","offer-form":"the form",investors:"Investors"};
document.querySelectorAll("[data-back]").forEach(function(b){var s=null;try{s=JSON.parse(sessionStorage.getItem("ha_back"))}catch(x){}
 var ref=document.referrer,same=ref&&ref.indexOf(location.origin)===0&&ref.split("#")[0]!==location.href.split("#")[0];
 if(s&&s.h&&NAMES[s.h]){var lab=b.querySelector("span");if(lab)lab.innerHTML="Back<span class=\"x-bk-to\"> to "+NAMES[s.h]+"</span>";b.setAttribute("aria-label","Back to "+NAMES[s.h])}
 b.addEventListener("click",function(e){e.preventDefault();if(same&&history.length>1){history.back();return}
  location.href=s?(s.p.split("#")[0]+(s.h?"#"+s.h:"")):(b.getAttribute("href")||"us.html")})});
})();
/* Mobile menu */
(function(){var n=document.querySelector("#xnav .x-wrap"),nav=n&&n.querySelector("nav");if(!nav)return;
var b=document.createElement("button");b.type="button";b.className="x-menu";b.setAttribute("aria-expanded","false");b.setAttribute("aria-label","Menu");b.innerHTML="<i></i><i></i><i></i>";
var cta=n.querySelector(".x-btn.pri");n.insertBefore(b,cta?cta.nextSibling:null);
var panel=document.createElement("div");panel.className="x-mpanel";panel.hidden=true;panel.innerHTML=nav.innerHTML+'<a class="x-btn pri" href="offer.html">Get my written offer</a><a href="tel:+17139791939">Call (713) 979-1939</a>';document.getElementById("xnav").appendChild(panel);
b.addEventListener("click",function(){var o=panel.hidden;panel.hidden=!o;b.setAttribute("aria-expanded",o);document.getElementById("xnav").classList.toggle("menu-open",o)});
panel.addEventListener("click",function(e){if(e.target.closest("a")){panel.hidden=true;b.setAttribute("aria-expanded","false");document.getElementById("xnav").classList.remove("menu-open")}})})();
/* Premium check marks: draw an SVG tick inside every step checkbox */
(function(){var t='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12.6l3.7 3.7 7.4-8.1"/></svg>';document.querySelectorAll(".x-chk").forEach(function(i){if(!i.firstChild)i.innerHTML=t})})();
/* Load the assistant after the page is idle so it never slows the first paint */
(function(){function go(){if(document.querySelector('script[src="js/chat.js"]'))return;var s=document.createElement("script");s.src="js/chat.js";s.defer=true;document.body.appendChild(s)}
if("requestIdleCallback"in window)requestIdleCallback(go,{timeout:2500});else setTimeout(go,1500)})();
/* Phone bottom bar: stay out of the way while the hero address box is on screen, and while typing in a form */
(function(){var bar=document.querySelector(".x-mbar");if(!bar)return;var hero=document.getElementById("quick"),seen=false,typing=false;
function set(){bar.classList.toggle("away",seen||typing)}
if(hero&&"IntersectionObserver"in window){new IntersectionObserver(function(e){seen=e[0].isIntersecting;set()},{rootMargin:"0px 0px -40px 0px"}).observe(hero);seen=true;set()}
document.addEventListener("focusin",function(e){if(e.target.matches("input,textarea,select")){typing=true;set()}});
document.addEventListener("focusout",function(){typing=false;setTimeout(set,150)})})();
