const GITHUB_USER='Sourabh1975';
const PROJECT_GRID=document.querySelector('#s-projects .proj-grid');
const FEATURED_PROJECTS=[
  'catalogue-creator',
  'hos-work-management'
];
const EXCLUDED_PROJECTS=new Set([
  'free-gift-manager-app-client2',
  'React',
  'MY_Project',
  'saibaba-electronics',
  'task-manager',
  'AI-Article-Generator',
  'Jarvis-AI-App',
  'Projects',
  'Resume1',
  'AI'
].map(name=>name.toLowerCase()));
const PROJECT_COPY={
  'catalogue-creator':{
    title:'Product Catalogue Creator',
    summary:'A JavaScript product-catalogue tool that shows my ability to turn messy product information into structured, presentable, usable output.',
    impact:['Business catalogue','Live demo','JavaScript UI']
  },
  'hos-work-management':{
    title:'HOS Work Management Prototype',
    summary:'A workflow prototype for admin and employee operations, showing how I think about task assignment, visibility, accountability, and status tracking.',
    impact:['Operations workflow','Admin flow','Live prototype']
  }
};

function cleanProjectName(name){
  return name.replace(/[-_]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
}

function escapeHtml(value){
  return String(value||'').replace(/[&<>"']/g,char=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[char]));
}

function projectLiveUrl(repo){
  if(repo.homepage && /^https?:\/\//i.test(repo.homepage)) return repo.homepage;
  if(repo.has_pages) return `https://${GITHUB_USER.toLowerCase()}.github.io/${repo.name}/`;
  return '';
}

function renderProjectCard(repo,index){
  const liveUrl=projectLiveUrl(repo);
  const copy=PROJECT_COPY[repo.name]||{};
  const tools=[repo.language,...(repo.topics||[])].filter(Boolean).slice(0,6);
  const updated=new Date(repo.updated_at).toLocaleDateString('en-IN',{month:'short',year:'numeric'});
  const badge=liveUrl?'LIVE DEMO':'SOURCE REPO';
  const badgeClass=liveUrl?'legend':'epic';
  const desc=copy.summary||repo.description||'GitHub project by Sourabh Singh. Open the repository to explore the source code, setup details, and proof behind the build.';
  const safeName=escapeHtml(copy.title||cleanProjectName(repo.name));
  const safeDesc=escapeHtml(desc);
  const impact=copy.impact||[repo.language||'Source available'];
  const toolHtml=tools.length?tools.map(t=>`<span class="ptool">${escapeHtml(String(t).toUpperCase())}</span>`).join(''):'<span class="ptool">GITHUB</span>';
  const previewHtml=liveUrl?`<div class="proj-preview"><iframe src="${liveUrl}" loading="lazy" title="${escapeHtml(repo.name)} live preview"></iframe></div>`:'';
  return `
    <div class="proj-card" onclick="window.open('${liveUrl||repo.html_url}','_blank','noopener')">
      <div class="proj-top"><span class="proj-badge ${badgeClass}">${badge}</span><span class="proj-num">${String(index+1+websites.length).padStart(3,'0')}</span></div>
      <div class="proj-body">
        <div class="proj-name">${safeName}</div>
        <div class="proj-desc">${safeDesc}</div>
        <div class="proj-metrics">${impact.slice(0,3).map(item=>`<span class="proj-metric">${escapeHtml(item)}</span>`).join('')}<span class="proj-metric">Updated ${updated}</span></div>
        <div class="proj-tools-row">${toolHtml}</div>
        ${previewHtml}
        <div class="proj-actions">
          <a class="proj-link" href="${repo.html_url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">GITHUB</a>
          ${liveUrl?`<a class="proj-link live" href="${liveUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">LIVE DEMO</a>`:''}
        </div>
      </div>
    </div>`;
}

const websites=[
  ['House of Sandhya','https://houseofsandhya.com/'],
  ['Brown Anatomy','https://www.brownanatomy.com/'],
  ['Freedom of Style','https://freedomofstyle.co/']
];

document.querySelector('#s-projects .site-showcase').innerHTML=websites.map(([name,url],i)=>`
  <a class="proj-card site-card" href="${url}" target="_blank" rel="noopener">
    <span class="work-meta">LIVE WEBSITE <span>0${i+1} ↗</span></span>
    <strong class="proj-name">${name}</strong>
    <span class="site-domain">${new URL(url).hostname.replace(/^www\./,'')}</span>
    <span class="site-preview"><img src="assets/${new URL(url).hostname}.jpg" alt="${name} homepage preview" loading="lazy"></span>
  </a>`).join('');

async function loadGitHubProjects(){
  try{
    const res=await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`);
    if(!res.ok) throw new Error('GitHub API unavailable');
    const publicRepos=(await res.json())
      .filter(repo=>!repo.fork&&!repo.archived&&repo.name.toLowerCase()!=='portfolio')
      .filter(repo=>!EXCLUDED_PROJECTS.has(repo.name.toLowerCase()));
    const featured=FEATURED_PROJECTS
      .map(name=>publicRepos.find(repo=>repo.name===name))
      .filter(Boolean);
    const rest=publicRepos
      .filter(repo=>!FEATURED_PROJECTS.includes(repo.name))
      .sort((a,b)=>(projectLiveUrl(b)?1:0)-(projectLiveUrl(a)?1:0)||new Date(b.updated_at)-new Date(a.updated_at));
    const allProjects=[...featured,...rest];
    const repos=PROJECT_GRID.hasAttribute('data-all')?allProjects:allProjects.slice(0,2);
    PROJECT_GRID.innerHTML=repos.length
      ? repos.map(renderProjectCard).join('')
      : '<div class="proj-empty">No public GitHub projects found yet.</div>';
  }catch(err){
    PROJECT_GRID.innerHTML='<div class="proj-empty">GitHub projects could not be loaded right now. Please refresh the page or open GitHub directly: github.com/Sourabh1975</div>';
  }
}

loadGitHubProjects();
