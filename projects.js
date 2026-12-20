const GITHUB_USER='Sourabh1975';
const PROJECT_GRID=document.querySelector('#projects .proj-grid');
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
    summary:'Turn product details and images into a catalogue ready for PDF export.',
  },
  'hos-work-management':{
    title:'HOS Work Management Prototype',
    summary:'Assign tasks and track progress across manager and employee views.',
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

function renderProjectCard(repo){
  const liveUrl=projectLiveUrl(repo);
  const copy=PROJECT_COPY[repo.name]||{};
  const desc=copy.summary||repo.description||repo.language||'';
  return `
    <article class="project">
      ${liveUrl?`<div class="proj-preview"><iframe src="${escapeHtml(liveUrl)}" loading="lazy" title="${escapeHtml(repo.name)} preview" tabindex="-1"></iframe><a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener" aria-label="Open ${escapeHtml(repo.name)}"></a></div>`:''}
      <h3>${escapeHtml(copy.title||cleanProjectName(repo.name))}</h3>
      <p>${escapeHtml(desc)}</p>
      <div class="actions">
        ${liveUrl?`<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener">Live demo ↗</a>`:''}
        <a href="${repo.html_url}" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </article>`;
}

const websites=[
  ['House of Sandhya','https://houseofsandhya.com/'],
  ['Brown Anatomy','https://www.brownanatomy.com/'],
  ['Freedom of Style','https://freedomofstyle.co/']
];

document.querySelector('#projects .site-showcase').innerHTML=websites.map(([name,url],i)=>`
  <a class="proj-card site-card" href="${url}" target="_blank" rel="noopener">
    <span class="site-preview"><img src="assets/${new URL(url).hostname}.jpg" alt="${name} homepage" loading="lazy"></span>
    <h3>${name} <span>↗</span></h3>
    <small>${['Ethnic wear','Skincare','Fashion'][i]} · E-commerce</small>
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
