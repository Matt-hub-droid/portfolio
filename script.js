// EDIT HERE: Replace each placeholder concept with a real project when ready.
// You can change the title, description, tools, category, and nextSteps.
// When you've finished a project, set placeholder: false and replace nextSteps
// with truthful project highlights. Add a real project URL in link (optional).
const projects = [
  {
    id: 'excel-dashboard',
    title: 'Business Performance Dashboard',
    category: 'excel',
    tools: ['Excel', 'PivotTables', 'Dashboards'],
    description: 'An example dashboard concept for tracking revenue, costs, growth, and key business performance metrics.',
    visual: 'bars',
    placeholder: true,
    nextSteps: ['Find a public or synthetic business dataset', 'Clean and analyze data using Excel', 'Build a dashboard and explain the key findings'],
    link: ''
  },
  {
    id: 'powerbi-sales',
    title: 'Sales & Customer Insights',
    category: 'powerbi',
    tools: ['Power BI', 'Visualization', 'DAX'],
    description: 'An example interactive report concept exploring sales trends, product performance, and customer segments.',
    visual: 'line',
    placeholder: true,
    nextSteps: ['Prepare a dataset and define questions', 'Model the data in Power BI', 'Create interactive charts and a short findings summary'],
    link: ''
  },
  {
    id: 'sql-customers',
    title: 'Customer Behavior Analysis',
    category: 'sql',
    tools: ['SQL', 'Joins', 'CTEs'],
    description: 'An example SQL case study concept investigating purchasing patterns and returning-customer behavior.',
    visual: 'code',
    placeholder: true,
    nextSteps: ['Load a sample customer/orders dataset', 'Write SQL queries with joins and aggregates', 'Publish queries and a readable interpretation'],
    link: ''
  },
  {
    id: 'business-revenue',
    title: 'Rental Revenue Optimization',
    category: 'business',
    tools: ['Business Analytics', 'Excel', 'Strategy'],
    description: 'An example concept studying seasonal demand, occupancy, and pricing for a rental-property business.',
    visual: 'metrics',
    placeholder: true,
    nextSteps: ['Use anonymized or synthetic rental data only', 'Explore seasonality, occupancy, and pricing', 'Present defensible recommendations without disclosing private business data'],
    link: ''
  }
];

const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function projectVisual(type) {
  if(type === 'bars') return '<div class="mini-window"><div class="mini-top"><span>REVENUE OVERVIEW</span><span>EXAMPLE CHART</span></div><div class="mini-bars"><b></b><b></b><b></b><b></b><b></b><b></b></div></div>';
  if(type === 'line') return '<div class="mini-window"><div class="mini-top"><span>CUSTOMER TRENDS</span><span>EXAMPLE CHART</span></div><div class="mini-line"><svg viewBox="0 0 300 85" aria-hidden="true"><path d="M0 71 Q28 55 44 62 T88 42 T132 54 T170 30 T210 35 T253 20 T300 7" fill="none" stroke="#9ab1ff" stroke-width="3"/><path d="M0 71 Q28 55 44 62 T88 42 T132 54 T170 30 T210 35 T253 20 T300 7 L300 85 L0 85Z" fill="#8baaff20"/></svg></div></div>';
  if(type === 'code') return '<div class="mini-window sql"><div class="mini-top"><span>analysis.sql</span><span>EXAMPLE QUERY</span></div><div class="mini-code"><span class="kw">SELECT</span> customer_id,<br> &nbsp; <span class="kw">COUNT</span>(*) <span class="kw">AS</span> orders,<br> &nbsp; <span class="kw">SUM</span>(total) <span class="kw">AS</span> revenue<br><span class="kw">FROM</span> <span class="str">orders</span><br><span class="kw">GROUP BY</span> customer_id;</div></div>';
  return '<div class="mini-window"><div class="mini-top"><span>RENTAL ANALYTICS</span><span>EXAMPLE METRICS</span></div><div class="mini-statrow"><span>↗<small>SEASONALITY</small></span><span>▦<small>OCCUPANCY</small></span><span>◎<small>PRICING</small></span></div></div>';
}
function renderProjects(filter='all') {
  const filtered = projects.filter(p => filter==='all'||p.category===filter||p.tools.some(t => t.toLowerCase().replace(/\s/g,'')===filter));
  grid.innerHTML = filtered.map(p => `<article class="project-card"><div class="project-image"><span class="placeholder-badge">${p.placeholder ? 'PLACEHOLDER PROJECT' : 'COMPLETED PROJECT'}</span>${projectVisual(p.visual)}</div><div class="project-body"><div class="project-tags">${p.tools.map(t=>`<span class="tag">${escapeHTML(t)}</span>`).join('')}</div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p><button type="button" class="project-view" data-project="${escapeHTML(p.id)}">${p.placeholder?'View project plan':'View project details'} <span aria-hidden="true">↗</span></button></div></article>`).join('');
}
renderProjects();
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => {b.classList.remove('active');b.setAttribute('aria-pressed','false')});
  button.classList.add('active');button.setAttribute('aria-pressed','true');renderProjects(button.dataset.filter);
}));
grid.addEventListener('click', e => {
  const button=e.target.closest('[data-project]');if(!button)return;
  const p=projects.find(item=>item.id===button.dataset.project);if(!p)return;
  const heading=p.placeholder?'How I could build this project':'Project highlights';
  dialogContent.innerHTML=`<h2 id="dialog-title">${escapeHTML(p.title)}</h2><p>${escapeHTML(p.description)}</p><h3>${heading}</h3><ul>${p.nextSteps.map(step=>`<li>${escapeHTML(step)}</li>`).join('')}</ul>${p.link?`<p><a class="text-link" target="_blank" rel="noopener noreferrer" href="${escapeHTML(p.link)}">Open project ↗</a></p>`:''}`;
  dialog.showModal();
});
document.querySelector('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('#year').textContent=new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu')}));

// Keep navigation in document order even when projects appear first.
(() => {
  if (!document.querySelector('.reading-progress')) {
    const progress = document.createElement('div');
    progress.className = 'reading-progress';
    progress.setAttribute('aria-hidden','true');
    document.body.prepend(progress);
  }
  if (!document.querySelector('.result-number')) {
    document.querySelectorAll('.experience-item:first-child .experience-main :is(p,li)').forEach(row => {
      for (const node of [...row.childNodes]) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        const match = /\b\d+(?=%| rental properties)/.exec(node.data);
        if (!match) continue;
        const number = node.splitText(match.index);
        number.splitText(match[0].length);
        const label = document.createElement('strong');
        label.className = 'result-number';
        number.replaceWith(label);
        label.append(number);
      }
    });
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sections = [...document.querySelectorAll('.section[id]')];
  const timeline = document.querySelector('.experience-list');
  const clamp = x => Math.min(1, Math.max(0, x));
  function update() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    const progress = clamp(scrollY / Math.max(distance, 1));
    const current = progress === 1 ? sections.at(-1) :
      sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .35).pop();
    const box = timeline.getBoundingClientRect();
    timeline.style.setProperty('--timeline', reduced.matches ? 1 : clamp((innerHeight*.8-box.top)/box.height));
    document.documentElement.style.setProperty('--read',progress);
    nav.querySelectorAll('a[href^="#"]').forEach(a => {
      if (a.hash === '#' + current?.id) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  reduced.addEventListener('change',update);
  new ResizeObserver(update).observe(document.body);
  update();

  const observer = new IntersectionObserver(entries => {
    for (const {target: el,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(el);
      if (reduced.matches) continue;
      const delay = Math.min(4,[...el.parentElement.children].indexOf(el))*55;
      if (el.matches('.result-number,.metric strong')) {
        const node = el.firstChild;
        const original = node.data;
        const start = performance.now();
        function count(now) {
          const t = reduced.matches ? 1 : clamp((now-start)/650);
          node.data = String(Math.round(Number(original)*(1-(1-t)**3))).padStart(original.length,'0');
          if (t<1) requestAnimationFrame(count);
        }
        requestAnimationFrame(count);
      } else {
        el.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],
          {duration:430,delay,fill:'backwards',easing:'ease-out'});
        el.querySelectorAll('svg path[fill="none"]').forEach(line => {
          const length = line.getTotalLength();
          line.animate([{strokeDasharray:String(length),strokeDashoffset:String(length)},
            {strokeDasharray:String(length),strokeDashoffset:'0'}],{duration:1050,delay,fill:'backwards'});
        });
        el.querySelectorAll('.mini-bars b').forEach((bar,i) =>
          bar.animate([{transform:'scaleY(0)',transformOrigin:'bottom'},{transform:'scaleY(1)',transformOrigin:'bottom'}],
            {duration:450,delay:delay+i*45,fill:'backwards'}));
      }
    }
  });
  document.querySelectorAll('.hero-copy > *, .hero-visual, .metric strong, .section-top, .result-number, .experience-item, .skill-card, .resume-panel, .contact-panel, .about-copy, .education-card, .project-card').forEach(el=>observer.observe(el));
  new MutationObserver(records => records.forEach(record => {
    record.removedNodes.forEach(el=>{if(el.nodeType===1) observer.unobserve(el)});
    record.addedNodes.forEach(el=>{if(el.nodeType===1) observer.observe(el)});
  })).observe(document.querySelector('.project-grid'),{childList:true});
})();
