/* Page behaviour, lifted verbatim from the approved pages and served as a
   file so it is cached once across every landing page. It runs after the
   markup is in the DOM, which is what it assumed when it sat at the end
   of the body. */
(function(){
  // Shared lead submission used by every landing-page enquiry form.
  window.submitLPLead = async function(payload, form, errorEl, button) {
    var originalLabel = button ? button.textContent : "";
    if (button) {
      button.disabled = true;
      button.textContent = "Submitting...";
    }

    var tracking = {};
    try {
      var params = new URLSearchParams(window.location.search);
      ["utm_source","utm_medium","utm_campaign","utm_term","utm_id"].forEach(function(key) {
        var value = params.get(key);
        if (value) tracking[key] = value;
      });
    } catch (_) {}

    var finalPayload = Object.assign({}, tracking, payload, {
      landing_page: window.location.pathname,
      referrer: document.referrer || "",
    });

    try {
      var response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalPayload),
      });
      var result = await response.json();

      if (!response.ok || !result.success || !result.saved) {
        throw new Error(result.error || "Unable to submit your enquiry. Please try again.");
      }

      window.location.assign("/thank-you/");
      return true;
    } catch (error) {
      console.error("[landing page] lead submission failed:", error);
      if (errorEl) {
        errorEl.textContent = error.message || "Something went wrong. Please try again.";
        errorEl.classList.add("on");
      } else {
        window.alert(error.message || "Something went wrong. Please try again.");
      }
      if (button) {
        button.disabled = false;
        button.textContent = originalLabel;
      }
      return false;
    }
  };

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='hero-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var form=document.getElementById('form'), done=document.getElementById('done'), err=document.getElementById('err');
  if(!form) return;
  var req=['nm','em','site','ph','spend','svc','msg'];
  function check(){
    var ok=true;
    req.forEach(function(id){
      var el=document.getElementById(id), v=(el.value||'').trim();
      var bad = !v || (id==='em' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
      el.classList.toggle('bad', bad);
      if(bad) ok=false;
    });
    return ok;
  }
  req.forEach(function(id){
    var el=document.getElementById(id);
    el.addEventListener('input', function(){ el.classList.remove('bad'); err.classList.remove('on'); });
    el.addEventListener('change', function(){ el.classList.remove('bad'); });
  });
  form.addEventListener('submit', async function(e){
    e.preventDefault();
    if(!check()){ err.classList.add('on'); return; }
    var payload = {};
    req.forEach(function(id){
      var field = document.getElementById(id);
      if(field) payload[field.name] = field.value.trim();
    });
    payload.source_form = 'seo_agency_hero_form';
    await window.submitLPLead(
      payload,
      form,
      err,
      form.querySelector('button[type="submit"]')
    );
  });
})();

})(window.document.getElementById('sec-hero'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='brands-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.08});
  var el=document.getElementById('b1'); if(el) io.observe(el);
})();

})(window.document.getElementById('sec-brands'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='person-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.18});
  ['card','copy'].forEach(function(id){ io.observe(document.getElementById(id)); });
})();

})(window.document.getElementById('sec-person'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='nums-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  },{threshold:.3});
  document.querySelectorAll('.stat').forEach(function(s){ io.observe(s); });

  function countUp(el){
    var target = parseInt(el.dataset.count,10);
    var prefix = el.dataset.prefix || '';
    var suffix = el.dataset.suffix || '';
    if(reduced || !target){ el.textContent = prefix + target + suffix; return; }
    var dur = 1400, t0 = null;
    function step(t){
      if(!t0) t0 = t;
      var p = Math.min((t - t0)/dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var seen = new WeakSet();
  var io2 = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting && !seen.has(e.target)){ seen.add(e.target); countUp(e.target); }
    });
  },{threshold:.4});
  document.querySelectorAll('.value').forEach(function(v){ io2.observe(v); });
})();

})(window.document.getElementById('sec-nums'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='q-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  /* ---------- per-page configuration ---------- */
  var CONFIG = {
    'seo': {
      title:'What is your biggest search problem?',
      chips:['Traffic is up, enquiries are not','We only rank for our own name','An agency sends reports, nothing moves','AI answers took our clicks'],
      samples:['Sessions have doubled this year and the enquiry count has not moved…',
               'We rank for our brand and almost nothing a new buyer would type…',
               'We have paid for SEO for eight months and I cannot point at what changed…']
    },
    'home': {
      title:'What is the biggest problem in your account?',
      chips:['Spend is up, revenue is not','CAC broke when we scaled','Leads are cheap but unqualified','Not sure where the waste is'],
      samples:['We are spending 18 lakh a month and I cannot tell what is actually working…',
               'ROAS looks fine but new customer revenue has been flat for two quarters…',
               'Sales says the leads are junk, the dashboard says CPL improved…']
    },
    'performance-marketing': {
      title:'What is your biggest search problem?',
      chips:['Spend is up, revenue is not','CAC broke when we scaled','Budget split across channels','Every channel looks fine, blended CAC does not'],
      samples:['We are spending 18 lakh a month and I cannot tell what is actually working…',
               'Google says it is working, Meta says it is working, blended CAC keeps rising…',
               'We want to double spend next quarter and I am not sure the economics hold…']
    },
    'google-ads': {
      title:'What is your biggest Google Ads problem?',
      chips:['Performance Max is a black box','Search terms look wasteful','Too dependent on brand','CPCs keep climbing'],
      samples:['PMax is eating the budget and I cannot see what it is actually buying…',
               'Most of our conversions look like brand traffic we would have got anyway…',
               'Spend went up 40% this quarter, conversions did not move…']
    },
    'meta-ads': {
      title:'What is your biggest Meta Ads problem?',
      chips:['Scaling broke performance','Creative burns too fast','CAC rising month on month','Audiences feel exhausted'],
      samples:['It worked at 4 lakh a month, at 12 the CAC nearly doubled…',
               'Every new creative works for four days and then dies…',
               'We keep finding new audiences and the numbers keep getting worse…']
    },
    'linkedin-ads': {
      title:'What is your biggest LinkedIn Ads problem?',
      chips:['CPLs are very high','Leads are not the right seniority','Pipeline is not moving','Not sure LinkedIn is right for us'],
      samples:['Our CPL is 4,000 and sales says most of them are not decision makers…',
               'We get form fills but nothing reaches pipeline…',
               'We are spending on LinkedIn because B2B, not because we proved it works…']
    },
    'measurement': {
      title:'What is your biggest measurement problem?',
      chips:['Platforms disagree with each other','Not sure what to optimise to','Offline conversions are missing','Reporting nobody trusts'],
      samples:['Google, Meta and GA4 all report different numbers and nobody trusts any of them…',
               'We optimise to form fills but the business cares about qualified pipeline…',
               'Our CRM data never makes it back into the ad platforms…']
    },
    'conversion': {
      title:'What is your biggest conversion problem?',
      chips:['Traffic is fine, conversion is not','Landing pages underperform','Checkout drop-off','Form quality is poor'],
      samples:['We are paying for the traffic and losing it on the page…',
               'Conversion rate has not moved in a year despite more spend…',
               'People reach checkout and leave, and I do not know why…']
    },
    'search-ai': {
      title:'What is your biggest search and AI visibility problem?',
      chips:['We do not show up in AI answers','Rankings have dropped','Competitors get cited, we do not','Not sure where to start'],
      samples:['When I ask ChatGPT about our category, our competitors come up and we do not…',
               'Organic traffic is falling and I think AI answers are part of it…',
               'We rank but nobody clicks any more…']
    },
    'audit': {
      title:'What would you want the audit to answer?',
      chips:['Where the waste is','Whether to scale or fix','If the agency is doing a good job','Why performance stalled'],
      samples:['I want an independent view before I renew with our current agency…',
               'We are about to double the budget and I want a second opinion first…',
               'Something is wrong and I cannot tell if it is the account, tracking or the offer…']
    },
    'blog': {
      title:'What are you working through right now?',
      chips:['A problem in my account','A decision I am stuck on','Something I read here','Just exploring'],
      samples:['I read this and I think we have the same problem, but bigger…',
               'I am trying to work out whether to scale or fix first…']
    }
  };

  var sec=document.querySelector('.ask-sec'),
      ctx=sec.getAttribute('data-context')||'home',
      cfg=CONFIG[ctx]||CONFIG.home;

  document.getElementById('askTitle').textContent = cfg.title;

  var chipsEl=document.getElementById('chips');
  cfg.chips.forEach(function(t){
    var b=document.createElement('button');
    b.type='button'; b.className='chip'; b.textContent=t;
    chipsEl.appendChild(b);
  });

  var ta=document.getElementById('problem'), send=document.getElementById('send'),
      s1=document.getElementById('s1'), s2=document.getElementById('s2'), s3=document.getElementById('s3'),
      recapText=document.getElementById('recapText'), edit=document.getElementById('edit'),
      submit=document.getElementById('submit');

  /* typed placeholder */
  var si=0,ci=0,typing=true,paused=0,stopped=false;
  function tick(){
    if(stopped) return;
    var s=cfg.samples[si];
    if(paused>0){paused--;}
    else if(typing){ ci++; if(ci>=s.length){typing=false;paused=34;} }
    else{ ci-=2; if(ci<=0){ci=0;typing=true;si=(si+1)%cfg.samples.length;paused=4;} }
    ta.setAttribute('placeholder', s.slice(0,ci)+(typing?'|':''));
    setTimeout(tick, typing?42:18);
  }
  tick();
  function stopPlaceholder(){ stopped=true; ta.setAttribute('placeholder','Describe it in a line or two…'); }

  function sync(){
    ta.style.height='auto'; ta.style.height=Math.max(128, ta.scrollHeight)+'px';
    send.classList.toggle('ready', ta.value.trim().length>=12);
  }
  ta.addEventListener('input', sync);
  ta.addEventListener('focus', stopPlaceholder);

  chipsEl.addEventListener('click', function(e){
    var c=e.target.closest('.chip'); if(!c) return;
    stopPlaceholder();
    ta.value=c.textContent.trim()+': ';
    ta.focus(); sync();
  });

  function show(from,to){
    from.classList.add('gone');
    setTimeout(function(){
      from.classList.add('hidden'); from.classList.remove('gone');
      to.classList.remove('hidden'); to.classList.add('enter');
      requestAnimationFrame(function(){requestAnimationFrame(function(){to.classList.remove('enter');});});
    },300);
  }
  function next(){
    if(ta.value.trim().length<12){ ta.focus(); return; }
    recapText.textContent=ta.value.trim();
    show(s1,s2);
    setTimeout(function(){document.getElementById('name').focus();},400);
  }
  send.addEventListener('click', next);
  ta.addEventListener('keydown', function(e){
    if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();next();}
  });
  edit.addEventListener('click', function(){ show(s2,s1); setTimeout(function(){ta.focus();},400); });

  submit.addEventListener('click', async function(){
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var website = document.getElementById('site').value.trim();
    var spend = document.getElementById('spend').value;
    if(!name || !email || !/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)){
      window.alert('Please enter your name and a valid work email.');
      return;
    }
    var payload={
      context: ctx,
      problem: ta.value.trim(),
      name: name,
      email: email,
      website: website,
      spend: spend,
      source_form: 'seo_problem_prompt'
    };
    await window.submitLPLead(payload, null, null, submit);
  });

  sync();
})();

})(window.document.getElementById('sec-q'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='results-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

})(window.document.getElementById('sec-results'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='work-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  function tween(from,to,dur,cb){
    var t0=null;
    function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);
      cb(from+(to-from)*e);if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  }
  function runAlloc(v){
    var rows=[].slice.call(v.querySelectorAll('.arow')),flipped=false;
    function go(){flipped=!flipped;
      rows.forEach(function(r,idx){
        var a=+r.dataset.from,b=+r.dataset.to,from=flipped?a:b,to=flipped?b:a;
        r.querySelector('i').style.width=to+'%';
        tween(from,to,2200,function(val){r.querySelector('.pc').textContent=Math.round(val)+'%';});
        r.classList.toggle('up',flipped&&idx===0);
      });}
    setTimeout(go,500);setInterval(go,5400);
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);
    var v=e.target.querySelector('.viz');if(!v)return;
    if(v.classList.contains('alloc'))return runAlloc(v);
    if(v.classList.contains('graph')){
      setTimeout(function(){v.classList.add('on');},700);
      setInterval(function(){v.classList.toggle('on');},5200);return;}
    if(v.classList.contains('conv')){
      var n=v.querySelector('[data-count]'),hi=+n.dataset.count,lo=1.8,up=false;
      function go(){up=!up;v.classList.toggle('on',up);
        tween(up?lo:hi,up?hi:lo,1800,function(val){n.textContent=val.toFixed(1)+'%';});}
      setTimeout(go,600);setInterval(go,4800);return;}
    if(v.classList.contains('ask')){
      var srcs=[].slice.call(v.querySelectorAll('.src'));
      function go(){v.classList.remove('on');
        srcs.forEach(function(s,i){s.style.transitionDelay=(i*0.22)+'s';});
        setTimeout(function(){v.classList.add('on');},260);}
      setTimeout(go,600);setInterval(go,5600);return;}
  });},{threshold:.25});
  document.querySelectorAll('.cell').forEach(function(c){io.observe(c);});
})();

})(window.document.getElementById('sec-work'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='why-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var cs=document.querySelectorAll('.cell');
  function play(el){ el.classList.add('go'); }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){
      var i=Array.prototype.indexOf.call(cs,e.target);
      e.target.style.animationDelay=((i%3)*0.09)+'s';
      e.target.classList.add('in');
      setTimeout(function(){ play(e.target); }, 180+(i%3)*90);
      io.unobserve(e.target);} });
  },{threshold:.3});
  cs.forEach(function(c){ io.observe(c); });
})();

})(window.document.getElementById('sec-why'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='words-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var stage=document.getElementById('stage');
  var track=document.getElementById('track');
  var slides=[].slice.call(track.querySelectorAll('.slide'));
  var cur=document.getElementById('cur');
  var i=0, drag=false, x0=0, dx=0, base=0;

  function step(){
    var r=slides[0].getBoundingClientRect();
    var gap=parseFloat(getComputedStyle(track).gap)||0;
    return r.width+gap;
  }
  function place(px){ track.style.transform='translate3d('+px+'px,0,0)'; }
  function go(n){
    i=Math.max(0,Math.min(n,slides.length-1));
    base=-i*step(); place(base);
    slides.forEach(function(s,k){ s.classList.toggle('on',k===i); });
    cur.textContent=('0'+(i+1)).slice(-2);
    document.getElementById('prev').disabled=(i===0);
    document.getElementById('next').disabled=(i===slides.length-1);
  }

  document.getElementById('prev').addEventListener('click',function(){ go(i-1); });
  document.getElementById('next').addEventListener('click',function(){ go(i+1); });
  stage.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){ e.preventDefault(); go(i-1); }
    if(e.key==='ArrowRight'){ e.preventDefault(); go(i+1); }
  });

  function down(x){ drag=true; x0=x; dx=0; stage.classList.add('drag'); }
  function move(x){ if(!drag) return; dx=x-x0; place(base+dx); }
  function up(){
    if(!drag) return; drag=false; stage.classList.remove('drag');
    var t=step()*0.18;
    if(dx<-t) go(i+1); else if(dx>t) go(i-1); else go(i);
  }
  stage.addEventListener('pointerdown',function(e){
    if(e.target.closest('a,button')) return;
    down(e.clientX); stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',function(e){ if(drag){ e.preventDefault(); move(e.clientX); } });
  stage.addEventListener('pointerup',up);
  stage.addEventListener('pointercancel',up);
  stage.addEventListener('dragstart',function(e){ e.preventDefault(); });

  window.addEventListener('resize',function(){ go(i); });
  go(0);

  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.15});
  io.observe(stage);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(function(){ go(i); }); }
})();

})(window.document.getElementById('sec-words'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='think-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var split=document.getElementById('h2x');
  var list=document.querySelector('.list');
  var items=[].slice.call(document.querySelectorAll('.item'));

  // Both columns finish on the same line: size them to the tallest panel.
  function sizeSplit(){
    if(window.matchMedia('(max-width:900px)').matches){
      split.style.minHeight=''; list.style.minHeight=''; return;
    }
    var max=0;
    items.forEach(function(o){ max=Math.max(max, o.querySelector('.pane').offsetHeight); });
    if(max){ split.style.minHeight=max+'px'; list.style.minHeight=max+'px'; }
  }
  var rt=null;
  window.addEventListener('resize', function(){ clearTimeout(rt); rt=setTimeout(sizeSplit,150); });
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(sizeSplit);
  setTimeout(sizeSplit, 350);
  var DUR=9000, timer=null, stopped=false, cur=0;

  function play(it){
    var pin=it.querySelector('.pin');
    pin.classList.remove('go'); void pin.offsetWidth; pin.classList.add('go');
  }
  function sel(i, manual){
    cur=i;
    items.forEach(function(o,k){
      var on=k===i;
      o.classList.toggle('on',on);
      o.classList.toggle('timed', on && !stopped);
      o.querySelector('.it').setAttribute('aria-expanded',on?'true':'false');
      if(!on) o.querySelector('.pin').classList.remove('go');
    });
    play(items[i]);
    if(manual){ stopped=true; clearTimeout(timer); items.forEach(function(o){o.classList.remove('timed');}); }
    else { clearTimeout(timer);
           if(!stopped) timer=setTimeout(function(){ sel((i+1)%items.length); }, DUR); }
    if(manual && window.matchMedia('(max-width:900px)').matches){
      var r=items[i].getBoundingClientRect();
      if(r.top<64) items[i].scrollIntoView({behavior:'smooth',block:'start'});
    }
  }
  items.forEach(function(it,i){
    var btn=it.querySelector('.it');
    btn.addEventListener('click', function(){ sel(i,true); });
    btn.addEventListener('keydown', function(e){
      var n=null;
      if(e.key==='ArrowDown'||e.key==='ArrowRight') n=(i+1)%items.length;
      if(e.key==='ArrowUp'||e.key==='ArrowLeft') n=(i-1+items.length)%items.length;
      if(n!==null){ e.preventDefault(); sel(n,true); items[n].querySelector('.it').focus(); }
    });
  });
  // pause the rotation while someone is reading
  split.addEventListener('mouseenter', function(){
    if(stopped) return; split.classList.add('paused'); clearTimeout(timer);
  });
  split.addEventListener('mouseleave', function(){
    if(stopped) return; split.classList.remove('paused');
    timer=setTimeout(function(){ sel((cur+1)%items.length); }, 2600);
  });

  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        if(e.target===split){
          var auto=!window.matchMedia('(prefers-reduced-motion: reduce)').matches
                 && !window.matchMedia('(max-width:900px)').matches;
          if(!auto) stopped=true;
          sel(0);
        }
        io.unobserve(e.target);
      }
    });
  },{threshold:.12});
  ['h1','h2x','h3'].forEach(function(id,k){
    var el=document.getElementById(id); if(!el) return;
    el.style.animationDelay=(k*0.08)+'s'; io.observe(el);
  });
})();

})(window.document.getElementById('sec-think'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='fit-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('in');}); return; }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12});
  els.forEach(function(e){ io.observe(e); });
})();

})(window.document.getElementById('sec-fit'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='start-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var form=document.getElementById('form');
  if(!form) return;
  var done=document.getElementById('done');


  var SID='';
  var err=document.getElementById('ferr');
  var req=['nm','em','site','ph','spend','svc','msg'];
  function el(id){ return document.getElementById(SID+id); }
  function check(){
    var ok=true;
    req.forEach(function(id){
      var e=el(id); if(!e) return;
      var v=(e.value||'').trim();
      var bad = !v || (id==='em' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
      e.classList.toggle('bad', bad);
      if(bad) ok=false;
    });
    return ok;
  }
  req.forEach(function(id){
    var e=el(id); if(!e) return;
    e.addEventListener('input', function(){ e.classList.remove('bad'); err.classList.remove('on'); });
    e.addEventListener('change', function(){ e.classList.remove('bad'); err.classList.remove('on'); });
  });
  function payload(){
    var o={};
    req.forEach(function(id){ var e=el(id); if(e) o[e.name]=e.value; });
    return o;
  }

  form.addEventListener('submit', async function(e){
    e.preventDefault();
    if(!check()){ err.classList.add('on'); return; }
    var lead = payload();
    lead.source_form = 'seo_landing_start_form';
    await window.submitLPLead(
      lead,
      form,
      err,
      form.querySelector('button[type="submit"]')
    );
  });

  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.12});
  ['f1','f2'].forEach(function(id,k){
    var el=document.getElementById(id); if(!el) return;
    el.style.animationDelay=(k*0.08)+'s'; io.observe(el);
  });
})();

})(window.document.getElementById('sec-start'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='ask-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.1});
  ['q1','q2','q3'].forEach(function(id,k){
    var el=document.getElementById(id); if(!el) return;
    el.style.animationDelay=(k*0.08)+'s'; io.observe(el);
  });
})();


(function(){
  [].slice.call(document.querySelectorAll('.qa')).forEach(function(q){
    var btn=q.querySelector('.qt');
    btn.addEventListener('click',function(){
      var open=q.classList.toggle('open');
      btn.setAttribute('aria-expanded', open?'true':'false');
    });
  });
})();

})(window.document.getElementById('sec-ask'), window.document);

(function(ROOT,_d){
  if(!ROOT) return;
  var PFX='ft-';
  var document={
    getElementById:function(id){ return ROOT.querySelector('#'+PFX+id); },
    querySelector:function(s){ return ROOT.querySelector(s); },
    querySelectorAll:function(s){ return ROOT.querySelectorAll(s); },
    createElement:function(t){ return _d.createElement(t); },
    addEventListener:function(){ return _d.addEventListener.apply(_d,arguments); },
    get body(){ return _d.body; }, get documentElement(){ return _d.documentElement; },
    get fonts(){ return _d.fonts; }, get activeElement(){ return _d.activeElement; }
  };

(function(){
  var band = document.getElementById('band');
  if(!band || !window.matchMedia || !matchMedia('(hover:hover)').matches) return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var x=0, y=0, queued=false;
  function paint(){
    queued=false;
    band.style.setProperty('--mx', x+'px');
    band.style.setProperty('--my', y+'px');
  }
  band.addEventListener('pointermove', function(e){
    var r=band.getBoundingClientRect();
    x=e.clientX-r.left; y=e.clientY-r.top;
    if(!queued){ queued=true; requestAnimationFrame(paint); }
  });
  band.addEventListener('pointerenter', function(){ band.classList.add('lit'); });
  band.addEventListener('pointerleave', function(){ band.classList.remove('lit'); });
})();

(function(){
  var el = document.getElementById('f1');
  if(!el) return;
  if(!('IntersectionObserver' in window)){ el.classList.add('in'); return; }
  new IntersectionObserver(function(es, o){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); o.unobserve(e.target); } });
  }, {threshold:.18}).observe(el);
})();

})(window.document.getElementById('sec-ft'), window.document);
;
(function(){
  var dock=document.getElementById('ctaDock');
  var hero=document.getElementById('sec-hero');
  if(!dock) return;
  function at(){
    var past = hero ? (window.scrollY > hero.offsetHeight * 0.75) : (window.scrollY > 600);
    // hide it over the form and over the footer, where the real fields and the
    // footer's own buttons already are. Two Schedule a call buttons stacked on
    // top of each other is worse than none.
    var over=false, ids=['sec-start','sec-ft'];
    for(var i=0;i<ids.length;i++){
      var el=document.getElementById(ids[i]);
      if(!el) continue;
      var r=el.getBoundingClientRect();
      if(r.top < window.innerHeight * 0.9 && r.bottom > 0){ over=true; break; }
    }
    dock.classList.toggle('on', past && !over);
    dock.setAttribute('aria-hidden', (past && !over) ? 'false' : 'true');
  }
  at();
  window.addEventListener('scroll', at, {passive:true});
  window.addEventListener('resize', at);
})();
;
/* Successful submissions redirect locally in submitLPLead(). */
;
(function(){
  var m=document.getElementById('calM'); if(!m) return;
  var loaded=false, lastFocus=null;
  function load(){
    if(loaded) return; loaded=true;
    var sc=document.createElement('script');
    sc.src='https://assets.calendly.com/assets/external/widget.js';
    sc.async=true; document.body.appendChild(sc);
  }
  function open(trigger){
    lastFocus=trigger||null;
    m.classList.add('on'); m.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow='hidden';
    load();                      /* panel is visible first, so the widget sizes correctly */
  }
  function close(){
    m.classList.remove('on'); m.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow='';
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click', function(e){
    if(!e.target.closest) return;
    var a=e.target.closest('a[data-cta="meeting"]');
    if(a){ e.preventDefault(); open(a); return; }
    if(e.target.closest('[data-calclose]')) close();
  }, true);
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && m.classList.contains('on')) close();
  });
})();
;
(function(){
  /* Routes that have no page behind them. Rather than ship dead links on a no-exit
     landing page, every one of them opens the enquiry modal with its own context. */
  var ROUTES = {
    '/performance-marketing/':'Performance marketing',
    '/google-ads/':'Google Ads',
    '/meta-ads/':'Meta Ads',
    '/linkedin-ads/':'LinkedIn Ads',
    '/measurement/':'Measurement and tracking',
    '/conversion/':'Landing pages and conversion',
    '/search-visibility/':'Search and AI visibility',
    '/work/':'Case studies',
    '#audit':'Account audit'
  };
  var mdl=document.getElementById('mdl'), form=document.getElementById('mdlF'),
      done=document.getElementById('mdlD'), err=document.getElementById('mdlE'),
      tag=document.getElementById('mdlTag'), ttl=document.getElementById('mdlT'),
      ctx='General', last=null;

  function open(label, trigger){
    ctx = label || 'Site review'; last = trigger || null;
    tag.textContent = ctx;
    ttl.textContent = ctx === 'Account audit'
      ? 'Ask us for the audit.' : 'Tell us what the account is doing.';
    form.classList.remove('off'); done.classList.remove('on'); err.classList.remove('on');
    mdl.classList.add('on'); mdl.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    setTimeout(function(){ document.getElementById('m-nm').focus(); }, 60);
  }
  function close(){
    mdl.classList.remove('on'); mdl.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
    if(last && last.focus) last.focus();
  }

  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[data-ask]');
    if(a){ e.preventDefault(); open(a.getAttribute('data-ask'), a); return; }
    if(e.target.closest && e.target.closest('[data-close]')) close();
  });
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && mdl.classList.contains('on')) close();
  });


  var SID='m-';
  var req=['nm','em','site','ph','spend','svc','msg'];
  function el(id){ return document.getElementById(SID+id); }
  function check(){
    var ok=true;
    req.forEach(function(id){
      var e=el(id); if(!e) return;
      var v=(e.value||'').trim();
      var bad = !v || (id==='em' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
      e.classList.toggle('bad', bad);
      if(bad) ok=false;
    });
    return ok;
  }
  req.forEach(function(id){
    var e=el(id); if(!e) return;
    e.addEventListener('input', function(){ e.classList.remove('bad'); err.classList.remove('on'); });
    e.addEventListener('change', function(){ e.classList.remove('bad'); err.classList.remove('on'); });
  });
  function payload(){
    var o={};
    req.forEach(function(id){ var e=el(id); if(e) o[e.name]=e.value; });
    return o;
  }

  form.addEventListener('submit', async function(e){
    e.preventDefault();
    if(!check()){ err.classList.add('on'); return; }
    var p=payload();
    p.interest=ctx;
    p.source_form='seo_landing_modal_form';
    await window.submitLPLead(
      p,
      form,
      err,
      form.querySelector('button[type="submit"]')
    );
  });
})();
;
(function(){
})();
;
(function(){
  var bar=document.getElementById('sbar'), nav=document.getElementById('sbarNav');
  if(!bar) return;
  var links=[].slice.call(nav.querySelectorAll('a'));
  var secs=links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  var hero=document.getElementById('sec-hero');
  var queued=false, cur=-1;

  function tick(){
    queued=false;
    var y=window.scrollY||window.pageYOffset;
    var past = hero ? y > hero.getBoundingClientRect().height * 0.75 : y > 700;
    bar.classList.toggle('on', past);
    bar.setAttribute('aria-hidden', past ? 'false' : 'true');


    /* whichever section owns the point a third down the viewport */
    /* offsetTop is relative to the section wrapper, so measure against the document */
    var probe=window.innerHeight*0.33, idx=-1;
    for(var i=0;i<secs.length;i++){
      var s=secs[i];
      if(s && s.getBoundingClientRect().top<=probe) idx=i;
    }
    if(idx!==cur){
      if(cur>-1) links[cur].classList.remove('act');
      if(idx>-1) links[idx].classList.add('act');
      cur=idx;
    }
  }
  window.addEventListener('scroll', function(){
    if(!queued){ queued=true; requestAnimationFrame(tick); }
  }, {passive:true});
  window.addEventListener('resize', tick);
  tick();
})();
})();
