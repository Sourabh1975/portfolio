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

const studies=[
  {
    repo:'catalogue-creator',
    title:'Product Catalogue Creator',
    problem:'How can a seller update a product catalogue without rebuilding each page?',
    approach:'I built a browser editor that separates product details from page layouts. Sellers can change the template, adjust colours and save a draft as they work.',
    demo:'Add a product, switch layouts and export the catalogue as a PDF.'
  },
  {
    repo:'hos-work-management',
    title:'HOS Work Management',
    problem:'Managers need to assign work while employees need a clear view of their own tasks.',
    approach:'I built two views of the same task list. Managers assign tasks and employees update progress. The prototype keeps changes in the current browser.',
    demo:'Use the admin demo to assign a task, then switch to the employee demo in the same browser to check the assignment.'
  },
  {
    repo:'arboict',
    title:'ARBOICT',
    problem:'How can one website help visitors explore a broad range of IT services and find open roles?',
    approach:'I used Next.js and TypeScript to build dedicated pages for services like cloud, networking and cybersecurity. I gave job seekers a separate careers explorer.',
    demo:'Compare the cloud and networking pages, then explore the careers section.'
  },
  {
    repo:'jewelry-web-collection-features-Previews',
    title:'Aurelia Jewellery Feature Explorer',
    problem:'A long feature list makes it hard to decide what belongs in the first version of a jewellery store.',
    approach:'I grouped 85 feature previews into nine sections and built a shortlist that saves selections in the browser. The shortlist doubles as an exportable project brief.',
    demo:'Try the diamond simulator, shortlist features and export the selection as Markdown or JSON.'
  },
  {
    repo:'creator-outreach-desk',
    title:'Creator Outreach Desk',
    problem:'How can someone track personalised outreach without losing their place between conversations?',
    approach:'I paired message templates with a searchable creator list and a status tracker. The browser saves progress locally and the sender reviews each message before sending it on Instagram.',
    demo:'Filter the list, mark a record as skipped and export the updated progress as a CSV.'
  }
];

const grid=document.querySelector('#projects .proj-grid');
const visibleStudies=grid.hasAttribute('data-all')?studies:studies.slice(0,2);
grid.innerHTML=visibleStudies.map(({repo,title,problem,approach,demo})=>{
  const url=`https://sourabh1975.github.io/${repo}/`;
  return `
    <article class="project">
      <div class="proj-preview">
        <iframe src="${url}" loading="lazy" title="${title} demo preview" tabindex="-1"></iframe>
        <a href="${url}" target="_blank" rel="noopener" aria-label="Open ${title} demo"></a>
      </div>
      <h3>${title}</h3>
      <p>${problem}</p>
      <details>
        <summary>Read case study</summary>
        <h4>What I built</h4><p>${approach}</p>
        <h4>Try the prototype</h4><p>${demo}</p>
      </details>
      <div class="actions">
        <a href="${url}" target="_blank" rel="noopener">View demo ↗</a>
        <a href="https://github.com/Sourabh1975/${repo}" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </article>`;
}).join('');
