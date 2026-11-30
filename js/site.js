/* Hearth Acre shared: remember where a visitor left from, and a Back button that returns there */
(function(){
var HA=window.HA={};
function from(el){var s=el&&el.closest?el.closest("section[id],header[id],div.x-sec[id],[data-back-id]"):null;return s?(s.getAttribute("data-back-id")||s.id):""}
function save(el){try{sessionStorage.setItem("ha_back",JSON.stringify({p:(location.pathname.split("/").pop()||"us.html")+location.search,h:from(el),y:Math.round(scrollY)}))}catch(x){}}
HA.go=function(url,el){save(el);location.href=url};
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(/^(offer|book|texas|tennessee|montana)\.html/.test(h)&&!a.hasAttribute("data-back"))save(a)},true);
var NAMES={top:"the top",situations:"Situations",walkthrough:"How it works",markets:"Where we buy",compare:"Why direct",about:"About",faq:"Questions",buyers:"Buyer list",houses:"Houses",land:"Land",steps:"How it works",facts:"Good to know"};
document.querySelectorAll("[data-back]").forEach(function(b){var s=null;try{s=JSON.parse(sessionStorage.getItem("ha_back"))}catch(x){}
 var ref=document.referrer,same=ref&&ref.indexOf(location.origin)===0&&ref.split("#")[0]!==location.href.split("#")[0];
 if(s&&s.h&&NAMES[s.h]){var lab=b.querySelector("span");if(lab)lab.textContent="Back to "+NAMES[s.h];b.setAttribute("aria-label","Back to "+NAMES[s.h])}
 b.addEventListener("click",function(e){e.preventDefault();if(same&&history.length>1){history.back();return}
  location.href=s?(s.p.split("#")[0]+(s.h?"#"+s.h:"")):(b.getAttribute("href")||"us.html")})});
})();
