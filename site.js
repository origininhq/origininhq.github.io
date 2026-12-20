(function(){
document.documentElement.classList.add('js');
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';});}
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  els.forEach(function(e){io.observe(e);});
}else{els.forEach(function(e){e.classList.add('in');});}

var f=document.getElementById('enquiry');
if(f){
  var pre=new URLSearchParams(location.search).get('service');
  if(pre){var s=f.elements['service'];for(var i=0;i<s.options.length;i++){if(s.options[i].value===pre){s.selectedIndex=i;}}}
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var ok=true,names=['name','email','service','message'];
    names.forEach(function(k){
      var el=f.elements[k],er=document.getElementById('err-'+k),bad=!el.value.trim();
      if(k==='email'&&el.value.trim()&&!/^\S+@\S+\.\S+$/.test(el.value)){bad=true;er.textContent='Enter a valid email address, like name@example.com.';}
      else if(bad){er.textContent='Please fill in this field.';}
      if(!bad){er.textContent='';}else{ok=false;}
    });
    if(!ok){return;}
    var v=function(k){return f.elements[k].value.trim();};
    var body='Name: '+v('name')+'\nBusiness: '+(v('business')||'-')+'\nEmail: '+v('email')+'\nService: '+v('service')+'\nBudget: '+(v('budget')||'-')+'\n\n'+v('message');
    location.href='mailto:originincorporate@gmail.com?subject='+encodeURIComponent('Project enquiry: '+v('service'))+'&body='+encodeURIComponent(body);
    document.getElementById('sent').hidden=false;
  });
}
})();
