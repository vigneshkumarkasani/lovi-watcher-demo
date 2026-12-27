"use strict";
(() => {
if (window.top !== window.self) {document.body.textContent="Open the dashboard directly in a new tab.";return;}
const $=id=>document.getElementById(id);
const e=x=>String(x??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const stamp=s=>s?s.slice(0,19).replace("T"," "):"Not checked";
const text=s=>String(s||"").replaceAll("_"," ").toLowerCase();

const names={overview:"Overview",explorer:"CVE Explorer",watchlist:"Zero-Day Watchlist",tracker:"Remediation Tracker",evidence:"Evidence Explorer",reviews:"Pending Approvals",history:"Research History",updates:"Simulated LOVI Updates",health:"System Health"};
const paths={overview:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",explorer:"M10 3a7 7 0 1 0 .1 0M15 15l6 6",watchlist:"M2 12q10-16 20 0-10 16-20 0M12 9a3 3 0 1 0 .1 0",tracker:"M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5zM8 11l3 3 5-5",evidence:"M3 5h7l2 3h9v12H3zM7 12h10m-10 4h6",reviews:"M4 3h16v18H4zM8 12l3 3 5-6",history:"M3 10a9 9 0 1 1 1 7M3 4v6h6M12 7v5l4 2",updates:"M5 3h10l4 4v14H5zM9 12h6m-6 4h6m-1-13v5h5",health:"M2 12h5l3-8 4 16 3-8h5",excluded:"M12 3a9 9 0 1 0 .1 0M6 6l12 12"};
const ico=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const github="https://github.com/vigneshkumarkasani/lovi-watcher-backend";
const api="https://api.github.com/repos/vigneshkumarkasani/lovi-watcher-backend";
const access="https://github.com/settings/personal-access-tokens/new?name=LOVI+watcher&target_name=vigneshkumarkasani&expires_in=7&contents=read&actions=write";
const summary=window.IMPORT_SUMMARY;
let desktop=null;
let token="",data=null,records=[],page=1,search="",mapping="",year="",busy=false,epoch=0,view="",evidenceSearch="",notice="",isError=false;
const panel=$("panel");
const pill=(s,t="")=>'<span class="pill '+t+'">'+e(s)+'</span>';
const link=(s,url)=>'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(s)+'</a>';
const button=(label,action,id="",style="")=>'<button class="'+style+'" data-do="'+action+'" data-id="'+e(id)+'">'+e(label)+'</button>';
const go=(label,to,style="")=>'<a class="button '+style+'" href="#'+to+'">'+e(label)+'</a>';
const sourceLink=url=>{try{const u=new URL(url);if(u.protocol==="https:"&&!u.username&&!u.password)return link(u.host,u.href)}catch{}return "Unavailable"};
const line=(k,v)=>'<div class="line"><span>'+e(k)+'</span><b>'+e(v)+'</b></div>';
const metric=(k,v,icon)=>'<div class="kpi"><div class="between"><span>'+e(k)+'</span>'+ico(icon)+'</div><strong>'+e(v)+'</strong></div>';
const details=rows=>'<dl>'+rows.map(([k,v])=>'<dt>'+e(k)+'</dt><dd>'+e(v??"Unknown")+'</dd>').join("")+'</dl>';
const raw=(title,obj)=>'<details><summary>'+e(title)+'</summary><pre>'+e(JSON.stringify(obj,null,2))+'</pre></details>';
const empty=(title,body,cta="")=>'<div class="card empty"><h2>'+e(title)+'</h2><p>'+e(body)+'</p>'+cta+'</div>';
const table=(headers,rows)=>'<div class="tbl"><table><thead><tr>'+headers.map(h=>"<th>"+e(h)+"</th>").join("")+'</tr></thead><tbody>'+rows.map(r=>"<tr>"+r.map(c=>"<td>"+c+"</td>").join("")+"</tr>").join("")+'</tbody></table></div>';
const section=(title,content)=>'<section class="card"><h2>'+e(title)+'</h2>'+content+'</section>';
const connection=()=>button("Connect GitHub","connect","","primary");
const choose=()=>button("Open local JSON","file");
const locked=()=>empty("Private workspace","Connect to the private backend to load research, decisions and simulated updates.",connection());
const caseBtn=key=>button(key,"inspect",key,"aslink");
const findEvidence=id=>data.evidence.find(item=>item.id===Number(id));
function show(title,html){
 $("panel-title").textContent=title;$("panel-body").innerHTML=html;$("dialog-error").textContent="";
 if(!panel.open)panel.showModal();panel.scrollTop=0;
}
function report(message,error=false){
 notice=message;isError=error;
 $("notice").innerHTML=notice?'<div class="notice '+(isError?"error":"")+'"><span>'+e(notice)+'</span>'+(busy?pill("In progress","blue"):button("Dismiss","dismiss","","aslink"))+'</div>':"";
}
function onError(err){
 const msg=err instanceof Error?err.message:String(err);
 if(panel.open)$("dialog-error").textContent=msg;else report(msg,true);
}
async function request(path,body=null,rawFile=false){
 if(desktop)return desktop.request(path,body);
 if(!token)throw Error("Connect to GitHub first.");
 const headers={Accept:rawFile?"application/vnd.github.raw+json":"application/vnd.github+json","X-GitHub-Api-Version":"2026-03-10",Authorization:"Bearer "+token};
 if(body)headers["Content-Type"]="application/json";
 const res=await fetch(api+path,{headers,method:body?"POST":"GET",body:body?JSON.stringify(body):undefined,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(25000)});
 if(!res.ok)throw Error(({401:"Authentication expired. Reconnect with a new fine-grained token.",403:"Permission denied or GitHub rate limit reached. Check repository access and Actions permissions.",404:"Private backend not accessible. Select lovi-watcher-backend in the token’s repository permissions.",422:"GitHub could not start this operation. Refresh and try again."})[res.status]||"GitHub returned HTTP "+res.status);
 return res;
}
async function readState(){
 const r=await request("/contents/state/dashboard.json?ref=main",null,true);
 const d=await r.json();
 if(d.schema!==1||d.dataset_sha256!==summary.digest||d.metrics.unconfirmed!==summary.total||d.metrics.confirmed||d.metrics.excluded)throw Error("Unexpected catalog state. Connection stopped.");
 return d;
}
async function catalog(bytes){
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");
 if(hash!==summary.digest)throw Error("Select the original sample_500_cve_cpe.json. The file checksum differs.");
 const rows=JSON.parse(new TextDecoder().decode(bytes));
 if(rows.length!==summary.total)throw Error("Unexpected number of records.");
 return rows.map(r=>({...r,terms:[r.cve_id,r.cve_vul_description,r.source_batch,r.reason,r.research_status,...r.cpes.map(x=>x.cpe)].join(" ").toLowerCase()}));
}
function disconnect(){
 epoch++;desktop=null;token="";data=null;records=[];search="";mapping="";year="";evidenceSearch="";page=1;busy=false;
 panel.close();$("panel-body").replaceChildren();report("");render();
}
async function loadPrivate(version){
 const repo=await (await request("")).json();
 if(!repo.private||repo.id!==1513919778)throw Error("Private repository check failed.");
 if(version!==epoch)return;
 const snapshot=await readState();
 if(version!==epoch)return;
 const r=await request("/contents/data/input/sample_500_cve_cpe.json?ref=main",null,true);
 const rows=await catalog(await r.arrayBuffer());
 if(version!==epoch)return;
 data=snapshot;records=rows;
 window.LoviPC?.remember(!!desktop);
 panel.close();render();
 report((desktop?"Connected as "+repo.login+" on this PC.":"Private workspace connected.")+" All "+rows.length+" records remain unconfirmed.");
}
function signIn(){
 epoch++;desktop=null;token="";
 if(!window.LoviPC)return tokenLogin();
 const other=location.protocol==="https:"?button("Use a temporary token","tokenLogin"):"";
 show("Connect GitHub",'<div class="stack"><h3>Use your Windows GitHub sign-in</h3><p>Connect through the LOVI helper on this PC to run research and review updates. This browser will reconnect automatically until you disconnect.</p><p>Use this option only in your own browser profile. The GitHub credential stays on this computer.</p><div class="actions">'+button("Connect on this PC","pcLogin","","primary")+other+'</div>'+button("Forget this browser","forget","","aslink")+'</div>');
}
async function pcLogin(automatic=false){
 const version=++epoch;
 token="";desktop=null;
 if(automatic)report("Reconnecting to your GitHub workspace on this PC…");
 else show("Connect on this PC","<p>Checking this browser’s pairing…</p>");
 let device;
 try{
  device=await window.LoviPC.identity(!automatic);
  if(version!==epoch)return;
  desktop=device;
  await loadPrivate(version);
 }catch(err){
  if(version!==epoch)return;
  desktop=null;
  if(automatic||!panel.open){report(err.message+" Use Connect GitHub to retry.",true);return}
  const hint=device?'<div class="card"><h3>Pair this browser once</h3><p>Open Pair LOVI.cmd in your LOVI project folder on this PC. Enter this public browser ID and then choose Retry.</p><pre>'+e(device.id)+'</pre><p>Pair only your own browser. The ID identifies a public key and contains no GitHub credentials.</p></div>':"";
  show("Connect on this PC",'<div class="stack"><p>'+e(err.message)+'</p>'+hint+'<div class="actions">'+button("Retry","pcLogin","","primary")+button("Back","connect")+'</div></div>');
 }
}
function tokenLogin(){
 if(location.protocol!=="https:"||location.hostname!=="vigneshkumarkasani.github.io")throw Error("Use the published HTTPS dashboard to sign in.");
 show("Connect private workspace",'<div class="stack"><p>Use a fine-grained GitHub token for '+link("lovi-watcher-backend",github)+'. Select <b>Only select repositories</b> and choose only that repository.</p><div class="card">'+line("Contents","Read-only")+line("Actions","Read and write")+'</div><p>'+link("Set up a fine-grained token on GitHub",access)+'</p><form id="login" class="stack" autocomplete="off"><label>Session token<input id="secret" type="password" required autocomplete="off" spellcheck="false" placeholder="github_pat_…"></label><p>The token goes directly to api.github.com. It stays in memory until you disconnect or reload. Never use a classic or all-repository token.</p><button class="primary" type="submit">Connect to GitHub</button></form></div>');
 $("login").onsubmit=async event=>{
  event.preventDefault();
  const value=$("secret").value.trim();$("secret").value="";
  if(!value.startsWith("github_pat_"))return onError(Error("Use a fine-grained, single-repository token."));
  token=value;
  const version=++epoch;
  const submit=event.currentTarget.querySelector("button");submit.disabled=true;submit.textContent="Connecting…";
  try{
   await loadPrivate(version);
  }catch(err){if(version===epoch){token="";onError(err);submit.disabled=false;submit.textContent="Connect to GitHub"}}
 };
}
async function sync(){
 if(busy)return;
 const v=epoch;const next=await readState();
 if(v===epoch){data=next;render();report("Latest private state loaded.")}
}
async function dispatch(body){
 if(busy||!data||(!desktop&&!token))throw Error("Connect and wait for the current job to finish.");
 const v=epoch,id=crypto.randomUUID();
 panel.close();busy=true;render();report("Sending your request to the private Python worker…");
 try{
  const res=await request("/actions/workflows/dispatch.yml/dispatches",{ref:"main",inputs:{request:JSON.stringify({...body,request_id:id})}});
  const run=res.status===204?null:await res.json();
  const runId=run?.workflow_run_id||run?.run_id;
  if(v!==epoch)return;
  report("GitHub accepted the job. Waiting for the saved result…");
  for(let i=0;i<105;i++){
   await new Promise(resolve=>setTimeout(resolve,4500));
   if(v!==epoch)return;
   if(runId){
    const job=await (await request("/actions/runs/"+Number(runId))).json();
    if(v!==epoch)return;
    if(job.status!=="completed"){report("GitHub job "+runId+" · "+text(job.status)+". You can keep browsing.");continue}
    if(job.conclusion!=="success")throw Error("The job "+text(job.conclusion)+". Refresh before retrying. See System Health for the workflow log.");
   }
   const next=await readState();
   if(v!==epoch)return;
   const receipt=next.receipts.find(x=>x.id===id);
   if(!receipt)continue;
   data=next;busy=false;
   report(body.action==="research"?"Research "+text(receipt.status)+" · "+receipt.new+" new findings for "+body.cve+".":"Decision saved · "+text(receipt.status)+".",receipt.status==="FAILED");
   if(body.action==="research")evidenceSearch=body.cve;
   location.hash=body.action==="research"?"evidence":body.action==="approve"?"updates":"reviews";
   render();return;
  }
  throw Error("No receipt yet. Refresh or inspect the job in System Health before retrying.");
 }catch(err){if(v===epoch){busy=false;render();onError(err)}}
}
function overview(){
 const m=data?.metrics||summary;
 let html="";
 if(!data)html+='<section class="hero"><div><h2>'+(records.length?"Local catalog open":"Connect your private workspace")+'</h2><p>'+(records.length?"Browse the verified file in this tab. Connect to run research and review changes.":"Connect for live research and approvals, or open the original JSON to browse it on this device.")+'</p></div><div class="actions">'+(records.length?go("Browse CVEs","explorer"):choose())+button("Connect GitHub","connect","","ghost")+'</div></section>';
 html+='<div class="grid">'+metric("Imported CVEs",m.total,"explorer")+metric("Confirmed zero-days",m.confirmed,"tracker")+metric("Unconfirmed",m.unconfirmed,"history")+metric("Excluded",m.excluded,"excluded")+'</div>';
 const bars=Object.entries(m.statuses).sort((a,b)=>b[1]-a[1]).map(([k,n],i)=>'<div class="meter-head"><span>'+e(k)+'</span><span><small>'+(100*n/m.total).toFixed(1)+'%</small>'+n+'</span></div><progress class="meter '+["","teal","gold"][i]+'" max="'+m.total+'" value="'+n+'"></progress>').join("");
 const mappingCard=section("CPE mapping status",'<p>Mapping labels do not determine zero-day eligibility.</p>'+bars);
 const coverage=section("Remediation coverage",'<p>Approved changes in the private simulation</p>'+[["Patch available","patches"],["Fix released","fixes"],["Workaround available","workarounds"],["Pending approvals","pending"]].map(([label,k])=>line(label,data?m[k]:"Private")).join(""));
 html+='<div class="columns">'+mappingCard+coverage+'</div>';
 if(data){
  const latest=data.runs[0];
  html+='<div class="card between"><div><h2>Latest research</h2><p class="gap">'+(latest?e(latest.cve_id)+" · "+e(text(latest.status))+" · "+m.new_findings+" new findings · "+stamp(latest.finished):"No manual investigations yet.")+'</p></div><div class="actions">'+go("Review queue","reviews")+go("Explore CVEs","explorer","primary")+'</div></div>';
 }else html+='<div class="sub">Verified import summary · '+stamp(summary.issued)+' UTC. Individual CVEs and research history are private.</div>';
 return html;
}
function explorer(){
 if(!records.length)return empty("Browse the "+summary.total+" imported CVEs","Connect to the backend or open sample_500_cve_cpe.json. Local browsing verifies the file checksum and never uploads the file.",'<div class="actions center">'+connection()+choose()+'</div>');
 const options=(values,current)=>values.map(v=>'<option '+(v===current?"selected":"")+'>'+e(v)+'</option>').join("");
 return '<div class="card"><div class="between"><h2>Imported records</h2>'+pill(data?"Private workspace":"Local file · Read only","green")+'</div><div class="filters"><label>Search records<input id="search" type="search" value="'+e(search)+'" placeholder="CVE, vendor, product or description"></label><label>Mapping status<select id="mapping"><option value="">All statuses</option>'+options(Object.keys(summary.statuses),mapping)+'</select></label><label>Year<select id="year"><option value="">All years</option>'+options([...new Set(records.map(r=>r.cve_id.slice(4,8)))],year)+'</select></label>'+button("Clear","clear")+'</div><div id="results"></div></div>';
}
function results(){
 const rows=records.filter(r=>(!mapping||r.status===mapping)&&(!year||r.cve_id.slice(4,8)===year)&&r.terms.includes(search.toLowerCase().trim()));
 const pages=Math.max(1,Math.ceil(rows.length/25));page=Math.min(page,pages);
 const selected=rows.slice((page-1)*25,page*25);
 $("results").innerHTML='<div class="between sub"><span>'+rows.length+' matching record'+(rows.length===1?"":"s")+' · All unconfirmed</span><span>Page '+page+' of '+pages+'</span></div>'+
 table(["CVE","Vendor / product","Status","Confidence","CPEs",""],selected.map(r=>[caseBtn(r.cve_id),e(r.best_cpe.split(":").slice(3,5).join(" / ")),pill(r.status),e(r.best_confidence),r.cpes.length,button("Inspect","inspect",r.cve_id)]))+
 '<div class="pages"><span class="sub">'+(rows.length?(page-1)*25+1:0)+'–'+Math.min(page*25,rows.length)+' of '+rows.length+'</span><div class="actions">'+(page>1?button("Previous","prev"):"")+(page<pages?button("Next","next"):"")+'</div></div>';
}
function inspect(key){
 const r=records.find(x=>x.cve_id===key);
 if(!r)return;
 const {terms,...original}=r;
 const cpes=r.cpes.map((c,i)=>'<div class="card"><b>CPE '+(i+1)+' · '+e(c.confidence)+'</b><pre>'+e(c.cpe)+'</pre><p>'+e(c.basis)+" · "+e(c.source)+(c.generated?" · Generated":"")+(c.evidence_url?" · "+sourceLink(c.evidence_url):"")+'</p></div>').join("");
 show(key,'<div class="stack"><div class="row">'+pill("UNCONFIRMED","amber")+pill(r.status)+'</div><p>'+e(r.cve_vul_description)+'</p>'+details([["Source batch",r.source_batch],["Reason",r.reason||"No reason supplied"],["Research metadata",r.research_status||"Not supplied"]])+cpes+raw("Complete imported JSON",original)+'<p>Manual research sends this CVE identifier to public advisory services. It never adds it to the watchlist.</p><div class="actions">'+(data?button("Run live research","research",key,"primary")+button("View evidence","byCve",key):connection())+'</div></div>');
}
function evidenceDetails(item){
 return '<div class="stack"><div class="row">'+pill(item.decision.replaceAll("_"," "),item.decision==="REJECTED"?"red":item.decision==="CONFIRMED"?"green":"amber")+pill("Confidence · "+text(item.confidence))+'</div><p>'+e(item.summary)+'</p><div>'+e(item.source)+' · '+sourceLink(item.url)+'</div>'+
 details([["Source URL",item.url],["Validation reason",item.reason],["Claim",text(item.kind)],["Detected change",text(item.change)],["Vendor / product",(item.vendor||"Unknown")+" / "+(item.product||"Unknown")],["Fixed versions",item.versions.join(", ")||"Not documented"],["Workaround",item.instructions||"Not documented"],["Published",item.published||"Unknown"],["Detected",stamp(item.detected)]])+'</div>';
}
function evidence(){
 if(!data.evidence.length)return empty("No evidence collected","Open a record in CVE Explorer to run a manual lookup.",go("Explore CVEs","explorer","primary"));
 return section("Public-source evidence",'<p>Each row preserves the original validation decision, including after review.</p><div class="filters"><label>Filter by CVE, source or decision<input id="e-filter" type="search" placeholder="Search findings" value="'+e(evidenceSearch)+'"></label>'+button("Clear","clearEvidence")+'</div><div id="findings"></div>');
}
function findings(){
 evidenceSearch=$("e-filter").value;
 const term=evidenceSearch.trim().toLowerCase();
 const matches=data.evidence.filter(r=>[r.cve_id,r.source,r.kind,r.decision,text(r.decision),r.summary].join(" ").toLowerCase().includes(term));
 if(!matches.length){$("findings").innerHTML=empty("No matching findings","Clear the filter to view all evidence, or check the source results in Research History.",go("Research History","history"));return}
 $("findings").innerHTML=table(["CVE","Source","Finding","Original validation",""],matches.map(r=>[caseBtn(r.cve_id),e(r.source),e(text(r.kind)),pill(text(r.decision),r.decision==="CONFIRMED"?"green":r.decision==="NEEDS_REVIEW"?"amber":"red"),button("Inspect","evidence",r.id)]));
}
function reviewDialog(id){
 const p=data.reviews.find(x=>x.id===Number(id)),ev=findEvidence(p.evidence_id);
 const state=data.states.find(x=>x.cve_id===p.cve_id&&x.product_key===p.target);
 show("Review · "+p.cve_id,evidenceDetails(ev)+'<div class="card gap"><h3>Simulation · '+e(p.target)+'</h3><p>Current revision '+p.current_revision+'. '+(ev.kind==="ADVISORY_UPDATED"?"Approval appends a note only.":"Check the vendor, product and supporting evidence before applying this change.")+'</p>'+raw("Current fields",state?.fields||{})+'</div><form id="decision" class="stack gap"><label>Review rationale<textarea required maxlength="1500" id="reason" placeholder="Identify what you checked and why. Do not include secrets."></textarea></label><div class="actions"><button type="submit" value="approve" class="primary">Approve simulated update</button><button type="submit" value="reject">Reject finding</button></div></form>');
 $("decision").onsubmit=event=>{
  event.preventDefault();
  const reason=$("reason").value.trim();
  if(!reason)return onError(Error("Enter a review rationale."));
  dispatch({action:event.submitter.value,cve:p.cve_id,item:p.id,revision:p.current_revision,reason}).catch(onError);
 };
}
function reviews(){
 const pending=data.reviews.filter(p=>p.status==="PENDING"),done=data.reviews.filter(p=>p.status!=="PENDING");
 const cards=pending.map(p=>{
  const ev=findEvidence(p.evidence_id);
  return '<article class="entry"><div class="between"><div class="heading">'+caseBtn(p.cve_id)+pill("Pending","amber")+pill(ev.source)+'</div>'+button("Review finding","review",p.id,"primary")+'</div><p>'+e(ev.summary)+'</p><p class="sub">'+e(ev.reason)+" · "+e(p.target)+'</p></article>';
 }).join("");
 return (cards||empty("No open reviews","New proposed changes appear here after a manual lookup.",go("Explore CVEs","explorer")))+(done.length?section("Decision history",table(["CVE","Decision","Researcher","Closed","Rationale"],done.map(p=>[caseBtn(p.cve_id),pill(p.status),e(p.reviewer),stamp(p.closed),e(p.rationale)]))):"");
}
function historyView(){
 if(!data.runs.length)return empty("No research history","Select a CVE to start a live lookup.",go("Browse records","explorer"));
 return section("Manual investigations",'<p>Open a run for the source-by-source results.</p>'+table(["Run","CVE","Started","Status","New evidence",""],data.runs.map(r=>[r.id,caseBtn(r.cve_id),stamp(r.started),pill(r.status,r.status==="COMPLETE"?"green":"amber"),r.findings,button("Sources","run",r.id)])));
}
function tracker(){
 const names=["Is Patch Available","Is Fix Released","Is Work Around Available"];
 const flag=(r,k)=>k in r.fields?pill(r.fields[k]?"Yes":"No",r.fields[k]?"green":"red"):"Unknown";
 if(!data.states.length)return empty("No applied changes","Unreviewed claims stay in the approval queue.",go("View approvals","reviews","primary"));
 return section("Approved simulation state",table(["CVE","Product","Patch","Fix","Workaround","Versions",""],data.states.map(r=>[caseBtn(r.cve_id),e(r.product_key),...names.map(k=>flag(r,k)),e((r.fields["Fixed Versions"]||[]).join(", ")||"Unknown"),button("Inspect","state",r.id)])));
}
function updates(){
 if(!data.updates.length)return empty("No simulated updates","Approved findings are recorded here with their previous values.",go("View approvals","reviews","primary"));
 return data.updates.map(r=>'<div class="entry"><div class="between"><div class="heading">'+caseBtn(r.cve_id)+pill("Simulated","blue")+'</div><span class="sub">'+stamp(r.created)+'</span></div><h3>'+e(text(r.change))+'</h3><p>'+e(r.actor)+' · '+e(r.product)+'</p>'+raw("Before",r.before)+raw("After",r.after)+button("Inspect evidence","evidence",r.evidence_id)+'</div>').join("");
}
function health(){
 return '<div class="stack">'+section("Private Python backend",'<p>Last committed state · '+stamp(data.issued)+' UTC. '+link("View workflow jobs",github+"/actions/workflows/dispatch.yml")+'</p>'+table(["Source","Last result","Checked","Details"],data.sources.map(s=>[e(s.name),pill(s.status,s.status==="OK"?"green":"amber"),stamp(s.checked),e(s.detail)])))+
 section("Audit log",table(["Time","Actor","Event","CVE","Details"],data.audit.map(a=>[stamp(a.created),e(a.actor),e(a.action),e(a.cve_id||"—"),raw("View",a.detail)])))+'</div>';
}
function render(){
 const route=location.hash.slice(1);
 view=Object.hasOwn(names,route)?route:"overview";
 $("title").textContent=names[view];
 document.title=names[view]+" · LOVI";
 const groups={overview:"Monitoring",tracker:"Research",history:"Operations"};
 $("nav").innerHTML=Object.entries(names).map(([k,label])=>(groups[k]?'<div class="group">'+groups[k]+'</div>':"")+'<a href="#'+k+'" '+(view===k?'class="active" aria-current="page"':"")+'>'+ico(k)+e(label)+(k==="reviews"&&data?.metrics.pending?'<em>'+data.metrics.pending+'</em>':"")+'</a>').join("");
 $("actions").innerHTML=data?pill(desktop?"Connected · This PC":"Connected","green")+button("Refresh","refresh")+button("Disconnect","disconnect"):pill(records.length?"Local catalog":"Private backend","blue")+(view==="watchlist"||(records.length&&view==="explorer")?connection():"");
 if(view==="overview")$("body").innerHTML=overview();
 else if(view==="explorer")$("body").innerHTML=explorer();
 else if(view==="watchlist")$("body").innerHTML=empty("No confirmed zero-days","All "+summary.unconfirmed+" imported records are unconfirmed. Manual research does not enroll a CVE in monitoring.",go("Explore CVEs","explorer","primary"));
 else $("body").innerHTML=data?({tracker,evidence,reviews,history:historyView,updates,health})[view]():locked();
 if($("search")){
  $("search").oninput=ev=>{search=ev.target.value;page=1;results()};
  $("mapping").onchange=ev=>{mapping=ev.target.value;page=1;results()};
  $("year").onchange=ev=>{year=ev.target.value;page=1;results()};
  results();
 }
 if($("e-filter")){$("e-filter").oninput=findings;findings()}
 document.querySelectorAll('[data-do="review"],[data-do="refresh"]').forEach(b=>b.disabled=busy);
}
const operations={
 connect:signIn,tokenLogin,pcLogin:()=>pcLogin(false),
 forget:async()=>{await window.LoviPC.forget();disconnect();report("Browser pairing removed. You can pair again with a new browser ID.")},
 refresh:sync,disconnect:()=>{window.LoviPC?.remember(false);disconnect();report("Disconnected. Automatic sign-in is off. Use Connect GitHub to reconnect or forget this browser.")},dismiss:()=>report(""),file:()=>$("file").click(),
 byCve:key=>{evidenceSearch=key;panel.close();location.hash="evidence";render()},
 clearEvidence:()=>{evidenceSearch="";render()},
 inspect,clear:()=>{search=mapping=year="";page=1;render()},
 next:()=>{page++;results()},prev:()=>{page--;results()},
 research:key=>dispatch({action:"research",cve:key}),review:reviewDialog,
 evidence:id=>{
  const ev=findEvidence(id),p=data.reviews.find(x=>x.evidence_id===ev.id);
  show(ev.cve_id+" · Finding "+ev.id,evidenceDetails(ev)+(p?.status==="PENDING"?'<div class="actions gap">'+button("Review finding","review",p.id,"primary")+'</div>':p?details([["Decision",p.status],["Rationale",p.rationale]]):""));
 },
 state:id=>{const s=data.states.find(v=>v.id===Number(id));show(s.cve_id+" · Simulation",details(Object.entries(s.fields).map(([k,v])=>[k,JSON.stringify(v,null,2)])))},
 run:id=>{const r=data.runs.find(v=>v.id===Number(id));show("Run "+r.id+" · "+r.cve_id,table(["Source","Result","Claims","Error"],Object.entries(r.results).map(([n,v])=>[e(n),pill(v.status,v.status==="OK"?"green":"amber"),v.claims,e(v.error||"—")]))+details([["Finished",stamp(r.finished)],["New findings",r.findings]]))}
};
document.addEventListener("click",async event=>{
 const b=event.target.closest("[data-do]");
 if(b&&!b.disabled){try{await operations[b.dataset.do](b.dataset.id)}catch(err){onError(err)}}
 if(event.target.closest("nav a")||event.target.closest("main")){ $("rail").classList.remove("show");$("menu").setAttribute("aria-expanded","false") }
});
$("file").onchange=async ev=>{
 const f=ev.target.files[0];ev.target.value="";if(!f)return;
 try{
  if(f.size>1000000)throw Error("Select the original unmodified JSON file.");
  records=await catalog(await f.arrayBuffer());search=mapping=year="";page=1;
  location.hash="explorer";render();report("Opened "+records.length+" records in this tab. No file was uploaded.");
 }catch(err){onError(err)}
};
$("close").onclick=()=>panel.close();
panel.addEventListener("close",()=>{if(!data&&(desktop||token)){epoch++;desktop=null;token=""} $("panel-body").replaceChildren();$("dialog-error").textContent=""});
$("menu").onclick=()=>{$("menu").setAttribute("aria-expanded",$("rail").classList.toggle("show")?"true":"false")};
window.addEventListener("hashchange",()=>{panel.close();render();window.scrollTo(0,0)});
window.addEventListener("pagehide",disconnect);
window.addEventListener("pageshow",ev=>{if(ev.persisted&&window.LoviPC?.remembered())pcLogin(true)});
render();
if(window.LoviPC?.remembered())pcLogin(true);
})();
