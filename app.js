"use strict";
const data = window.LOVI_REPLAY;
const $ = id => document.getElementById(id);
const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const paths = {
  check: "M4 12l5 5L20 6",
  replay:"M3 10a9 9 0 1 1 1 7M3 4v6h6",
  right:"M9 6l6 6-6 6",
  arrow:"M4 12h16m-6-6 6 6-6 6",
  pulse:"M2 12h5l3-8 4 16 3-8h5",
  doc:"M5 3h10l4 4v14H5zM9 12h6m-6 4h6m-1-13v5h5",
  patch:"M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 11l3 3 5-5",
  box:"M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  withdraw:"M12 3a9 9 0 1 0 .01 0M6 6l12 12",
  work:"M6 2v12m0 4v4M12 2v4m0 4v12M18 2v10m0 4v6M4 14h4v4H4zM10 6h4v4h-4zM16 12h4v4h-4z",
  edit:"M4 16 17 3l4 4-13 13-5 1zM14 6l4 4M13 21h8",
  db:"M3 6c0-5 18-5 18 0S3 11 3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0"
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
const badge = (label,tone="green") => '<span class="tag '+tone+'">'+esc(label)+'</span>';
const meta = {
  PATCH_AVAILABLE:["Patch available","patch","green"],
  WORKAROUND_AVAILABLE:["Workaround available","work","blue"],
  FIX_RELEASED:["Fix released","box","green"],
  ADVISORY_UPDATED:["Advisory updated","doc","gold"],
  FIXED_VERSION_CHANGED:["Fixed version changed","edit","blue"],
  PATCH_WITHDRAWN:["Patch withdrawal","withdraw","rose"]
};
const stageText = [
  ["Review needed.","The patch, workaround and fix were applied automatically. The advisory awaits review."],
  ["Advisory approved.","The reviewer added a note. The remediation flags stayed the same."],
  ["Withdrawal pending.","The fixed version changed. The patch stays available until the withdrawal is approved."],
  ["Withdrawal approved.","The patch was withdrawn. The released fix and workaround remain available."],
  ["Replay complete.","The repeat scan found no new evidence and created no duplicate updates."]
];
const actions = ["Replay advisory approval","Show revision","Replay withdrawal approval","Repeat scan","Replay from start"];
const stages = data.stages;
const sections = ["evidence","approvals","updates","runs"];
const PATCH="Is Patch Available", FIX="Is Fix Released", WORK="Is Work Around Available";
const NOTES="Patch Fix Researcher Notes", VERSION="Fixed Versions";
const find = (table,id) => data[table].find(row=>row.id===id);
const time = s => s.replace("T"," ").slice(0,23)+" UTC";
const value = v => v===undefined ? "Unknown" : (v===true?"Yes":v===false?"No":Array.isArray(v)?v.join("\n")||"None":v);
const list = rows => "<dl>"+rows.map(([k,v])=>"<dt>"+esc(k)+"</dt><dd>"+esc(value(v))+"</dd>").join("")+"</dl>";
const link = (label,route) => '<a class="link" href="#'+route+'">'+esc(label)+icon("arrow")+'</a>';
const symbol = (name,tone) => '<span class="symbol '+tone+'">'+icon(name)+'</span>';
const title = (e,sub) => {
  const [label,name,tone]=meta[e.change];
  return '<span class="heading">'+symbol(name,tone)+'<span><strong>'+esc(label)+'</strong><small>'+esc(sub)+'</small></span></span>';
};
const headers = (one,two,three) => '<div class="grid colhead"><span>'+one+'</span><span>'+two+'</span><span>'+three+'</span><span></span></div>';
const row = (heading,middle,end,route) => '<a class="grid event" href="#'+route+'">'+heading+'<span>'+middle+'</span><span>'+end+'</span>'+icon("right")+'</a>';
const stat = (k,v) => '<div class="stat"><span>'+k+'</span>'+v+'</div>';
const info = (k,v) => '<div class="summary-row"><span>'+k+'</span><strong>'+esc(v)+'</strong></div>';
const dialog=$("details");
let stage,step,section,record,decisions;
$("case").textContent=data.id;
$("original").innerHTML=icon("db")+'<div><b>Original import</b>'+data.original.unconfirmed+' of '+data.original.total+' unconfirmed</div>';

function evidenceView(){
  return headers("Finding","Validation","Applied by")+stage.evidence.map(id=>{
    const e=find("evidence",id),u=data.updates.find(x=>stage.updates.includes(x.id)&&x.evidence_id===e.id);
    const sub="E"+id+" · "+e.source+(e.versions.length?" · "+e.versions[0]:"");
    const verdict=e.decision==="CONFIRMED"?badge("Confirmed"):badge("Needs review","gold");
    return row(title(e,sub),verdict,u?esc(u.actor==="auto"?"Automatic":"Reviewer"):badge("Pending","gold"),"evidence/"+step+"/"+id);
  }).join("")+'<div class="footline">Select a finding to inspect the original demo evidence and decision.</div>';
}
function approvalView(){
  return [...decisions].reverse().map(d=>{
    const e=find("evidence",d.evidence_id),approved=stage.approved.includes(d.id);
    let result=approved?'<p>'+esc(d.rationale)+'</p><small>'+esc(d.reviewer)+' · '+time(d.closed)+'</small>':
      '<p>'+esc(e.reason)+'. Replay the recorded decision to see the change.</p>';
    const u=data.updates.find(x=>x.evidence_id===e.id);
    return '<article class="review"><div class="section-title">'+title(e,"Review "+d.id+" · Evidence E"+e.id)+
      (approved?badge("Approved"):badge("Pending","gold"))+'</div>'+result+
      '<div>'+link("Inspect evidence","evidence/"+step+"/"+e.id)+
      (approved?link("See change","updates/"+step+"/"+u.id)+link("Before approval","approvals/"+(d.id===1?1:3)):'<button class="primary" data-approve>Replay approval '+icon("arrow")+'</button>')+'</div></article>';
  }).join("");
}
function updateView(){
  return headers("Simulated change","Applied by","Revision")+stage.updates.map(id=>{
    const u=find("updates",id),e=find("evidence",u.evidence_id);
    return row(title(e,"U"+u.id+" · Evidence E"+e.id),u.actor==="auto"?"Automatic":esc(u.actor),badge("v"+(id-1)+" → v"+id,"blue"),"updates/"+step+"/"+id);
  }).join("")+'<div class="footline">Open an update to compare the simulated fields before and after.</div>';
}
function runView(){
  return headers("Research run","Status","New findings")+stage.runs.map(id=>{
    const r=find("runs",id);
    const heading='<span class="heading">'+symbol("pulse","blue")+'<span><strong>'+["Initial scan","Revised release","Repeat scan"][id-1]+'</strong><small>Run '+id+' · '+r.scanned+' CVE</small></span></span>';
    return row(heading,badge("Complete"),'<strong>'+r.findings+'</strong>',"runs/"+step+"/"+id);
  }).join("")+'<div class="footline">Each scan ran against the isolated fixture database.</div>';
}
function showDetails(label,name,body){
  $("dialog-kicker").textContent=label;
  $("dialog-title").textContent=name;
  $("detail-body").innerHTML=body;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $("close").focus({preventScroll:true});
}
function inspect(id){
  if(id==="state"){
    showDetails("Simulation only","LOVI record · v"+stage.updates.length,list(Object.entries(record)));
  } else if(section==="evidence" && stage.evidence.includes(+id)){
    const e=find("evidence",+id),d=decisions.find(v=>v.evidence_id===e.id);
    const applied=data.updates.find(u=>u.evidence_id===e.id&&stage.updates.includes(u.id));
    const details=[["Evidence summary",e.summary],["Source · fictional URL",e.source+"\n"+e.url],
      ["Original validation",e.decision.replaceAll("_"," ")+" · "+e.confidence+" confidence"],["Validation reason",e.reason],
      ["Reviewer decision",d?(stage.approved.includes(d.id)?d.status+" · "+d.reviewer:"Pending"):"Automatic application"],
      ["Fixture publication",e.published],["Detected",time(e.detected)]];
    if(e.instructions)details.splice(2,0,["Simulated instructions",e.instructions]);
    if(e.versions.length)details.splice(2,0,["Fictional fixed version",e.versions]);
    if(e.revised)details.push(["Fixture revision",e.revised]);
    showDetails("Demo evidence E"+e.id+" · Run "+e.run_id,meta[e.change][0],list(details)+
      (d?link("Approval workflow","approvals/"+step):"")+(applied?link("View before and after","updates/"+step+"/"+applied.id):""));
  } else if(section==="updates" && stage.updates.includes(+id)){
    const u=find("updates",+id), e=find("evidence",u.evidence_id);
    const diff=Object.entries(u.after).filter(([k,v])=>JSON.stringify(v)!==JSON.stringify(u.before[k])).map(([k,v])=>{
      const prev=u.before[k];
      const before=k===NOTES?(prev||[]).length+" prior notes":value(prev);
      const after=k===NOTES?"Appended “"+v.at(-1)+"”":value(v);
      return '<div class="diff"><h3>'+esc(k)+'</h3><span>Before · '+esc(before)+'</span><span>After · '+esc(after)+'</span></div>';
    }).join("");
    showDetails("Simulated update U"+u.id+" · v"+(u.id-1)+" → v"+u.id,meta[e.change][0],
      '<p>'+esc(u.actor==="auto"?"Automatic":u.actor)+' · '+time(u.created)+'</p>'+diff+link("Source evidence","evidence/"+step+"/"+e.id)+
      (u.actor==="auto"?"":link("Reviewer decision","approvals/"+step)));
  } else if(section==="runs"&&stage.runs.includes(+id)){
    const run=find("runs",+id);
    showDetails("Recorded research · DEMO","Run "+id,list([["Status",run.status],["Started",time(run.started)],["Finished",time(run.finished)],
      ["CVEs scanned",run.scanned],["New evidence",run.findings]])+link("View this stage","evidence/"+[1,3,5][id-1]));
  }
}
function advance(){
  const route=["approvals/2","approvals/3","updates/4/6","runs/5","approvals/1"][step-1];
  location.hash=route;
}
function render(){
  const [tab,n,id]=location.hash.slice(1).split("/");
  section=sections.includes(tab)?tab:"evidence";
  step=/^[1-5]$/.test(n)?Number(n):stages.length;
  stage=stages[step-1];
  record=find("updates",stage.updates.at(-1)).after;
  decisions=data.decisions.filter(d=>stage.approved.includes(d.id)||stage.pending.includes(d.id));
  $("steps").innerHTML=stages.map((s,i)=>{
    const active=i===step-1, past=i<step-1;
    return (i?'<div class="pipe '+(i<step?"visited":"")+'"></div>':"")+
      '<a class="step '+(active?"active":past?"visited":"")+'" '+(active?'aria-current="step"':"")+' href="#'+section+"/"+(i+1)+'"><span>'+(past?icon("check"):i+1)+'</span>'+esc(s.name)+'</a>';
  }).join("");
  const [headline,message]=stageText[step-1];
  $("stage-status").innerHTML="<strong>"+headline+"</strong> "+message;
  $("next").innerHTML=step===5?icon("replay")+actions[4]:actions[step-1]+icon("arrow");
  const counts=[stage.evidence.length,decisions.length,stage.updates.length,stage.runs.length];
  $("tabs").innerHTML=sections.map((t,i)=>'<a '+(t===section?'class="active" aria-current="page"':"")+' href="#'+t+'/'+step+'">'+
    ["Evidence","Approvals","LOVI updates","Runs"][i]+'<span>'+counts[i]+'</span></a>').join("");
  $("content").innerHTML=({evidence:evidenceView,approvals:approvalView,updates:updateView,runs:runView})[section]();
  const replay=$("content").querySelector("[data-approve]");
  if(replay)replay.onclick=advance;
  $("state").innerHTML='<div class="section-title"><h2>Simulated LOVI record</h2>'+icon("db")+'</div>'+
    stat("Patch",record[PATCH]?badge("Available"):badge("Withdrawn","rose"))+
    stat("Fix",record[FIX]?badge("Released"):badge("Unknown","blue"))+
    stat("Fixed version","<strong>"+esc(value(record[VERSION]))+"</strong>")+
    stat("Workaround",record[WORK]?badge("Available"):badge("Unknown","blue"))+
    stat("Researcher notes","<strong>"+record[NOTES].length+"</strong>")+
    link("Inspect all fields",section+"/"+step+"/state");
  $("summary").innerHTML='<div class="section-title"><h2>Review progress</h2>'+icon("pulse")+'</div>'+
    info("Automatic updates",stage.updates.filter(u=>find("updates",u).actor==="auto").length)+
    info("Approved by reviewer",stage.approved.length)+info("Pending review",stage.pending.length)+
    info("New in latest run",find("runs",stage.runs.at(-1)).findings);
  if(dialog.open&&!id)dialog.close();
  if(id)inspect(id);
}
$("next").onclick=advance;
function dismiss(){
  dialog.close();
  history.replaceState(null,"","#"+section+"/"+step);
}
$("close").onclick=dismiss;
dialog.addEventListener("cancel",event=>{event.preventDefault();dismiss()});
dialog.addEventListener("click",event=>{if(event.target===dialog)dismiss()});
window.addEventListener("hashchange",render);
render();
