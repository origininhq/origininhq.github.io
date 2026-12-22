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
  try{const r=await fetch(C.supabaseUrl+"/rest/v1/enquiries",{method:"POST",headers:Object.assign({apikey:C.supabaseAnonKey,"Content-Type":"application/json",Prefer:"return=minimal"},C.supabaseAnonKey.startsWith("eyJ")?{Authorization:"Bearer "+C.supabaseAnonKey}:{}),body:JSON.stringify(d)});
   if(!r.ok)throw 0;f.reset();out.textContent="Enquiry received. We’ll be in touch."}
  catch{out.textContent="That didn’t send. Try again or message us on WhatsApp."}
  send.disabled=false}}

/* liquid chrome background (WebGL). Falls back to plain black if WebGL is unavailable. */
(()=>{
 const cv=document.createElement("canvas");cv.id="liquid";cv.setAttribute("aria-hidden","true");document.body.prepend(cv);
 const gl=cv.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});
 if(!gl)return;
 const vs="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
 const fs=`precision mediump float;uniform vec2 R;uniform float T;uniform vec2 M;
 float H(vec2 p){float t=T*.12;
  for(int i=0;i<4;i++){float f=float(i)+1.;p+=vec2(sin(p.y*.84*f+t*f+f),cos(p.x*.72*f-t*f*.8))*(.55/f);}
  return sin(p.x*1.3+p.y*.7)+.6*sin(p.y*1.9-p.x*.5);}
 void main(){
  vec2 uv=gl_FragCoord.xy/R;vec2 p=(uv-.5)*vec2(R.x/R.y,1.)*9.;float e=.02;
  float h0=H(p);
  vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),H(p-vec2(0.,e))-H(p+vec2(0.,e)),e*3.));
  vec3 L=normalize(vec3(-.35+(M.x-.5)*.8,.55+(M.y-.5)*.6,.75));
  vec3 Hh=normalize(L+vec3(0.,0.,1.));
  vec3 L2=normalize(vec3(.55+(.5-M.x)*.5,-.35,.7));
  vec3 H2=normalize(L2+vec3(0.,0.,1.));
  float d1=max(dot(n,Hh),0.),d2=max(dot(n,H2),0.);
  float rim=pow(1.-n.z,2.5);
  float band=pow(.5+.5*sin(n.x*7.+n.y*5.+h0*.8),10.)*rim*1.3;
  float c=pow(d1,48.)*1.5+pow(d2,70.)*1.1+band+pow(d1,6.)*.16+.015;
  c*=.5+.5*smoothstep(1.6,.1,length(uv-.5)*1.5);
  c=pow(min(c,1.2),.8);
  gl_FragColor=vec4(c*.93,c*.96,c,1.);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);
 if(!gl.getProgramParameter(pg,gl.LINK_STATUS))return;
 gl.useProgram(pg);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(pg,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const uR=gl.getUniformLocation(pg,"R"),uT=gl.getUniformLocation(pg,"T"),uM=gl.getUniformLocation(pg,"M");
 let mx=.5,my=.5,tx=.5,ty=.5;
 const size=()=>{const q=innerWidth<800?.45:.6;cv.width=Math.max(2,innerWidth*q|0);cv.height=Math.max(2,innerHeight*q|0);gl.viewport(0,0,cv.width,cv.height)};
 const draw=t=>{mx+=(tx-mx)*.05;my+=(ty-my)*.05;gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,t/1000);gl.uniform2f(uM,mx,my);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 size();
 addEventListener("pointermove",e=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight});
 if(rm){addEventListener("resize",()=>{size();draw(8000)});draw(8000)}
 else{addEventListener("resize",size);const loop=t=>{draw(t);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
})();

/* contact links are assembled here so the number and email are not written out in the page */
document.querySelectorAll("[data-k]").forEach(a=>{const k=a.dataset.k;
 a.href=k==="wa"?"https://wa.me/"+["263","785","066","092"].join("")+(a.dataset.t?"?text="+encodeURIComponent(a.dataset.t):""):"mailto:"+["originincorporate","gmail.com"].join("@")});
