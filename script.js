// EDIT HERE: Replace each placeholder concept with a real project when ready.
// You can change the title, description, tools, category, and nextSteps.
// When you've finished a project, set placeholder: false and replace nextSteps
// with truthful project highlights. Add a real project URL in link (optional).
const projects = [
  {
    id: 'excel-dashboard',
    title: 'Rental Property Performance',
    category: 'excel',
    tools: ['Excel', 'PivotTables', 'XLOOKUP'],
    description: 'Which months drove revenue growth across 15 rentals? Explore 2,250 sample reservations and two years of operating expenses.',
    visual: 'rentals',
    placeholder: false,
    nextSteps: ['Linked booking and property records with XLOOKUP and summarized completed stays with SUMIFS and PivotTables.',
      'Revenue grew 4.2% in 2025 while expenses rose 0.3%. Operating margin climbed from 10.0% to 13.4%.',
      'August 2025 led both years at $80,293. Compare nightly rates and occupancy before adjusting summer prices.'],
    link: 'PropertyAnalysis.xlsx'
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
const rentalYears = [
  [59432,59014,75774,65706,67250,70909,74018,69953,71686,70676,67573,63760],
  [68747,58393,67781,75582,71431,72079,76476,80293,63757,74764,71282,69308]
];
function rentalChart() {
  const lines = rentalYears.map((values,i) => {
    const points = values.map((v,m)=>[30+m*26,92-(v-55000)*.0028]);
    const color = i ? '#154734' : '#bd8b13';
    return '<path fill="none" stroke="'+color+'" stroke-width="2.5" d="M'+points.join(' L')+'"/>'+
      points.map(([x,y],m)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+color+'"><title>'+new Date(2024+i,m).toLocaleString('en-US',{month:'short',year:'numeric'})+' · $'+values[m].toLocaleString('en-US')+'</title></circle>').join('');
  });
  return `<svg viewBox="0 0 330 117" style="width:100%;display:block;font:10px system-ui;fill:#496451" role="img" aria-label="Monthly revenue in dollars. August 2025 was the strongest month at $80,293.">
    ${[60,70,80].map(k=>'<text y="'+(95-(k-55)*2.8)+'">$'+k+'k</text><path stroke="#dce7de" d="M30 '+(92-(k-55)*2.8)+'h288"/>').join('')}
    ${lines.join('')}
    ${[...'JFMAMJJASOND'].map((m,i)=>'<text text-anchor="middle" x="'+(30+i*26)+'" y="111">'+m+'</text>').join('')}</svg>`;
}
function projectVisual(type) {
  if(type==='rentals')return '<div class="mini-window"><div class="mini-top"><span>MONTHLY REVENUE</span><span><b style="color:#936a09">2024</b> / 2025</span></div>'+rentalChart()+'</div>';
  if(type === 'bars') return '<div class="mini-window"><div class="mini-top"><span>REVENUE OVERVIEW</span><span>EXAMPLE CHART</span></div><div class="mini-bars"><b></b><b></b><b></b><b></b><b></b><b></b></div></div>';
  if(type === 'line') return '<div class="mini-window"><div class="mini-top"><span>CUSTOMER TRENDS</span><span>EXAMPLE CHART</span></div><div class="mini-line"><svg viewBox="0 0 300 85" aria-hidden="true"><path d="M0 71 Q28 55 44 62 T88 42 T132 54 T170 30 T210 35 T253 20 T300 7" fill="none" stroke="#9ab1ff" stroke-width="3"/><path d="M0 71 Q28 55 44 62 T88 42 T132 54 T170 30 T210 35 T253 20 T300 7 L300 85 L0 85Z" fill="#8baaff20"/></svg></div></div>';
  if(type === 'code') return '<div class="mini-window sql"><div class="mini-top"><span>analysis.sql</span><span>EXAMPLE QUERY</span></div><div class="mini-code"><span class="kw">SELECT</span> customer_id,<br> &nbsp; <span class="kw">COUNT</span>(*) <span class="kw">AS</span> orders,<br> &nbsp; <span class="kw">SUM</span>(total) <span class="kw">AS</span> revenue<br><span class="kw">FROM</span> <span class="str">orders</span><br><span class="kw">GROUP BY</span> customer_id;</div></div>';
  return '<div class="mini-window"><div class="mini-top"><span>RENTAL ANALYTICS</span><span>EXAMPLE METRICS</span></div><div class="mini-statrow"><span>↗<small>SEASONALITY</small></span><span>▦<small>OCCUPANCY</small></span><span>◎<small>PRICING</small></span></div></div>';
}
function renderProjects(filter='all') {
  const filtered = projects.filter(p => filter==='all'||p.category===filter||p.tools.some(t => t.toLowerCase().replace(/\s/g,'')===filter));
  grid.innerHTML = filtered.map(p => `<article class="project-card"><div class="project-image"><span class="placeholder-badge">${p.placeholder ? 'PLACEHOLDER PROJECT' : 'COMPLETED PROJECT'}</span>${projectVisual(p.visual)}</div><div class="project-body"><div class="project-tags">${p.tools.map(t=>`<span class="tag">${escapeHTML(t)}</span>`).join('')}</div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p><button type="button" class="project-view" data-project="${escapeHTML(p.id)}">${p.placeholder?'View project plan':'View dashboard'} <span aria-hidden="true">↗</span></button></div></article>`).join('');
}
document.querySelector('#projects .section-intro').textContent='Explore my Excel dashboard and plans for future analytics projects.';
document.querySelector('.project-footnote').textContent='The Excel project uses sample data. Other projects are labeled as concepts.';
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
  dialog.querySelector('.section-label').textContent = p.placeholder ? 'PROJECT CONCEPT · NOT YET COMPLETED' : 'EXCEL DASHBOARD · SAMPLE DATA';
  if (p.visual === 'rentals') {
    dialogContent.querySelector('p').insertAdjacentHTML('afterend', `
      <div style="background:#f4f8f4;padding:14px;border-radius:10px">
      <strong>Monthly revenue · <span style="color:#88620a">2024</span> / <span style="color:#154734">2025</span></strong>
      ${rentalChart()}
      <label>Period <select style="padding:5px;color:#154734;background:white;border:1px solid #cadbce;border-radius:5px"><option>2024–2025</option><option>2024</option><option>2025</option></select></label>
      <div aria-live="polite" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"></div></div>`);
    const period = dialogContent.querySelector('select');
    function showTotals(){
      const values = [['$1,665,643','$1,470,044','$195,600','11.7%'],['$815,751','$733,802','$81,948','10.0%'],['$849,893','$736,241','$113,651','13.4%']][period.selectedIndex];
      dialogContent.querySelector('[aria-live]').innerHTML = ['Revenue','Expenses','Operating income','Margin'].map((label,i)=>'<div><small>'+label+'</small><br><strong>'+values[i]+'</strong></div>').join('');
    }
    period.onchange=showTotals;
    showTotals();
    dialogContent.lastElementChild.innerHTML='<a class="button primary" href="PropertyAnalysis.xlsx" download>Download Excel workbook ↓</a> <a class="text-link" href="https://github.com/Matt-hub-droid/portfolio/blob/main/PropertyAnalysis.xlsx" target="_blank" rel="noopener">View on GitHub ↗</a>';
  }
  dialog.showModal();
  dialog.scrollTop=0;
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
