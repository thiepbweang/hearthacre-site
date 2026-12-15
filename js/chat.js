/* Hearth Acre assistant: a free, self-contained helper that answers common seller
   questions from the site's own answers and hands off to the offer form, a call or a text. Texts are sent one to one by Thiep, never automated.
   No third-party service, no data leaves the page unless the visitor opens the form. */
(function(){
if(window.HAChat||/thanks|privacy/.test(location.pathname))return;
var PHONE="(713) 979-1939",TEL="tel:+17139791939",SMS="sms:+17139791939",MAIL="hearthacreinvestments@gmail.com";
var BOOK="book.html",OFFER="offer.html";
function A(t,acts){return{t:t,a:acts||[]}}
var GO={o:["Get my cash offer",OFFER],c:["Book a 15-minute call",BOOK],v:["Book a video walkthrough",BOOK+"?type=video"],t:["Text "+PHONE,SMS],p:["Call "+PHONE,TEL],h:["See how it works","how-it-works.html"],w:["Where we buy","where-we-buy.html"],f:["All questions","faq.html"],i:["Investor page","investors.html"],l:["Older homes in high-value areas","luxury.html"]};
var KB=[
 {k:["licensed","license","realtor","agent","broker"],r:A("No. I'm not a real estate agent or broker. I buy as a principal. I may buy the property myself or assign my contract to another buyer, and if so, I tell you in writing before you sign.",["f","o"])},
 {k:["scam","legit","legitimate","trust","is this real","fraud"],r:A("Fair question. You never pay me anything. The money and the deed go through a licensed Texas title company, not through me. You can have an attorney or agent read the agreement first, and you can see a sample offer before you start.",[["See a sample offer","sample-offer.html"],"p"])},
 {k:["review","reviews","testimonial","references","how many","experience","track record"],r:A("Not yet. I'm new, I haven't closed a deal yet, and I won't invent reviews. Here's how a deal works: you get a written offer, nothing happens until you sign, and a title company checks the title, holds the money and pays you at closing. You can talk to me on a call or a video first.",["h","p"])},
 {k:["how","work","process","step","start"],r:A("Four steps. You tell me about the property with a few questions and, if you like, a few phone photos. I call you within one business day, then send a written cash offer, usually within 1 to 4 days. If you sign, a local title company handles the paperwork and pays you on the closing date you pick.",["o","h"])},
 {k:["fee","commission","cost","charge","pay you","closing cost"],r:A("You pay no commissions and no listing fees. Who pays the closing costs is written into the offer before you sign anything, so there are no surprises.",["o","f"])},
 {k:["as is","as-is","repair","fix","condition","clean","damage","roof","foundation","mold"],r:A("Yes, I buy as is. No repairs, no cleaning and no open houses. I work remotely, so we start with photos or a video call; if the buyer or an inspector needs to see it in person, that is one visit at a time you pick.",["o"])},
 {k:["fast","quick","soon","how long","timeline","close","closing","days","week"],r:A("It depends on the title search and the property. I call within one business day, the written offer follows in 1 to 4 days, and you pick the closing date that works for you.",["o","c"])},
 {k:["land","lot","acre","acreage","parcel","vacant"],r:A("Yes, we buy land and lots, including acreage you never use or land with back taxes. Send the parcel number or address, and one photo from the road if you can.",["o","w"])},
 {k:["inherit","probate","estate","passed","died","heir"],r:A("Here's how I handle an inherited house, including one still in probate. Everyone with a legal right to sign has to agree, and if the estate is not settled yet, the title company tells everyone what papers are needed. You can leave behind what you do not want. For legal questions about the estate, ask a probate attorney.",["o","c"])},
 {k:["foreclos","behind on","mortgage","bank","late payment"],r:A("If there's a sale date, tell me right away and I'll tell you honestly whether I can close in time. I'm a buyer, not a foreclosure counselor: I can make a written offer to buy the house, and if a sale closes before the date, the title company pays the lender from the price. Please also call your lender and a HUD-approved housing counselor, which is free.",["p","o"])},
 {k:["tax","taxes","delinquent","tax sale"],r:A("Behind on property taxes is common. The title company pays the back taxes out of the sale at closing, so they come off the top and you get the rest.",["o"])},
 {k:["tenant","landlord","rent","renter","lease"],r:A("We buy with tenants in place, so you do not need to empty the property first. Tell us about the lease in the form.",["o"])},
 {k:["assign","wholesale","yourselves","another buyer","investor buy"],r:A("We sign the purchase contract, and we may assign it to another buyer, such as a builder, for a fee. We tell you up front and in writing, as state law requires, and your price stays the price in the contract.",["f","o"])},
 {k:["title","paperwork","who handles","attorney","money","escrow","earnest"],r:A("A local title company (in Tennessee, sometimes a closing attorney) checks ownership, holds the earnest money and pays everyone at closing.",["f"])},
 {k:["price","worth","value","how much","will you pay","pay for","offer amount","calculate","fair"],r:A("We look at recent sales of similar homes nearby, then take off the cost of repairs and the costs of reselling. The number comes in writing with no obligation, so you can compare it with any other option.",["o","c"])},
 {k:["obligat","commit","pressure","sign","cancel","back out"],r:A("There is no obligation. Getting an offer commits you to nothing, and nothing happens until you sign.",["o"])},
 {k:["info","privacy","data","sell my","spam"],r:A("We use your details only to talk with you about your property. We never sell them.",["o"])},
 {k:["person","human","call","talk","phone","speak","someone"],r:A("Happy to talk. You can call or text "+PHONE+" (9 AM to 9 PM Central), or book a 15-minute call or a video walkthrough at a time you choose.",["p","t","c","v"])},
 {k:["email","mail","contact"],r:A("You can email "+MAIL+", you can call or text "+PHONE+", or book a call.",["p","t","c"])},
 {k:["investor","builder","buyer list","deal","jv","joint venture"],r:A("Investors and builders can join the buyer list on the investor page. I'm new, so the list comes before the deals.",["i"])},
 {k:["photo","picture","pics","upload"],r:A("A few phone photos help us make a firmer offer: the front, the back and roof, and a few rooms as they are. They are optional, and the form shows exactly which ones.",["o","h"])},
 {k:["luxury","teardown","tear down","torn down","rebuild","older home","old house","old home","lot value","high-value","new build","new construction","river oaks","memorial","highland park"],r:A("I can make a written cash offer, as is, on an older home on a valuable lot in Houston. I may buy it myself or assign the contract to a builder, and I tell you that in writing before you sign. A local title company closes. There's more on the high-value homes page.",["l","c","o"])},
 {k:["where","area","state","county","city","texas","houston","harris","located","office","local"],r:A("Right now I buy houses in Houston and Harris County, Texas. I work remotely (mailing address in Butte, Montana), and a Texas title company near the property handles the closing. If your property is somewhere else, send it anyway and I'll tell you straight whether I can help.",["w","o"])}
];
var START=[["How does it work?","how"],["Any fees?","fee"],["Do you buy as is?","as is"],["How fast can you close?","fast"],["Where do you buy?","where"],["Are you licensed?","licensed"],["Is this legit?","scam"],["Talk to a person","person"]];
function norm(s){return (" "+s.toLowerCase().replace(/[^a-z0-9 \-]/g," ")+" ").replace(/\s+/g," ")}
function match(q){var n=norm(q),best=null,score=0;KB.forEach(function(e){var s=0;e.k.forEach(function(k){if(n.indexOf(k.length<4?" "+k+" ":k)>-1)s+=k.length>=4?2:1});if(s>score){score=s;best=e}});return best&&best.r}
function isAddr(q){return /^\s*\d{1,6}\s+[a-z0-9 .'#-]{3,}/i.test(q)}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

var css=document.createElement("link");css.rel="stylesheet";css.href="css/chat.css";document.head.appendChild(css);
var btn=document.createElement("button");btn.type="button";btn.className="hc-fab";btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","hc-panel");btn.setAttribute("aria-label","Questions? Chat with Hearth Acre");btn.title="Questions? Get instant answers";
btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z"/></svg><span>Questions?</span>';
var p=document.createElement("div");p.className="hc-panel";p.id="hc-panel";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label","Hearth Acre assistant");
p.innerHTML='<div class="hc-head"><div class="hc-av" aria-hidden="true"><img src="logo.svg" alt=""></div><div><b>Hearth Acre</b><small>Instant answers, or reach Thiep directly</small></div><button type="button" class="hc-x" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg></button></div><div class="hc-log" aria-live="polite"></div><div class="hc-quick"></div><form class="hc-in"><label class="hc-sr" for="hc-q">Type your question or property address</label><input id="hc-q" autocomplete="off" placeholder="Ask anything, or type your address" enterkeyhint="send"><button type="submit" aria-label="Send"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5"/></svg></button></form><p class="hc-note">Automated answers from our FAQ. For anything specific, call or text '+PHONE+'.</p>';
document.body.appendChild(btn);document.body.appendChild(p);
var log=p.querySelector(".hc-log"),quick=p.querySelector(".hc-quick"),inp=p.querySelector("#hc-q");
function say(who,html,acts){var m=document.createElement("div");m.className="hc-m hc-"+who;m.innerHTML='<div class="hc-b">'+html+'</div>';
 if(acts&&acts.length){var r=document.createElement("div");r.className="hc-acts";acts.forEach(function(a){var g=Array.isArray(a)?a:GO[a];var l=document.createElement("a");l.href=g[1];l.textContent=g[0];if(g[1]===OFFER||g[1].indexOf(OFFER+"?")===0)l.className="pri";r.appendChild(l)});m.appendChild(r)}
 log.appendChild(m);log.scrollTop=log.scrollHeight}
function chips(list){quick.innerHTML="";list.forEach(function(c){var b=document.createElement("button");b.type="button";b.textContent=c[0];b.addEventListener("click",function(){ask(c[0],c[1])});quick.appendChild(b)})}
function ask(text,key){say("me",esc(text));setTimeout(function(){answer(key||text)},250)}
function answer(q){
 if(isAddr(q)){var u=OFFER+"?addr="+encodeURIComponent(q.trim());say("bot","Thanks. I can start your written offer for <b>"+esc(q.trim())+"</b>. The form takes about 2 minutes and the address is already filled in.",[["Start my offer for this address",u],"c"]);return}
 var r=match(q);
 if(r){say("bot",esc(r.t),r.a)}
 else say("bot","Good question. I may not have that one, but Thiep can answer it directly. You can also type your property address to start a written offer.",["p","t","c"]);
 chips(START)}
var opened=false;
function open(){p.hidden=false;btn.setAttribute("aria-expanded","true");document.documentElement.classList.add("hc-open");
 if(!opened){opened=true;say("bot","Hi, I can answer common questions about selling your house or land to us. Pick one below, ask your own, or type your property address to start a written cash offer.");chips(START)}
 setTimeout(function(){inp.focus()},50)}
function close(){p.hidden=true;btn.setAttribute("aria-expanded","false");document.documentElement.classList.remove("hc-open");btn.focus()}
btn.addEventListener("click",function(){p.hidden?open():close()});
p.querySelector(".hc-x").addEventListener("click",close);
p.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
p.querySelector(".hc-in").addEventListener("submit",function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;inp.value="";ask(v)});
p.addEventListener("click",function(e){var a=e.target.closest(".hc-acts a");if(a&&window.HA&&HA.go&&a.getAttribute("href").indexOf(".html")>-1){e.preventDefault();HA.go(a.getAttribute("href"),btn)}});
var hero=document.querySelector(".x-hero,.x-shero"),lim=function(){return hero?Math.max(240,hero.getBoundingClientRect().bottom+scrollY-innerHeight*.35):200};
function vis(){btn.classList.toggle("hc-show",scrollY>lim()||!p.hidden||(!hero&&document.documentElement.scrollHeight<innerHeight+400))}
addEventListener("scroll",vis,{passive:true});addEventListener("resize",vis);vis();
window.HAChat={open:open,close:close};
})();
