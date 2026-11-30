(function(){
var BOOK="https://calendar.google.com/calendar/appointments/schedules/AcZssZ2C4FbECRCxpdXcLfS-ZB-AIjnsZOc_wJasEbG3u9xP2TXT-FCHi1SOdl2EU3ahB-eqiyxtremK";
var f=document.querySelector('form[name="seller-intake"]');if(!f)return;
var steps=[].slice.call(f.querySelectorAll("fieldset[data-s]")),bars=[].slice.call(f.querySelectorAll(".x-iprog i")),cur=0,go=f.querySelector(".go"),back=f.querySelector(".back"),err=f.querySelector(".err");
var box=document.getElementById("intake");
function openIntake(){box.classList.add("open")}
function show(i){cur=i;steps.forEach(function(s,k){s.hidden=k!==i});bars.forEach(function(b,k){b.classList.toggle("on",k<=i)});back.style.visibility=i?"visible":"hidden";go.textContent=i<steps.length-1?"Next":"Send and see my best option";err.textContent=""}
function valid(i){var bad=null;steps[i].querySelectorAll("input[required],select[required]").forEach(function(el){if(!bad&&!el.checkValidity())bad=el});
 if(bad){err.textContent=bad.type==="checkbox"?"Please check the consent box to continue.":bad.type==="radio"?"Please pick one option for each question.":"Please fill in the highlighted field.";try{bad.focus()}catch(x){}return false}return true}
back.onclick=function(){if(cur>0)show(cur-1)};
// photos: shrink on device, max 8
var pics=[],thumbs=document.getElementById("i_thumbs");
document.getElementById("i_pics").addEventListener("change",function(e){[].slice.call(e.target.files).forEach(function(file){if(pics.length>=8)return;shrink(file,1600,.78).then(function(b){pics.push(b);var u=URL.createObjectURL(b);thumbs.insertAdjacentHTML("beforeend",'<img src="'+u+'" alt="">')})});e.target.value=""});
function shrink(file,max,q){return new Promise(function(res){var img=new Image();img.onload=function(){var s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext("2d").drawImage(img,0,0,c.width,c.height);c.toBlob(function(b){res(b||file)},"image/jpeg",q)};img.onerror=function(){res(file)};img.src=URL.createObjectURL(file)})}
function val(n){var el=f.querySelector('[name="'+n+'"]:checked')||f.querySelector('[name="'+n+'"]:not([type=radio]):not([type=checkbox])');return el?el.value:""}
function vals(n){return [].slice.call(f.querySelectorAll('[name="'+n+'"]:checked')).map(function(x){return x.value})}
function recommend(){var t=val("timeline"),c=val("condition"),sig=val("signers"),st=val("state"),pref=val("next_pref"),sit=vals("situation"),m=val("mortgage"),rel=val("relation");
 var urgent=t==="ASAP"||t==="Within 30 days"||sit.indexOf("Behind on taxes")>=0||sit.indexOf("Foreclosure notice")>=0||m==="Behind";
 var rough=c==="Needs major repairs"||c==="Not livable"||vals("needs_work").indexOf("Foundation")>=0;
 var r={k:"",h:"",p:"",steps:[],cta:[]};
 if(st==="Other"){r.k="outside";r.h="We will tell you honestly if we can help";r.p="We buy houses in Texas, Memphis and Montana, and land in Southeast Texas and Flathead County, Montana. If your property is somewhere else, we will check whether a trusted local buyer can make you an offer, and say so if not.";r.cta=[["Call or text (713) 979-1939","tel:+17139791939"]];return r}
 if(c==="Move-in ready"&&(t==="3+ months"||t==="Just exploring")&&!urgent){r.k="compare";r.h="Listing may net you more. Here is how to compare.";r.p="Your house sounds ready to show and you are not in a rush. Listing with an agent often brings a higher price in that case. We are still glad to send a written cash offer so you can compare the two side by side, with no obligation.";r.steps=["We review your photos and recent sales nearby","You get a written number to compare with a listing","You choose; no pressure either way"];r.cta=[["Book a 30-min video walkthrough",BOOK]];return r}
 if(sig==="Others still need to agree"||sig==="Not sure"||rel==="Inherited or estate"){r.k="signers";r.h="Best next step: one call with everyone who decides";r.p="Every owner on the title, or the estate's representative, needs to agree before closing. Inherited houses often still have the late owner's name on the title; the title company sorts out what is needed and we walk you through it. A short call with everyone together saves weeks.";r.steps=["We set up one call or video with all decision-makers","We look at the house and recent sales nearby","Written offer to all owners, then the title company confirms who signs"];r.cta=[["Book a 30-min video call",BOOK],["Call (713) 979-1939","tel:+17139791939"]];if(urgent){r.p+=" Because there is a tax or foreclosure deadline, call or text us today so we can start before the date.";r.cta.reverse()}return r}
 if(rough||pref==="In-person visit"){r.k="visit";r.h="Best next step: one in-person walkthrough";r.p="Big repairs are hard to judge from photos. We set one visit at a time that works for you, then send a written offer. You do not clean or fix anything first.";r.steps=["We call you to set the visit","One walkthrough, about 30 minutes","Written offer, then you pick the closing date"];r.cta=[["Call (713) 979-1939","tel:+17139791939"]];return r}
 if(urgent){r.k="fast";r.h="Best next step: a fast written cash offer";r.p="You need this handled soon. We review your details and recent sales nearby and aim to call you with a number quickly. A local title company handles the paperwork and the money, and you pick the closing date.";r.steps=["We review your photos and nearby sales","We call with your number, usually within a day","Simple agreement, title company, your closing date"];r.cta=[["Book a 30-min video walkthrough",BOOK],["Call now: (713) 979-1939","tel:+17139791939"]];return r}
 r.k="video";r.h="Best next step: a 30-minute video walkthrough";r.p="Show us the house on a video call from your phone. It is the fastest way to a written offer without anyone coming over.";r.steps=["Pick a time for the video call","We look at recent sales nearby","Written offer; you decide"];r.cta=[["Pick a time for the video call",BOOK]];return r}
f.addEventListener("submit",function(e){e.preventDefault();if(!valid(cur))return;if(cur<steps.length-1){show(cur+1);window.scrollTo({top:box.getBoundingClientRect().top+scrollY-90,behavior:"smooth"});return}
 var r=recommend();f.querySelector('[name="recommended_path"]').value=r.k;f.querySelector('[name="submitted_at"]').value=new Date().toISOString();f.querySelector('[name="source_link"]').value=location.search;
 var fd=new FormData(f);pics.forEach(function(b,i){fd.set("photo"+(i+1),b,"photo"+(i+1)+".jpg")});
 go.disabled=true;go.textContent="Sending...";
 fetch("/",{method:"POST",body:fd}).then(function(res){if(!res.ok)throw 0;done(r)}).catch(function(){go.disabled=false;go.textContent="Send and see my best option";err.textContent="That did not send. Please try again, or text (713) 979-1939."})});
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function done(r){f.hidden=true;var o=document.getElementById("i_result");o.hidden=false;
 o.innerHTML='<div class="x-kick">Got it, thank you</div><h3>'+esc(r.h)+'</h3><p>'+esc(r.p)+'</p>'+(r.steps.length?'<ol class="x-rsteps">'+r.steps.map(function(s){return "<li>"+esc(s)+"</li>"}).join("")+'</ol>':"")+'<div class="x-cta">'+r.cta.map(function(c,i){return '<a class="x-btn '+(i?"line":"pri")+'" href="'+esc(c[1])+'"'+(c[1].indexOf("http")===0?' target="_blank" rel="noopener"':"")+'>'+esc(c[0])+'</a>'}).join("")+'</div><p class="x-fine">Thiep will reach out at the number you gave, 9 AM to 9 PM Central. Reply STOP anytime.</p>';
 o.scrollIntoView({behavior:"smooth",block:"start"})}
show(0);
openIntake();
var q=new URLSearchParams(location.search),MK={tx:"Texas",texas:"Texas",tn:"Tennessee",tennessee:"Tennessee",mt:"Montana",montana:"Montana"};
var st=MK[(q.get("market")||"").toLowerCase()];if(st){var sel=f.querySelector('[name="state"]');if(sel)sel.value=st}
var ad=q.get("addr");if(ad){var t=document.getElementById("i_addr");if(t)t.value=ad.slice(0,200)}
var kd=(q.get("kind")||"").toLowerCase();if(kd){var r=f.querySelector('input[name="property_type"][value="'+(kd==="land"?"Land":"House")+'"]');if(r)r.checked=true}
})();