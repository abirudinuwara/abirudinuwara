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
    if (!Object.hasOwn(themeColors,value)) value = 'matrix';
    root.dataset.theme = value;
    $('meta[name="theme-color"]').content = themeColors[value];
    themes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeChoice === value)));
    save('theme',value);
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
  theme(read('theme') || 'matrix'); typography(read('type') || 'modern');
  pause(read('paused') === 'true' || reduced.matches);
  themes.forEach(b => b.addEventListener('click',()=>theme(b.dataset.themeChoice)));
  types.forEach(b => b.addEventListener('click',()=>typography(b.dataset.typeChoice)));
  motion.addEventListener('click',()=>pause(root.dataset.motion !== 'paused'));
  settings.hidden = false;
  document.addEventListener('click',e=>{ if(settings.open && !settings.contains(e.target)) settings.open=false; });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && settings.open){settings.open=false;settings.querySelector('summary').focus();} });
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
  const output=document.getElementById('terminal-output');
  const form=document.getElementById('terminal-form');
  const input=document.getElementById('terminal-input');
  form.hidden=false;
  document.querySelector('.terminal-shortcuts').hidden=false;
  const replies={
    help:['Available commands: help, whoami, skills, projects, startup, ping, clear.'],
    whoami:['Abiru Dinuwara | Computer Science undergraduate | Aspiring Network Engineer | Co-founder, Quadcore IT'],
    skills:['Networking: TCP/IP, Cisco, VLANs, routing, DHCP, DNS','Security: Wireshark, Linux, Kali Linux, access controls','Cloud: AWS architecture | Automation: Python, Ansible, Git','Web & data: HTML, CSS, JavaScript, Figma, C/C++ fundamentals, Power BI'],
    projects:['Market4U.lk (client website in progress)','PixelForge, Smart Time & Leave Management System, Network Analysis & Cybersecurity Labs (academic work)','CivicPulse and Readify (published case studies)'],
    startup:['Quadcore IT | Co-founder, Aug 2026 – Present','Collaborative client web development, including Market4U.lk.'],
    ping:['Simulated test: core router → switch','Packet delivered in demo. No real network request was made.']
  };
  function line(value,className){const p=document.createElement('p');p.textContent=value;if(className)p.className=className;output.append(p);}
  function command(value){
    const key=value.trim().toLowerCase();
    if(!key)return;
    if(key==='clear'){output.replaceChildren();return;}
    line('visitor@ad:~$ '+value,'command');
    if(Object.prototype.hasOwnProperty.call(replies,key)){replies[key].forEach(value=>line(value));}
    else{line('Unknown command. Type help for available options.');}
    while(output.children.length>80)output.firstElementChild.remove();
    output.scrollTop=output.scrollHeight;
  }
  form.addEventListener('submit',event=>{event.preventDefault();command(input.value);input.value='';});
  document.querySelectorAll('[data-command]').forEach(button=>button.addEventListener('click',()=>command(button.dataset.command)));

  const topButton=$('#back-top');
  let scrolling=false;
  function updateScroll(){
    scrolling=false;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    root.style.setProperty('--scroll',String(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0));
    topButton.hidden=window.scrollY<450;
    const navLinks=$$('nav a[href^="#"]');
    let current='about';
    if(!home.hidden) navLinks.forEach(a=>{const target=document.getElementById(a.getAttribute('href').slice(1));if(target&&target.getBoundingClientRect().top<=125)current=target.id;});
    navLinks.forEach(a=>{if(!home.hidden&&a.getAttribute('href')==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  }
  window.addEventListener('scroll',()=>{if(!scrolling){scrolling=true;requestAnimationFrame(updateScroll);}}, {passive:true});
  window.addEventListener('resize',updateScroll);
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:motionAllowed()?'smooth':'instant'}));
  if('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){if(motionAllowed())entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}});
    },{threshold:.1});
    $$('.section-head,.skill,.projects-grid > .project,.roadmap li').forEach(el=>observer.observe(el));
  }
  function route(){
    const hash=location.hash, prefix='#/project/', id=hash.startsWith(prefix)?hash.slice(prefix.length):'';
    const selected=cases.find(item=>item.id==='case-'+id);
    const wasCase=activeCase!==null;
    activeCase=selected||null;home.hidden=Boolean(selected);
    cases.forEach(item=>{item.hidden=item!==selected;});
    if(selected){
      document.title=selected.querySelector('h1').textContent+' | Abiru Dinuwara';
      selected.tabIndex=-1;selected.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
    }else{
      document.title='Abiru Dinuwara | Network Engineering Portfolio';
      if(hash==='#/'||hash===''||hash.startsWith(prefix))window.scrollTo({top:0,behavior:'instant'});
      else if(wasCase){const target=document.getElementById(hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView());}
    }
    requestAnimationFrame(updateScroll);
  }
  window.addEventListener('hashchange',route);route();
})();