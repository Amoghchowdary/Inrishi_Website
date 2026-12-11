// Actual HTML interface previews and roadside luminaires. No external image downloads.
const labels={website:'Website studio',crm:'Customer workspace',ems:'People operations',ai:'Workflow studio',about:'INRISHI',work:'Selected work',local:'Search discovery',contact:'Start a conversation'};
const mock={
 website:'<div class="site-mini-nav">INRISHI <span>Work · About · Contact</span></div><div class="site-mini-hero"><small>DESIGN / ENGINEERING</small><strong>Beyond<br>the ordinary.</strong><i>Explore the experience ↗</i></div><div class="mini-tiles"><span></span><span></span><span></span></div>',
 crm:'<div class="mini-label">Sales pipeline</div><div class="mini-kpis"><div><small>Leads</small><b>New</b></div><div><small>Follow-ups</small><b>Today</b></div></div><div class="mini-kanban"><div><b>New</b><i></i><i></i></div><div><b>Qualified</b><i></i><i></i></div><div><b>Won</b><i></i></div></div>',
 ems:'<div class="mini-label">Workforce overview</div><div class="mini-kpis"><div><small>Attendance</small><b>Daily</b></div><div><small>Approvals</small><b>Queue</b></div></div><div class="mini-table">'+['Attendance','Leave requests','Employee records'].map((x,i)=>`<div><span>${x}</span><i class="${i===1?'pending':''}"></i><small>${i===1?'Review':'Ready'}</small></div>`).join('')+'</div>',
 ai:'<div class="mini-label">Automation canvas</div><div class="mini-flow"><div>Trigger</div><i></i><div>AI processing</div><i></i><div>Action</div></div><div class="mini-footer">Connected systems · Automated workflows</div>',
 about:'<div class="mini-statement"><small>INTELLIGENCE INSIDE.</small><strong>Listen.<br>Design.<br>Engineer.</strong></div>',
 work:'<div class="mini-label">Selected digital work</div><div class="mini-table">'+['Kathanika Media','Surya Survey Solutions','Incentify'].map(x=>`<div><span>${x}</span><small>↗</small></div>`).join('')+'</div>',
 local:'<div class="mini-label">Search intent</div><div class="mini-search">⌕ &nbsp; Website development in Hyderabad</div><div class="mini-result"><small>INRISHI</small><strong>Websites designed to move business forward.</strong><i></i><i></i></div>',
 contact:'<div class="mini-statement"><small>THE NEXT CHAPTER</small><strong>Let&apos;s build<br>something.</strong><span>INRISHI ↗</span></div>'
};
export function buildRoadside(){for(const el of document.querySelectorAll('.journey .system-visual')){const key=el.dataset.system;if(el.querySelector('img'))continue;el.innerHTML=`<div class="display-frame" aria-hidden="true"><div class="display-top"><i></i><span>${labels[key]||'INRISHI'}</span><small>INRISHI</small></div><div class="display-inner ${key}">${mock[key]||''}</div></div>`;}
}
