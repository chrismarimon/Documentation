const cases = [
  {id:"CL-1048",label:"Crohn’s follow-up",initials:"CF",plan:"Northstar Health — Sample",drug:"Medication A · injectable",status:"Needs documents",next:"Attach prior treatment summary",updated:"Today, 9:12 AM",tone:"need"},
  {id:"CL-1042",label:"Infusion review",initials:"IR",plan:"HarborPoint Plan — Sample",drug:"Medication C · infusion",status:"Waiting on payer",next:"Check response status",updated:"Today, 8:46 AM",tone:"wait"},
  {id:"CL-1037",label:"GI clinic follow-up",initials:"GF",plan:"Sunrise Community — Sample",drug:"Medication B · oral",status:"Ready to submit",next:"Staff review before submission",updated:"Yesterday",tone:"ready"},
  {id:"CL-1031",label:"Maintenance request",initials:"MR",plan:"Northstar Health — Sample",drug:"Medication A · injectable",status:"Needs documents",next:"Confirm sample lab result attached",updated:"Yesterday",tone:"need"},
  {id:"CL-1028",label:"Specialty medication",initials:"SM",plan:"HarborPoint Plan — Sample",drug:"Medication B · oral",status:"Waiting on payer",next:"Follow up on request",updated:"Dec 4",tone:"wait"},
  {id:"CL-1022",label:"New therapy request",initials:"NT",plan:"Sunrise Community — Sample",drug:"Medication C · infusion",status:"Ready to submit",next:"Clinician review",updated:"Dec 3",tone:"ready"}
];
const requirements = {
  northstar:{title:"Northstar Health — Sample",drug:"Medication A · injectable",source:"Sample policy card 01",date:"Updated for demo: Dec 1, 2026",items:["Recent visit note", "Prior treatment summary", "Sample disease activity measure", "Clinician review before submission"]},
  harbor:{title:"HarborPoint Plan — Sample",drug:"Medication A · injectable",source:"Sample policy card 02",date:"Updated for demo: Nov 18, 2026",items:["Recent visit note", "Relevant test results", "Documented treatment history", "Site of care noted for this demo"]},
  sunrise:{title:"Sunrise Community — Sample",drug:"Medication A · injectable",source:"Sample policy card 03",date:"Updated for demo: Oct 30, 2026",items:["Recent visit note", "Current medication list", "Prior treatment summary", "Prescriber attestation in sample workflow"]}
};
const policies = [
  {plan:"Northstar Health — Sample",initials:"N",drug:"Medication A · injectable",id:"SAMPLE-PA-01",date:"Dec 1, 2026",checks:["Recent visit note", "Prior treatment summary", "Sample disease activity measure"]},
  {plan:"HarborPoint Plan — Sample",initials:"H",drug:"Medication A · injectable",id:"SAMPLE-PA-02",date:"Nov 18, 2026",checks:["Recent visit note", "Relevant test results", "Documented treatment history"]},
  {plan:"Sunrise Community — Sample",initials:"S",drug:"Medication C · infusion",id:"SAMPLE-PA-03",date:"Oct 30, 2026",checks:["Recent visit note", "Current medication list", "Prescriber attestation in sample workflow"]}
];
let tasks = [
  {id:1,title:"Attach prior treatment summary",meta:"CL-1048 · Crohn’s follow-up",due:"Due today",done:false},
  {id:2,title:"Check payer response status",meta:"CL-1042 · Infusion review",due:"Due today",done:false},
  {id:3,title:"Confirm sample lab result attached",meta:"CL-1031 · Maintenance request",due:"Tomorrow",done:false},
  {id:4,title:"Review sample request checklist",meta:"CL-1037 · GI clinic follow-up",due:"Completed yesterday",done:true}
];
let taskFilter="open";
const byId=(id)=>document.getElementById(id);
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function badge(status,tone){return `<span class="status-badge ${tone}">${escapeHtml(status)}</span>`;}
function row(c,large=false){return `<tr><td><div class="case-cell"><span class="case-icon">${escapeHtml(c.initials)}</span><span class="case-text"><strong>${escapeHtml(c.id)} · ${escapeHtml(c.label)}</strong><span>Fictional case</span></span></div></td><td>${escapeHtml(c.plan)}</td>${large?`<td>${escapeHtml(c.drug)}</td>`:""}<td>${badge(c.status,c.tone)}</td><td class="next-step">${escapeHtml(c.next)}</td>${large?`<td>${escapeHtml(c.updated)}</td>`:""}<td><button class="row-action" aria-label="View ${escapeHtml(c.id)}" data-case="${escapeHtml(c.id)}">›</button></td></tr>`;}
function renderTables(){
  const attention=cases.filter(c=>c.status==="Needs documents"||c.status==="Ready to submit").slice(0,4);
  byId("attentionRows").innerHTML=attention.map(c=>row(c)).join("");
  const query=(byId("caseSearch")?.value||"").toLowerCase();const filter=byId("statusFilter")?.value||"all";
  const visible=cases.filter(c=>(filter==="all"||c.status===filter)&&`${c.id} ${c.label} ${c.plan} ${c.drug}`.toLowerCase().includes(query));
  byId("allRows").innerHTML=visible.length?visible.map(c=>row(c,true)).join(""):`<tr><td colspan="6" class="empty-row">No sample cases match that search.</td></tr>`;
}
function renderTasks(){
  const visible=tasks.filter(t=>taskFilter==="open"?!t.done:t.done);
  byId("openTaskCount").textContent=tasks.filter(t=>!t.done).length;byId("doneTaskCount").textContent=tasks.filter(t=>t.done).length;
  byId("taskList").innerHTML=visible.length?visible.map(t=>`<div class="task-row ${t.done?"completed":""}"><button class="task-check ${t.done?"done":""}" data-task="${t.id}" aria-label="${t.done?"Reopen":"Complete"} task">${t.done?"✓":""}</button><div class="task-main"><strong>${escapeHtml(t.title)}</strong><span>${escapeHtml(t.meta)}</span></div><span class="task-due">${escapeHtml(t.due)}</span></div>`).join(""):`<div class="empty-task">No ${taskFilter} tasks right now.</div>`;
}
function renderActivity(){
  const items=[
    ["✓","<strong>CL-1037</strong> is ready for staff review","Today · 9:04 AM","green"],
    ["↻","<strong>CL-1042</strong> moved to waiting on payer","Today · 8:46 AM","blue"],
    ["＋","New sample case <strong>CL-1048</strong> added","Today · 8:30 AM","violet"]
  ];
  byId("activityList").innerHTML=items.map(i=>`<div class="activity-item"><span class="activity-avatar ${i[3]}">${i[0]}</span><div class="activity-copy">${i[1]}<span>${i[2]}</span></div></div>`).join("");
}
function renderPolicies(){byId("policyCards").innerHTML=policies.map(p=>`<article class="policy-card"><div class="policy-top"><span class="policy-mark">${p.initials}</span><span class="policy-tag">DEMO POLICY</span></div><h3>${escapeHtml(p.plan)}</h3><p class="policy-drug">${escapeHtml(p.drug)}</p><div class="policy-meta">Reference ID<strong>${p.id}</strong></div><ul class="policy-checks">${p.checks.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul><div class="policy-footer"><span>Demo date · ${escapeHtml(p.date)}</span><button data-policy="${p.initials}">Use checklist</button></div></article>`).join("");}
function showLookup(){
  const plan=byId("lookupPlan").value,drug=byId("lookupDrug").selectedOptions[0].textContent;
  const r=requirements[plan];const items=r.items;
  byId("lookupResult").innerHTML=`<div class="result-summary"><span class="result-check">✓</span><div><strong>Sample checklist ready</strong>${escapeHtml(r.title)} · ${escapeHtml(drug)}<ul class="result-list">${items.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul><small class="source-line">${escapeHtml(r.source)} · ${escapeHtml(r.date)}</small></div></div>`;
}
function setView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active-view"));byId(`view-${name}`).classList.add("active-view");
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  const labels={overview:"Overview",authorizations:"Authorizations",requirements:"Requirements library",followups:"Follow-up tasks"};byId("breadcrumbCurrent").textContent=labels[name];
  byId("sidebar").classList.remove("mobile-open");window.scrollTo({top:0,behavior:"smooth"});
}
let toastTimer;function toast(message){const t=byId("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}
function openModal(){byId("modalBackdrop").classList.add("open");byId("modalBackdrop").setAttribute("aria-hidden","false");setTimeout(()=>document.querySelector('[name="caseLabel"]').focus(),50);}
function closeModal(){byId("modalBackdrop").classList.remove("open");byId("modalBackdrop").setAttribute("aria-hidden","true");}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.goto)));
document.querySelectorAll("#newRequestBtn,#newRequestBtn2").forEach(b=>b.addEventListener("click",openModal));
byId("lookupForm").addEventListener("submit",e=>{e.preventDefault();showLookup();});
byId("caseSearch").addEventListener("input",renderTables);byId("statusFilter").addEventListener("change",renderTables);
byId("closeModal").addEventListener("click",closeModal);byId("modalBackdrop").addEventListener("click",e=>{if(e.target===byId("modalBackdrop"))closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
byId("newCaseForm").addEventListener("submit",e=>{
  e.preventDefault();const data=new FormData(e.currentTarget);const label=String(data.get("caseLabel")).trim();if(!label)return;
  const id=`CL-${1049+cases.length-6}`;const plan=String(data.get("plan"));const drug=String(data.get("drug"));
  cases.unshift({id,label,initials:label.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase(),plan,drug,status:"Needs documents",next:"Review sample checklist",updated:"Just now",tone:"need"});
  tasks.unshift({id:Date.now(),title:`Review checklist for ${id}`,meta:`${id} · ${label}`,due:"Just added",done:false});renderTables();renderTasks();closeModal();e.currentTarget.reset();toast("Sample case added to the demo queue.");
});
document.querySelectorAll(".task-tab").forEach(b=>b.addEventListener("click",()=>{taskFilter=b.dataset.taskFilter;document.querySelectorAll(".task-tab").forEach(x=>x.classList.toggle("selected",x===b));renderTasks();}));
byId("taskList").addEventListener("click",e=>{const b=e.target.closest("[data-task]");if(!b)return;const t=tasks.find(x=>x.id==b.dataset.task);t.done=!t.done;t.due=t.done?"Completed just now":"Reopened";renderTasks();toast(t.done?"Task marked complete.":"Task reopened.");});
document.addEventListener("click",e=>{
  const caseButton=e.target.closest("[data-case]");if(caseButton){const c=cases.find(x=>x.id===caseButton.dataset.case);if(c){setView("authorizations");toast(`${c.id}: ${c.next}`);}}
  const policyButton=e.target.closest("[data-policy]");if(policyButton){const idx={N:"northstar",H:"harbor",S:"sunrise"}[policyButton.dataset.policy];if(idx){setView("overview");byId("lookupPlan").value=idx;byId("lookupDrug").selectedIndex=idx==="sunrise"?2:0;showLookup();toast("Sample checklist loaded.");}}
});
byId("addTaskBtn").addEventListener("click",()=>{const title=prompt("Name this demo follow-up task:");if(title&&title.trim()){tasks.unshift({id:Date.now(),title:title.trim().slice(0,90),meta:"General clinic workflow · sample task",due:"New task",done:false});taskFilter="open";document.querySelectorAll(".task-tab").forEach(x=>x.classList.toggle("selected",x.dataset.taskFilter==="open"));renderTasks();toast("Demo follow-up added.");}});
byId("mobileMenu").addEventListener("click",()=>byId("sidebar").classList.toggle("mobile-open"));
renderTables();renderTasks();renderActivity();renderPolicies();

const tourSteps=[
  {label:"WELCOME",title:"Welcome to CareLoop",description:"This short walkthrough shows how the demo is organized. You can move through it at your own pace, skip it, or reopen it with the ? button anytime.",tip:"Everything in this site is fictional sample data. It does not connect to an EHR, insurer, or AI service."},
  {label:"STEP 1 OF 5 · OVERVIEW",title:"Start with the daily overview",view:"overview",description:"The Overview brings together the work queue, quick requirement lookup, recent activity, and a simple request checklist.",tip:"Try the plan and medication selectors under “Quick requirement check,” then choose “Check sample requirements” to see a fictional checklist."},
  {label:"STEP 2 OF 5 · AUTHORIZATIONS",title:"Review the request queue",view:"authorizations",description:"Authorizations lists sample cases, their status, and the next task. Search by case or plan, or filter by status to narrow the list.",tip:"A real clinic would use its approved workflow and verify every requirement with the member’s exact plan."},
  {label:"STEP 3 OF 5 · LOOKUP",title:"See a sample checklist",view:"overview",description:"Back on Overview, the quick lookup illustrates how a helper could gather requirements for a selected plan and medication.",tip:"The checklist cards here are invented for this prototype. They are not coverage rules and should never guide a real submission."},
  {label:"STEP 4 OF 5 · REFERENCE",title:"Browse the sample library",view:"requirements",description:"The Requirements library shows how plan-specific reference cards could be organized, with a reference ID and date visible on each card.",tip:"A production version would need authoritative sources, dates, change tracking, and a way to verify the patient’s benefit."},
  {label:"STEP 5 OF 5 · FOLLOW-UP",title:"Keep next steps visible",view:"followups",description:"Follow-up tasks show open work and completed work. In this demo, you can mark a task complete or add a fictional task.",tip:"Tasks stay in this browser demo only. Do not enter real patient details."},
  {label:"YOU’RE READY",title:"Explore the demo",view:"overview",description:"That’s the tour. Use the left navigation to explore the sections, and select ? in the top bar to replay this walkthrough.",tip:"CareLoop is a student-built workflow prototype. It does not provide medical advice, verify coverage, or submit requests."}
];
let tourIndex=0;
function renderTour(){
  const step=tourSteps[tourIndex];
  if(step.view)setView(step.view);
  byId("tourStepLabel").textContent=step.label;
  byId("tourTitle").textContent=step.title;
  byId("tourDescription").textContent=step.description;
  byId("tourTip").textContent=step.tip;
  byId("tourProgress").style.width=`${Math.round((tourIndex+1)/tourSteps.length*100)}%`;
  byId("tourBack").hidden=tourIndex===0;
  byId("tourSkip").hidden=tourIndex===tourSteps.length-1;
  byId("tourNext").innerHTML=tourIndex===0?'Start tour <span>→</span>':tourIndex===tourSteps.length-1?'Finish <span>✓</span>':'Next <span>→</span>';
}
function openTour(){tourIndex=0;renderTour();byId("tourBackdrop").classList.add("open");byId("tourBackdrop").setAttribute("aria-hidden","false");byId("tourNext").focus();}
function closeTour(){byId("tourBackdrop").classList.remove("open");byId("tourBackdrop").setAttribute("aria-hidden","true");try{localStorage.setItem("careloop-tour-seen","yes");}catch(e){}}
byId("helpButton").addEventListener("click",openTour);
byId("tourNext").addEventListener("click",()=>{if(tourIndex<tourSteps.length-1){tourIndex++;renderTour();}else closeTour();});
byId("tourBack").addEventListener("click",()=>{if(tourIndex>0){tourIndex--;renderTour();}});
byId("tourSkip").addEventListener("click",closeTour);
byId("tourClose").addEventListener("click",closeTour);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&byId("tourBackdrop").classList.contains("open"))closeTour();});
try{if(!localStorage.getItem("careloop-tour-seen"))setTimeout(openTour,450);}catch(e){setTimeout(openTour,450);}
