const chapters = [
{n:"01",cat:"INTRODUCTION",title:"The absence of a job is never just a statistic.",short:"A definition. A human reality.",image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",alt:"People collaborating at work",intro:"Unemployment occurs when people want to work, are able to work, and are actively looking for a job but cannot find one.",body:["The Philippine Statistics Authority defines an unemployed person as someone aged 15 and above who is available for work and actively seeking work.","It is both an economic and social problem: it limits income, affects families, and makes financial stability harder to achieve."],stats:[["15+","PSA age threshold"],["ACTIVE","Seeking and available for work"]],source:"Philippine Statistics Authority (2020). Unemployed."},
{n:"02",cat:"THE NUMBERS",title:"2.86 million people. One national challenge.",short:"The scale of unemployment.",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",alt:"Rows of office desks",intro:"The supplied research reports that 2.86 million Filipinos were jobless in September 2026.",body:["The reported unemployment rate was 5.4% of the labor force in September 2026.","That was higher than the 3.8% rate reported a year earlier. These figures describe a specific reporting month, not a timeless measure."],stats:[["2.86M","Jobless Filipinos · September 2026"],["5.4%","Unemployment rate · September 2026"]],source:"Cabuenas (2026), GMA News Online. Figures reproduced from the supplied research."},
{n:"03",cat:"CURRENT SITUATION",title:"A decline is not always a recovery.",short:"Reading the latest figures in context.",image:"https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85",alt:"Quiet office workspace",intro:"The August 2026 unemployment rate fell from the previous month, but remained above the level recorded a year earlier.",body:["The rate decreased from 6.0% in July 2026 to 5.3% in August 2026.","The number of unemployed individuals declined to 2.77 million, but remained above the 2.03 million recorded in August 2025."],stats:[["6.0% → 5.3%","July to August 2026"],["2.77M","Unemployed · August 2026"],["2.03M","Unemployed · August 2025"]],source:"Philippine Statistics Authority (2026); BusinessWorld (2026)."},
{n:"04",cat:"CAUSES / OPPORTUNITY",title:"The number of seekers can outgrow the openings.",short:"Limited job opportunities.",image:"https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=85",alt:"Job interview in progress",intro:"Jobs may be created, but not quickly enough to absorb everyone entering the workforce.",body:["A growing pool of job seekers competes for available positions.","The research notes that fresh graduates can find it particularly difficult when the labor market cannot absorb the increase in new applicants."],facts:["Limited vacancies","A growing workforce","Competition among job seekers"],source:"Romero-Alcazar (2026); Manila Bulletin Newsroom (2026)."},
{n:"05",cat:"CAUSES / EDUCATION",title:"A qualification can become a locked door.",short:"Educational barriers.",image:"https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85",alt:"Students studying together",intro:"Some applicants cannot meet the educational qualifications required by employers.",body:["When a job requires credentials or levels of education that an applicant does not have, access to that opportunity becomes limited.","Educational barriers can narrow career options and make it harder to secure stable work."],facts:["Employer qualification requirements","Unequal access to educational pathways","Fewer available career options"],source:"Content summarized from the supplied research document."},
{n:"06",cat:"CAUSES / SKILLS",title:"The job exists. The match doesn't.",short:"Skills mismatch.",image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",alt:"Team collaborating around a table",intro:"Applicants may have knowledge and abilities that do not match the requirements of available jobs.",body:["A mismatch between what employers need and what applicants can offer can leave vacancies unfilled while job seekers remain unemployed.","The research points to skills development and better alignment with labor-market needs as important issues."],facts:["Employer needs","Applicant skills","Training and labor-market alignment"],source:"International Labour Organization (2023); OECD (2021)."},
{n:"07",cat:"CAUSES / EXPERIENCE",title:"You need experience to get experience.",short:"The first-job paradox.",image:"https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=85",alt:"Young professionals in a meeting",intro:"Many companies prefer applicants who already have work experience, making it harder for graduates to land their first job.",body:["Fresh graduates may be capable of learning and contributing, but experience requirements can become a barrier to entry.","Delayed access to a first job can also delay early career development."],facts:["Experience requirements","Fewer entry-level opportunities","Delayed career growth"],source:"Content summarized from the supplied research document."},
{n:"08",cat:"CAUSES / ECONOMY",title:"When businesses slow down, hiring follows.",short:"Economic slowdown.",image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",alt:"City buildings",intro:"Slow economic growth can discourage businesses from expanding and hiring workers.",body:["When businesses face weaker conditions, they may reduce expansion plans or postpone recruitment.","Fewer hiring opportunities can contribute to unemployment and slower economic activity."],facts:["Slower business expansion","Reduced hiring","Lower economic momentum"],source:"Content summarized from the supplied research document."},
{n:"09",cat:"EFFECTS / INDIVIDUALS",title:"The cost is measured in more than income.",short:"Pressure on individuals.",image:"https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",alt:"Empty office desks",intro:"Losing a regular source of income can make everyday life less secure.",body:["Unemployed individuals may struggle to afford basic necessities and meet personal responsibilities.","The supplied research also identifies stress, anxiety, and loss of confidence as challenges associated with unemployment."],facts:["Financial difficulty","Pressure on basic needs","Stress and reduced confidence"],source:"Content summarized from the supplied research document; IMF (2010) listed in references."},
{n:"10",cat:"EFFECTS / FAMILIES & ECONOMY",title:"One lost income can reach an entire household.",short:"The wider social impact.",image:"https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85",alt:"Family spending time together",intro:"Unemployment can affect household spending, family responsibilities, and the wider economy.",body:["Families may struggle with food, education, electricity, healthcare, and other daily expenses. Financial pressure can also contribute to household conflict.","At the national level, reduced purchasing power can lower demand for goods and services, affecting business sales and growth."],facts:["Household expenses become harder to meet","Savings and debt pressures can increase","Lower spending can affect businesses"],source:"BusinessWorld (2026); Ciaschi & Neidhöfer (2024); IMF (2010)."},
{n:"11",cat:"MEDIA / INFORMATION",title:"Information can turn a search into an opportunity.",short:"The role of media and information.",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85",alt:"Person using a laptop",intro:"Media and information platforms help job seekers discover vacancies, connect with employers, and understand the labor market.",body:["Social media platforms such as Facebook and LinkedIn can help users discover openings, build professional networks, and receive employment updates.","Job websites such as Indeed and JobStreet provide searchable listings. News platforms report hiring trends, business expansions, and industries offering opportunities."],facts:["SOCIAL MEDIA — networking and updates","JOB WEBSITES — listings and applications","NEWS PLATFORMS — hiring trends and industry developments"],source:"Laukkarinen (2023); supplied research document."},
{n:"12",cat:"REFERENCES",title:"Every claim has a source.",short:"Research and further reading.",image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85",alt:"Notebook and research materials",intro:"The presentation is based on the references included in the supplied research document.",body:["Philippine Statistics Authority (2020, 2026) — definitions and unemployment statistics.","Cabuenas (2026), GMA News Online; BusinessWorld (2026); Manila Bulletin Newsroom (2026); Romero-Alcazar (2026) — reported unemployment figures and labor-market context.","International Labour Organization (2023, 2026); World Bank (2017, 2026); OECD (2021); Institute for Labor Studies (2020); Philippine Institute for Development Studies (2021) — labor-market skills, policy, and employment context."],facts:["PSA — psa.gov.ph","GMA News — gmanetwork.com","ILO — ilo.org","World Bank — worldbank.org","OECD — oecd.org"],source:"Full bibliographic details and URLs are available in the supplied PDF."}
];

const grid=document.getElementById("projectGrid");
const modal=document.getElementById("slideModal");
const content=document.getElementById("modalContent");
let active=0;
const pad=n=>String(n).padStart(2,"0");
function renderGrid(){
  grid.innerHTML=chapters.map((c,i)=>`<article class="project-card" role="button" tabindex="0" data-index="${i}" aria-label="Open chapter ${c.n}: ${c.cat}">
    <div class="card-image"><img loading="lazy" src="${c.image}" alt="${c.alt}"><div class="card-overlay"><span>OPEN CHAPTER ↗</span></div></div>
    <div class="card-meta"><span>${c.n} / ${c.cat}</span><span class="card-arrow">↗</span></div>
    <h3 class="card-title">${c.short}</h3>
  </article>`).join("");
  grid.querySelectorAll(".project-card").forEach(card=>{
    card.addEventListener("click",()=>openSlide(Number(card.dataset.index)));
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSlide(Number(card.dataset.index));}});
  });
}
function openSlide(i){
  active=Math.max(0,Math.min(chapters.length-1,i));
  renderSlide();
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  document.getElementById("closeModal").focus();
}
function closeSlide(){
  modal.classList.remove("open");modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
function renderSlide(){
  const c=chapters[active];
  document.getElementById("modalCount").textContent=`${c.n} / ${pad(chapters.length)}`;
  document.getElementById("progressFill").style.width=`${((active+1)/chapters.length)*100}%`;
  document.getElementById("modalCategory").textContent=c.cat;
  document.getElementById("prevSlide").disabled=active===0;
  document.getElementById("nextSlide").disabled=active===chapters.length-1;
  document.getElementById("prevSlide").style.opacity=active===0?".3":"1";
  document.getElementById("nextSlide").style.opacity=active===chapters.length-1?".3":"1";
  const stats=c.stats?`<div class="stat-row">${c.stats.map(s=>`<div class="stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join("")}</div>`:"";
  const facts=c.facts?`<ul class="fact-list">${c.facts.map((f,i)=>`<li><b>${pad(i+1)}</b><span>${f}</span></li>`).join("")}</ul>`:"";
  content.innerHTML=`<div class="modal-category">${c.n} — ${c.cat}</div>
    <h2 class="modal-title" id="modalTitle">${c.title}</h2>
    <p class="modal-intro">${c.intro}</p>
    <div class="modal-layout">
      <div class="modal-photo"><img src="${c.image}" alt="${c.alt}"><div class="photo-hint">IMAGE STUDY / ${c.cat} <span style="float:right">↗</span></div></div>
      <div class="modal-copy">${c.body.map(p=>`<p>${p}</p>`).join("")}${stats}${facts}<p class="source-note">SOURCE / ${c.source}</p></div>
    </div>`;
  content.scrollTop=0;
}
document.getElementById("closeModal").addEventListener("click",closeSlide);
document.getElementById("modalHome").addEventListener("click",e=>{e.preventDefault();closeSlide();});
document.getElementById("prevSlide").addEventListener("click",()=>{if(active>0){active--;renderSlide();}});
document.getElementById("nextSlide").addEventListener("click",()=>{if(active<chapters.length-1){active++;renderSlide();}});
document.addEventListener("keydown",e=>{
  if(modal.classList.contains("open")){
    if(e.key==="Escape")closeSlide();
    if(e.key==="ArrowRight"&&active<chapters.length-1){active++;renderSlide();}
    if(e.key==="ArrowLeft"&&active>0){active--;renderSlide();}
  }
  if(e.key==="Escape")document.getElementById("aboutModal").classList.remove("open");
});
const about=document.getElementById("aboutModal");
document.getElementById("aboutBtn").addEventListener("click",()=>about.classList.add("open"));
document.getElementById("aboutClose").addEventListener("click",()=>about.classList.remove("open"));
about.addEventListener("click",e=>{if(e.target===about)about.classList.remove("open");});
renderGrid();