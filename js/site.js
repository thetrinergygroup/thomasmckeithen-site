
(function(){
  var nav=document.getElementById('nav'),btn=document.getElementById('menuBtn');
  btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu';});
  document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='Menu';});});
  var t=document.getElementById('toast'),tm;
  function toast(m){t.textContent=m;t.classList.add('show');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('show')},2200);}
  function copy(text,msg){
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast(msg)},function(){toast(text)});}else{toast(text);}
  }
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copy(b.dataset.copy,'Email address copied');});});

  /* ===== PASTE YOUR CHECKOUT LINKS HERE =====
     Paste the web address from your giving/shop platform (Zeffy, Givebutter, PayPal, Square, Shopify, etc.)
     between the quotes. Leave blank to show a "coming soon" message. */
  var LINKS = {
    donate:  "https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-28247",   // one-time donation page
    monthly: "",   // monthly giving page (optional; falls back to donate)
    tee:     "https://www.zeffy.com/en-US/ticketing/the-thomas-mckeithen-foundations-shop",
    tote:    "https://www.zeffy.com/en-US/ticketing/the-thomas-mckeithen-foundations-shop",
    bottle:  "https://www.zeffy.com/en-US/ticketing/the-thomas-mckeithen-foundations-shop",
    bands:   "https://www.zeffy.com/en-US/ticketing/the-thomas-mckeithen-foundations-shop"
  };

  document.querySelectorAll('[data-link]').forEach(function(a){
    var u=LINKS[a.dataset.link];
    if(u){a.href=u;a.target='_blank';a.rel='noopener';}
    a.addEventListener('click',function(e){
      var key=a.dataset.link, url=LINKS[key];
      if(url){a.href=url;a.target='_blank';a.rel='noopener';return;}
      e.preventDefault();
      toast(key==='donate'?'Online giving opens soon. Email donations@thomasmckeithen.org to give today.':'Online ordering opens soon. Email info@thomasmckeithen.org to order.');
    });
  });

  /* ===== EVENTS: EDIT THIS LIST =====
     date: "YYYY-MM-DD". Past events hide automatically.
     tickets: true shows "Buy tickets"; false shows "RSVP".
     link: paste the Zeffy ticketing (or RSVP) page. Blank = email RSVP / "tickets coming soon".
     sample: true shows a "Sample event" label. Delete these samples and add your real events. */
  var EVENTS = [
    { sample:true, date:"2026-12-05", time:"10:00 AM – 1:00 PM", title:"Care Package Assembly Day", type:"Volunteer",
      location:"Fayetteville, GA · Location to be announced", price:"Free",
      desc:"Help us pack comfort items, journals and encouraging notes for people starting treatment this winter. All ages welcome.",
      tickets:false, link:"" },
    { sample:true, date:"2027-01-21", time:"6:30 – 8:00 PM", title:"Caregiver Coffee & Conversation", type:"Support",
      location:"Virtual · Link sent after RSVP", price:"Free",
      desc:"A relaxed evening for spouses, adult children and family members caring for someone with cancer.",
      tickets:false, link:"" },
    { sample:true, date:"2027-03-13", time:"11:00 AM – 2:00 PM", title:"Spring Hope Benefit Brunch", type:"Fundraiser",
      location:"Greater Atlanta · Venue to be announced", price:"$50 per ticket",
      desc:"Brunch, survivor stories and community. Proceeds fund care packages and our first scholarships.",
      tickets:true, link:"" }
  ];

  function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  (function renderEvents(){
    var grid=document.getElementById('eventsGrid'), empty=document.getElementById('eventsEmpty');
    var today=new Date(); today.setHours(0,0,0,0);
    var M=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'], W=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    var list=EVENTS.map(function(e){var p=e.date.split('-');e._d=new Date(+p[0],+p[1]-1,+p[2]);return e;})
      .filter(function(e){return e._d>=today;}).sort(function(a,b){return a._d-b._d;});
    if(!list.length){empty.hidden=false;return;}
    grid.innerHTML=list.map(function(e,i){
      var label=e.tickets?'Buy tickets':'RSVP';
      var href=e.link?esc(e.link):(e.tickets?'#events':'mailto:info@thomasmckeithen.org?subject='+encodeURIComponent('RSVP: '+e.title));
      var ext=e.link?' target="_blank" rel="noopener"':'';
      return '<article class="event"><div class="ev-date" aria-hidden="true"><span class="m">'+M[e._d.getMonth()]+'</span><span class="d">'+e._d.getDate()+'</span><span class="w">'+W[e._d.getDay()]+'</span></div>'+
        '<div class="ev-body"><div class="ev-tags"><span class="chip">'+esc(e.type)+'</span>'+(e.sample?'<span class="chip sample">Sample event</span>':'')+'</div>'+
        '<h3>'+esc(e.title)+'</h3><div class="ev-meta">'+e._d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})+' · '+esc(e.time)+'<br>'+esc(e.location)+'</div><p>'+esc(e.desc)+'</p></div>'+
        '<div class="ev-cta"><span class="ev-price">'+esc(e.price)+'</span><a class="btn '+(e.tickets?'btn-gold':'btn-plum')+'" href="'+href+'"'+ext+(!e.link&&e.tickets?' data-soon="1"':'')+'>'+label+'</a></div></article>';
    }).join('');
    grid.querySelectorAll('[data-soon]').forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();toast('Tickets go on sale soon. Email info@thomasmckeithen.org to reserve a seat.');});});
  })();

  /* support request form (sends through Netlify Forms once the site is on Netlify) */
  var form=document.getElementById('supportForm'), ferr=document.getElementById('formErr'), done=document.getElementById('reqDone'), sub=document.getElementById('reqSubmit');
  form.addEventListener('submit',function(e){
    e.preventDefault(); ferr.hidden=true;
    var missing=[];
    if(!form.checkValidity()){
      form.querySelectorAll('[required]').forEach(function(f){
        if(!f.checkValidity()){var l=(f.type==='radio')?f.closest('fieldset').querySelector('legend'):form.querySelector('label[for="'+f.id+'"]');var t=l?l.textContent.replace(' *','').trim():'';if(missing.indexOf(t)<0)missing.push(t);}
      });
    }
    if(!form.querySelector('input[name="help"]:checked')) missing.push('How can we help?');
    if(missing.length){ferr.textContent='Please complete: '+missing.join('; ')+'.';ferr.hidden=false;ferr.scrollIntoView({block:'center'});return;}
    sub.disabled=true; sub.textContent='Sending…';
    fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()})
      .then(function(r){if(!r.ok)throw new Error(r.status);form.hidden=true;done.hidden=false;done.focus();})
      .catch(function(){ferr.textContent="We couldn't send your request. Please try again, or email programs@thomasmckeithen.org.";ferr.hidden=false;})
      .then(function(){sub.disabled=false;sub.textContent='Send request';});
  });

  /* ===== PARTNERS: EDIT THIS LIST =====
     Add each partner only after they agree to be listed.
     type: "Referral partner", "Community partner", "Sponsor" or "In-kind donor"
     logo: optional image address; leave blank to show their initials.
     link: optional website. Example:
     { name:"Fayette Community Church", type:"Community partner", logo:"", link:"https://example.org" } */
  var PARTNERS = [
    { name:"The Trinergy Group", type:"Founding sponsor", logo:"img/trinergy-group.webp", link:"https://www.thetrinergygroup.com" },
    { name:"Ooh She La~La Clothing Boutique", type:"Founding sponsor", logo:"img/ooh-she-la-la.webp", link:"https://www.oohshelala.com" }
  ];
  (function renderPartners(){
    var grid=document.getElementById('partnerGrid'), empty=document.getElementById('partnerEmpty');
    if(!PARTNERS.length){empty.hidden=false;return;}
    grid.innerHTML=PARTNERS.map(function(p){
      var init=esc(p.name.split(/\s+/).filter(function(w){return /^[A-Za-z]/.test(w)&&!/^(the|of|and|&)$/i.test(w)}).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase());
      var logo=p.logo?'<div class="plogo"><img src="'+esc(p.logo)+'" alt=""></div>':'<div class="pinit" aria-hidden="true">'+init+'</div>';
      var inner=logo+'<b>'+esc(p.name)+'</b><span>'+esc(p.type)+'</span>';
      return p.link?'<a class="pcard" href="'+esc(p.link)+'" target="_blank" rel="noopener">'+inner+'</a>':'<div class="pcard">'+inner+'</div>';
    }).join('')+'<a class="pcard pjoin" href="#partner-form"><div class="pinit" aria-hidden="true">+</div><b>Your organization</b><span>Become a partner</span></a>';
  })();

  /* partner inquiry form (sends through Netlify Forms once the site is on Netlify) */
  (function(){
    var pf=document.getElementById('partnerForm'), perr=document.getElementById('pErr'), pdone=document.getElementById('pDone'), pbtn=document.getElementById('pSubmit');
    pf.addEventListener('submit',function(e){
      e.preventDefault(); perr.hidden=true;
      var missing=[];
      pf.querySelectorAll('[required]').forEach(function(f){if(!f.checkValidity()){var l=pf.querySelector('label[for="'+f.id+'"]');missing.push(l?l.textContent.replace(' *','').trim():f.name);}});
      if(!pf.querySelector('input[name="partnership"]:checked')) missing.push('How would you like to partner?');
      if(missing.length){perr.textContent='Please complete: '+missing.join('; ')+'.';perr.hidden=false;perr.scrollIntoView({block:'center'});return;}
      pbtn.disabled=true; pbtn.textContent='Sending…';
      fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(pf)).toString()})
        .then(function(r){if(!r.ok)throw new Error(r.status);pf.hidden=true;pdone.hidden=false;pdone.focus();})
        .catch(function(){perr.textContent="We couldn't send your inquiry. Please try again, or email info@thomasmckeithen.org.";perr.hidden=false;})
        .then(function(){pbtn.disabled=false;pbtn.textContent='Send inquiry';});
    });
  })();

  var PAGES={shop:['shop','donate','merch'],events:['events','event-list'],partners:['partners','partner-ways','partner-list','partner-form']};
  var mains=[document.getElementById('top'),document.getElementById('shop'),document.getElementById('events'),document.getElementById('partners')];
  function route(){
    var h=location.hash.slice(1), page='top';
    Object.keys(PAGES).forEach(function(k){if(PAGES[k].indexOf(h)>-1)page=k;});
    mains.forEach(function(m){m.hidden=(m.id!==page);});
    if(!h||h==='top'||h===page){window.scrollTo(0,0);return;}
    var el=document.getElementById(h); if(el) el.scrollIntoView();
  }
  window.addEventListener('hashchange',route); route();
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
