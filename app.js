/* Original dependency-free portfolio interactions. */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const home = $('#home'), cases = $$('.case'), cards = $$('.projects-grid > .project');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const read = key => { try { return localStorage.getItem('ad-portfolio-' + key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem('ad-portfolio-' + key, value); } catch {} };
  const themeColors = {daylight:'#f7f4ee',matrix:'#071713'};
  const themes = $$('[data-theme-choice]'), types = $$('[data-type-choice]');
  const settings = $('#appearance');
  const motion = $('.motion-toggle');
  let activeCase = null, filter = 'all', packetFrame = 0, packetRun = 0;
  function theme(value) {
    if (!Object.hasOwn(themeColors,value)) value = 'daylight';
    root.dataset.theme = value;
    $('meta[name="theme-color"]').content = themeColors[value];
    themes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeChoice === value)));
    save('theme-v2',value);
  }
  function typography(value) {
    if (!['modern','editorial','mono'].includes(value)) value = 'modern';
    root.dataset.type = value;
    types.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.typeChoice === value)));
    save('type',value);
  }
  function pause(value) {
    root.dataset.motion = value ? 'paused' : 'play';
    motion.setAttribute('aria-pressed',String(value));
    motion.textContent = value ? 'Resume animations' : 'Pause animations';
    save('paused',String(value));
    if (value && packetFrame) finishPacket();
  }
  function motionAllowed() { return !reduced.matches && root.dataset.motion !== 'paused'; }
  theme(read('theme-v2') || 'daylight'); typography(read('type') || 'modern');
  pause(read('paused') === 'true' || reduced.matches);
  themes.forEach(b => b.addEventListener('click',()=>theme(b.dataset.themeChoice)));
  types.forEach(b => b.addEventListener('click',()=>typography(b.dataset.typeChoice)));
  motion.addEventListener('click',()=>pause(root.dataset.motion !== 'paused'));
  settings.hidden = false;
  document.addEventListener('click',e=>{ if(settings.open && !settings.contains(e.target)) settings.open=false; });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && settings.open){settings.open=false;settings.querySelector('summary').focus();} });
  // Touch navigation is progressively enhanced: without JS the links remain visible.
  const menuToggle = $('#menu-toggle');
  const navigation = $('#main-navigation');
  const navWrap = $('.nav-wrap');
  const mobileNav = window.matchMedia('(max-width: 900px)');
  function setMenu(open) {
    const expanded = Boolean(open && mobileNav.matches);
    navWrap.dataset.menuOpen = String(expanded);
    menuToggle.setAttribute('aria-expanded', String(expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
    if (expanded) settings.open = false;
  }
  menuToggle.hidden = false;
  root.dataset.menuReady = 'true';
  setMenu(false);
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  settings.addEventListener('toggle', () => { if (settings.open) setMenu(false); });
  document.addEventListener('click', event => {
    if (navWrap.dataset.menuOpen === 'true' && !navigation.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navWrap.dataset.menuOpen === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });
  const onViewportChange = () => setMenu(false);
  if (mobileNav.addEventListener) mobileNav.addEventListener('change', onViewportChange);
  else if (mobileNav.addListener) mobileNav.addListener(onViewportChange);
  root.classList.add('motion-ready');
  const filterButtons = $$('.filters button'), search = $('#project-search');
  function applyFilter() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter === filter)));
    cards.forEach(card=>{
      card.hidden = (filter !== 'all' && card.dataset.kind !== filter) || !card.textContent.toLowerCase().includes(query);
      if (!card.hidden) count++;
    });
    $('#project-count').textContent = count + (count===1?' project':' projects');
    $('#filter-result').textContent = count + ' projects shown.';
    $('#empty-results').hidden = count !== 0;
  }
  filterButtons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;applyFilter();}));
  search.addEventListener('input',applyFilter);
  $('.filters').hidden=false; $('.project-toolbar').hidden=false; applyFilter();
  const nodes = {
    core:['Core router','Connects different networks and forwards packets using routing information.'],
    switch:['Network switch','Connects local devices and forwards Ethernet frames to the correct ports.'],
    security:['Security gateway','Applies traffic policies to control access between network segments.'],
    linux:['Linux host','Represents an endpoint running applications and network diagnostic tools.'],
    cloud:['Cloud VPC','Represents an isolated cloud network with subnets and routing boundaries.']
  };
  const nodeButtons = $$('[data-node]'), svgNodes = $$('[data-svg-node]');
  function chooseNode(name) {
    if (!Object.hasOwn(nodes,name)) return;
    nodeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.node===name)));
    svgNodes.forEach(n=>n.classList.toggle('active',n.dataset.svgNode===name));
    $('#node-title').textContent=nodes[name][0]; $('#node-description').textContent=nodes[name][1];
  }
  chooseNode('core'); nodeButtons.forEach(b=>b.addEventListener('click',()=>chooseNode(b.dataset.node)));
  svgNodes.forEach(node=>node.addEventListener('click',()=>chooseNode(node.dataset.svgNode)));
  $('.network-controls').hidden=false;
  const packet=$('#demo-packet'), send=$('#send-packet'), demo=$('#demo-status');
  function finishPacket() {
    if(packetFrame) cancelAnimationFrame(packetFrame);
    packetFrame=0; packetRun++; packet.setAttribute('opacity','0');
    send.disabled=false; demo.textContent='Demo complete: switch → core router → cloud VPC. This is a simulated path, not a real test.';
  }
  send.addEventListener('click',()=>{
    const points=[[100,100],[240,210],[380,320]];
    send.disabled=true;
    demo.textContent='Simulating a packet travelling from switch through core router to cloud…';
    if(!motionAllowed()){finishPacket();return;}
    const started=performance.now(), run=++packetRun;
    packet.setAttribute('opacity','1');
    function step(now){
      if(run!==packetRun)return;
      const t=Math.min((now-started)/1750,1), segment=t<.5?0:1, u=t<.5?t*2:(t-.5)*2;
      packet.setAttribute('cx',points[segment][0]+(points[segment+1][0]-points[segment][0])*u);
      packet.setAttribute('cy',points[segment][1]+(points[segment+1][1]-points[segment][1])*u);
      if(t<1)packetFrame=requestAnimationFrame(step);else finishPacket();
    }
    packetFrame=requestAnimationFrame(step);
  });
  reduced.addEventListener?.('change',()=>{if(reduced.matches)pause(true);});
  const topButton=$('#back-top');
  let scrolling=false;
  function updateScroll(){
    scrolling=false;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    root.style.setProperty('--scroll',String(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0));
    topButton.hidden=window.scrollY<450;
    const navLinks=$$('#main-navigation a[href^="#"]');
    let current='about';
    if(!home.hidden) {
      const threshold = Math.min(180, $('.header').getBoundingClientRect().height + 26);
      navLinks.forEach(a=>{const target=document.getElementById(a.getAttribute('href').slice(1));if(target&&target.getBoundingClientRect().top<=threshold)current=target.id;});
      if (max > 100 && window.scrollY >= max - 8) current = 'contact';
    }
    navLinks.forEach(a=>{if(!home.hidden&&a.getAttribute('href')==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  }
  window.addEventListener('scroll',()=>{if(!scrolling){scrolling=true;requestAnimationFrame(updateScroll);}}, {passive:true});
  window.addEventListener('resize',updateScroll);
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:motionAllowed()?'smooth':'instant'}));
  if('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){if(motionAllowed())entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}});
    },{threshold:.1});
    $$('.section-head,.skill,.projects-grid > .project,.startup-card,.contact').forEach((el,index)=>{
      el.style.setProperty('--reveal-delay', String((index%3)*65)+'ms');
      observer.observe(el);
    });
    // Pause continuous diagram animations while the visual is off-screen.
    const networkVisual = $('#network-visual');
    const visibility = new IntersectionObserver(entries => {
      entries.forEach(entry => networkVisual.classList.toggle('network-in-view',entry.isIntersecting));
    }, {threshold:0});
    visibility.observe(networkVisual);
    networkVisual.classList.add('visibility-managed');
  }
  function route(){
    const hash=location.hash, prefix='#/project/', id=hash.startsWith(prefix)?hash.slice(prefix.length):'';
    const selected=cases.find(item=>item.id==='case-'+id);
    const wasCase=activeCase!==null;
    setMenu(false);
    activeCase=selected||null;home.hidden=Boolean(selected);
    cases.forEach(item=>{item.hidden=item!==selected;});
    if(selected){
      document.title=selected.querySelector('h1').textContent+' | Abiru Dinuwara';
      selected.tabIndex=-1;selected.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
      if (motionAllowed()) { selected.classList.remove('case-enter'); void selected.offsetWidth; selected.classList.add('case-enter'); }
    }else{
      document.title='Abiru Dinuwara | Network Engineering Portfolio';
      if(hash==='#/'||hash===''||hash.startsWith(prefix))window.scrollTo({top:0,behavior:'instant'});
      else if(wasCase){const target=document.getElementById(hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView());}
    }
    requestAnimationFrame(updateScroll);
  }
  window.addEventListener('hashchange',route);route();
})();