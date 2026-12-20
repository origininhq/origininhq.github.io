const C=window.ORIGIN_CONFIG||{},EM="originincorporate@gmail.com";
document.getElementById("yr").textContent=new Date().getFullYear();
/* mobile menu */
const mb=document.getElementById("menu"),nv=document.getElementById("links");
mb.onclick=()=>mb.setAttribute("aria-expanded",nv.classList.toggle("open"));
/* scroll reveal */
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!rm&&"IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el))}else document.querySelectorAll(".rv").forEach(el=>el.classList.add("in"));
/* automation demo */
const run=document.getElementById("run");
if(run)run.onclick=()=>{const li=[...document.querySelectorAll(".flow li")];li.forEach(x=>x.classList.remove("on"));li.forEach((x,i)=>setTimeout(()=>x.classList.add("on"),i*700))};
/* contact form */
const f=document.getElementById("form");
if(f){
 const pre=new URLSearchParams(location.search).get("s");
 if(pre)document.querySelectorAll("[name=service]").forEach(c=>c.checked=c.value===pre);
 f.onsubmit=async e=>{e.preventDefault();
  const out=document.getElementById("status"),send=document.getElementById("send"),fd=new FormData(f);
  if(fd.get("website"))return;
  const bad=[...f.querySelectorAll("[required]")].find(x=>!x.checkValidity());
  if(bad){bad.reportValidity();return}
  const d=Object.fromEntries(fd);delete d.website;d.service=fd.getAll("service").join(", ");
  if(!d.service){out.textContent="Choose at least one service.";return}
  if(!C.supabaseUrl||!C.supabaseAnonKey){
   location.href="mailto:"+EM+"?subject="+encodeURIComponent("Project enquiry: "+d.service)+"&body="+encodeURIComponent(Object.entries(d).map(x=>x.join(": ")).join("\n"));
   out.textContent="Your email app should open with the enquiry. Press send there to deliver it.";return}
  send.disabled=true;out.textContent="Sending…";
  try{const r=await fetch(C.supabaseUrl+"/rest/v1/enquiries",{method:"POST",headers:{apikey:C.supabaseAnonKey,Authorization:"Bearer "+C.supabaseAnonKey,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(d)});
   if(!r.ok)throw 0;f.reset();out.textContent="Enquiry received. We’ll be in touch."}
  catch{out.textContent="That didn’t send. Try again or message us on WhatsApp."}
  send.disabled=false}}
