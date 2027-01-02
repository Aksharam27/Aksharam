/* Akshardham Tech features: MCB records, task extras, QR (lazy-loaded), offline. Loaded before the main script. */
function jget(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function isMC(){return st.role=="Main Committee"}
function isLead(){return st.role=="Main Committee"||st.role=="Department Head"}
function canEditMcb(){return isMC()||st.role=="Department Head"&&st.dept=="Electrical"}
function seesElec(){return isMC()||st.dept=="Electrical"}
function missing(e){return e&&e.status==404}
var SETUP_MSG="Run supabase_update.sql in Supabase to turn this on.";
function csvCell(c){c=String(c==null?"":c);if(/^[=+\-@]/.test(c))c="'"+c;return'"'+c.replace(/"/g,'""')+'"'}
function download(name,rows){
 var a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.map(function(r){return r.map(csvCell).join(",")}).join("\r\n")],{type:"text/csv;charset=utf-8"}));
 a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
}
function parseCsv(s){
 var rows=[],r=[],c="",q=false;s=s.replace(/^\ufeff/,"");
 var sep=s.split("\n")[0].indexOf(";")>-1&&s.split("\n")[0].indexOf(",")<0?";":",";
 for(var i=0;i<s.length;i++){
  var x=s[i];
  if(q){if(x=='"'){if(s[i+1]=='"'){c+='"';i++}else q=false}else c+=x}
  else if(x=='"')q=true;else if(x==sep){r.push(c);c=""}
  else if(x=="\n"){r.push(c);rows.push(r);r=[];c=""}else if(x!="\r")c+=x;
 }
 if(c||r.length){r.push(c);rows.push(r)}
 return rows;
}

/* ---------- Dynamic script loader (Fast Startup) ---------- */
var jsqrLoaded=false;
function loadJsQr(){
 if(jsqrLoaded||typeof jsQR!=="undefined")return Promise.resolve();
 return new Promise(function(ok,no){
  var s=document.createElement("script");
  s.src="jsqr.js";
  s.onload=function(){jsqrLoaded=true;ok()};
  s.onerror=function(){no(new Error("Could not load QR scanner. Check internet."))};
  document.head.appendChild(s);
 });
}

/* ---------- MCB records ---------- */
var MCB_STATUS=["Operational","Faulty","Under repair","Off"];
var mcbMap=null,mcbAt=0,mcbBusy=false,mcbMissing=false,shownCode="";
function mcbData(){return mcbMap||(mcbMap=jget("akmcb",{}))}
async function loadMcb(force){
 if(mcbBusy||!st.rt&&!st.at||!force&&Date.now()-mcbAt<60000)return;
 mcbBusy=true;mcbAt=Date.now();
 try{
  var all={},off=0,page;
  do{
   page=await authed("/rest/v1/mcb?select=*&order=code&limit=1000&offset="+off);
   page.forEach(function(r){all[r.code]=r});off+=page.length;
  }while(page.length==1000);
  mcbMap=all;mcbMissing=false;jset("akmcb",all);
  if(st.v=="sec"&&shownCode&&$("res")&&$("res").innerHTML)showR(shownCode,true);
 }catch(e){if(missing(e))mcbMissing=true}
 finally{mcbBusy=false}
}
function showR(c,quiet){
 if(codes().indexOf(c)<0)return $("res").innerHTML='<div class="er">Code not found</div>';
 var a=c.split("-"),sm=st.sec=="Sabha Mandap",m=mcbData()[c];
 shownCode=c;$("q").value=c;$("sg").innerHTML="";
 var info=m?row("Amps",m.amps?m.amps+" A":"-")+row("Connected to",'<span data-raw data-orig data-tr="'+esc(m.load)+'">'+esc(m.load||"-")+'</span>')
   +row("Status",'<span class="status'+(m.status=="Operational"?"":" warn")+'">'+esc(m.status)+'</span>')
   +(m.note?row("Note",'<span data-raw data-orig data-tr="'+esc(m.note)+'">'+esc(m.note)+'</span>'):"")
   +row("Last updated",'<span data-raw>'+esc((m.updated_by||"-")+", "+when(m.updated_at))+'</span>')
  :'<div class="card m" style="margin:10px 0;box-shadow:none">'+(mcbMissing?SETUP_MSG:"No record saved for this MCB yet.")+'</div>';
 $("res").innerHTML='<div class="card res"><b style="font-size:18px">'+c+'</b>'+row("Section",st.sec)+row("Panel",a[1])+(sm?row("Floor",FL[a[2]]):"")+row("Shaft",a[a.length-2])+row("MCB",a[a.length-1])+info+floorMap(st.sec,a[1],sm?a[2]:"",a[a.length-2],c)
  +(canEditMcb()?'<button class="p" onclick="editMcb(\''+c+'\')">'+(m?"Edit record":"Add record")+'</button>':"")
  +(isLead()&&seesElec()?'<button onclick="taskFor(\''+c+'\')">Create task for this MCB</button>':"")+'</div>';
 if(!quiet)$("res").scrollIntoView({behavior:"smooth",block:"start"});
}
function editMcb(c){go("mcb",{mcode:c})}
function taskFor(c){go("newtask",{tcode:c,tdept:"Electrical"})}
function vMcb(){
 var c=st.mcode,m=mcbData()[c]||{};
 return bar("MCB record","history.back()")+'<div class="card"><h3 style="margin:0 0 10px">'+esc(c)+'</h3>'
 +'<label>Amps<input id="ma" inputmode="numeric" maxlength="4" value="'+esc(m.amps||"")+'"></label>'
 +'<label>Connected to<input id="ml" maxlength="200" placeholder="e.g. Hall lights, row 2" value="'+esc(m.load)+'"></label>'
 +'<label>Status<select id="ms">'+MCB_STATUS.map(function(s){return'<option value="'+s+'"'+(s==m.status?" selected":"")+'>'+s+'</option>'}).join("")+'</select></label>'
 +'<label>Note<input id="mn" maxlength="500" value="'+esc(m.note)+'"></label>'
 +'<div class="er" id="er"></div><button class="p" id="mbtn" onclick="saveMcb()">Save</button></div><div id="hist"></div>';
}
async function saveMcb(){
 var c=st.mcode,er=$("er"),b=$("mbtn"),a=$("ma").value.trim();
 if(a&&!(/^\d+$/.test(a)&&+a>=1&&+a<=1000))return er.textContent="Amps must be a number from 1 to 1000";
 var body={amps:a?+a:null,load:$("ml").value.trim(),status:$("ms").value,note:$("mn").value.trim()};
 b.disabled=true;er.textContent="Saving…";
 try{
  if(!st.at)await session();
  var q="/rest/v1/mcb?code=eq."+encodeURIComponent(c),res;
  try{res=await api(q,body,st.at,"PATCH")}
  catch(e){if(e.status!=401)throw e;await session();res=await api(q,body,st.at,"PATCH")}
  if(!res.length)res=await authed("/rest/v1/mcb",Object.assign({code:c},body));
  mcbData()[c]=res[0];jset("akmcb",mcbMap);go("sec");showR(c);
 }catch(e){er.textContent=missing(e)?SETUP_MSG:e.message;b.disabled=false}
}
async function loadHistory(){
 var c=st.mcode;if(!canEditMcb())return;
 try{
  var h=await authed("/rest/v1/mcb_log?select=*&order=id.desc&limit=5&code=eq."+encodeURIComponent(c));
  if($("hist")&&c==st.mcode&&h.length)$("hist").innerHTML='<div class="sec-t">History</div><div class="card">'+h.map(function(x){return'<div class="kv" style="display:block"><b>'+esc(x.status)+'</b> · '+esc(x.amps?x.amps+" A":"-")+' · <span data-raw>'+esc(x.load||"-")+'</span><div class="m" data-raw>'+esc((x.updated_by||"-")+", "+when(x.updated_at))+'</div></div>'}).join("")+'</div>';
 }catch(e){}
}
function allCodes(){
 var old=st.sec,a=[];S.forEach(function(s){st.sec=s;a=a.concat(codes())});st.sec=old;return a;
}
function exportMcb(){
 var d=mcbData();
 download("Akshardham_Tech_MCB.csv",[["code","amps","connected_load","status","note"]].concat(allCodes().map(function(c){var m=d[c]||{};return[c,m.amps,m.load,m.status,m.note]})));
}
function csvToMcb(text){
 var rows=parseCsv(text),ok={},bad=[],valid=new Set(allCodes());
 var head=(rows.shift()||[]).map(function(h){return h.trim().toLowerCase()});
 var col=function(n){return head.indexOf(n)};
 if(col("code")<0)return{list:[],bad:["The first row must have a 'code' column"]};
 rows.forEach(function(r,i){
  var get=function(n){return col(n)<0?"":(r[col(n)]||"").trim().replace(/^'(?=[=+\-@])/,"")};
  var c=get("code").toUpperCase(),a=get("amps").replace(/\s*A$/i,""),l=get("connected_load"),s=get("status"),n=get("note");
  if(!a&&!l&&!s&&!n)return;
  var status=s?MCB_STATUS.filter(function(x){return x.toLowerCase()==s.toLowerCase()})[0]:"Operational";
  if(!valid.has(c)||a&&!(/^\d+$/.test(a)&&+a>=1&&+a<=1000)||!status||l.length>200||n.length>500)return bad.push("Row "+(i+2)+": "+(c||"?"));
  ok[c]={code:c,amps:a?+a:null,load:l,status:status,note:n};
 });
 return{list:Object.keys(ok).map(function(k){return ok[k]}),bad:bad};
}
async function importMcb(f){
 if(!f)return;var er=$("imp");
 var r=csvToMcb(await f.text());
 if(r.bad.length)return er.textContent="Nothing imported. Please fix: "+r.bad.slice(0,5).join(", ")+(r.bad.length>5?" …":"");
 if(!r.list.length)return er.textContent="No filled rows found in this file";
 if(!confirm("Save "+r.list.length+" MCB records?"))return;
 er.textContent="Saving…";
 try{
  await session();
  for(var i=0;i<r.list.length;i+=500)await api("/rest/v1/mcb?on_conflict=code",r.list.slice(i,i+500),st.at,"POST","resolution=merge-duplicates,return=minimal");
  await loadMcb(true);er.textContent="✔ "+r.list.length+" records saved";
 }catch(e){er.textContent=missing(e)?SETUP_MSG:e.message}
}
function elecTools(){
 return'<button class="p" style="margin:0 0 16px" onclick="go(\'qr\')">Scan QR code</button>';
}
function elecAdmin(){
 return canEditMcb()?'<div class="card"><b>MCB records</b><div class="m" style="margin:4px 0">Download the sheet, fill it in Excel, save as CSV and import it.</div><button onclick="exportMcb()">Download MCB sheet</button><input type="file" id="csv" accept=".csv,text/csv" hidden onchange="importMcb(this.files[0]);this.value=\'\'"><button onclick="$(\'csv\').click()">Import filled sheet</button><div class="er" id="imp"></div></div>':"";
}

/* ---------- Tasks ---------- */
var taskList=null,taskAt=0,taskBusy=false,taskExtra={},extraMissing=false,taskFilter="all",taskQ="",newPhoto="",donePhoto="";
function openCount(){return(taskList||[]).filter(function(t){return t.status=="open"&&(st.role!="Worker"||t.mine)}).length}
function extra(t){return taskExtra[String(t.id)]||{}}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function overdue(t){var d=extra(t).due;return t.status=="open"&&!!d&&d<today()}
function day(x){return x?new Date(x+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"}):""}
function when(x){return x?new Date(x).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):""}
function cachedTasks(){
 var c=st.em&&jget("aktasks:"+st.em,null);
 if(c&&!taskList){taskList=c.list;taskExtra=c.extra||{}}
}
async function loadTasks(){
 if(taskBusy||!st.rt&&!st.at)return;
 taskBusy=true;taskAt=Date.now();var who=st.em;
 try{
  var list=await authed("/rest/v1/rpc/list_tasks",{}),ex=null;
  try{ex=await authed("/rest/v1/rpc/list_task_extra",{});extraMissing=false}catch(e){if(missing(e))extraMissing=true}
  if(who!=st.em)return;
  taskList=list;
  if(ex){taskExtra={};ex.forEach(function(x){taskExtra[x.task_id]=x})}
  jset("aktasks:"+who,{list:list,extra:taskExtra});
  var d=$("tdot"),n=openCount();if(d){d.textContent=n;d.hidden=!n}
  if(st.v=="tasks"&&$("tl"))$("tl").innerHTML=taskCards();
  if(st.v=="task"&&$("tloading"))draw();
 }catch(e){if($("tl")&&!taskList)$("tl").innerHTML='<div class="card er">'+esc(e.message)+'</div>'}
 finally{taskBusy=false}
}
setInterval(function(){if(!document.hidden&&$("tdot"))loadTasks()},30000);
function badges(t){
 var x=extra(t);
 return'<span class="status'+(t.status=="open"?" warn":"")+'">'+(t.status=="open"?"Pending":"Done")+'</span>'
  +(x.priority=="urgent"?' <span class="status warn solid">Urgent</span>':"")
  +(overdue(t)?' <span class="status warn">Overdue</span>':"");
}
function taskCards(){
 if(!taskList)return'<div class="card m">Loading…</div>';
 function card(t){var x=extra(t);return'<button class="item" onclick="go(\'task\',{tid:\''+esc(t.id)+'\'})"><span class="badge">'+ic("tasks")+'</span><span class="tx"><span data-raw>'+esc(t.code)+'</span><small data-raw data-max="60" data-tr="'+esc(t.note)+'">'+esc((t.note||"").slice(0,60))+'</small><small>'+esc(st.role=="Worker"?"From "+(t.by_name||"-"):(isMC()?t.dept+" · ":"")+(t.workers||"-"))+' · '+when(t.created_at)+'</small>'+(x.due?'<small>Due '+day(x.due)+'</small>':"")+'</span><span class="badges">'+badges(t)+'</span></button>'}
 var q=taskQ.toLowerCase();
 var l=taskList.filter(function(t){
  if(q&&[t.code,t.note,t.workers,t.by_name,t.dept].join(" ").toLowerCase().indexOf(q)<0)return false;
  return taskFilter=="urgent"?extra(t).priority=="urgent":taskFilter=="overdue"?overdue(t):true;
 });
 var rank=function(t){return(extra(t).priority=="urgent"?"0":"1")+(extra(t).due||"9999")};
 var o=l.filter(function(t){return t.status=="open"}).sort(function(a,b){return rank(a).localeCompare(rank(b))}),d=l.filter(function(t){return t.status!="open"});
 return'<div class="sec-t">Pending work ('+o.length+')</div><div class="list">'+(o.map(card).join("")||'<div class="card m">No pending work</div>')+'</div>'+(d.length?'<div class="sec-t">Completed</div><div class="list">'+d.map(card).join("")+'</div>':'');
}
function setFilter(f){taskFilter=f;draw()}
function exportTasks(){
 download("Akshardham_Tech_Tasks.csv",[["Code","Message","Department","From","Assigned to","Sent","Priority","Due","Status","Done by","Done at","Remark"]].concat((taskList||[]).map(function(t){var x=extra(t);return[t.code,t.note,t.dept,t.by_name,t.workers,when(t.created_at),x.priority||"normal",x.due,t.status,t.done_name,when(t.done_at),t.done_note]})));
}
function vTasks(){
 var chip=function(k,l){return'<button class="'+(taskFilter==k?"on":"")+'" onclick="setFilter(\''+k+'\')">'+l+'</button>'};
 return bar("Maintenance Tasks","bk()")+(st.role!="Worker"?'<button class="p" style="margin:0 0 14px" onclick="go(\'newtask\',{tcode:\'\'})">+ New task</button>':'')
  +'<div class="search">'+ic("search")+'<input id="tq" placeholder="Search tasks" value="'+esc(taskQ)+'" oninput="taskQ=this.value;$(\'tl\').innerHTML=taskCards()"></div>'
  +'<div class="crumbs">'+chip("all","All")+chip("urgent","Urgent")+chip("overdue","Overdue")+'</div><div id="tl">'+taskCards()+'</div>'
  +(isLead()?'<button onclick="exportTasks()">Download task report</button>':"");
}
/* code: MCB (SM-L-1-3-7, MM-S1-3-7) or shaft (without the last number) */
function parseCode(c){
 var m=c.match(/^SM-([LR])-([1-3])-([1-8])(?:-([1-9]|1\d|20))?$/);
 if(m)return{sec:"Sabha Mandap",p:m[1],f:+m[2],sh:+m[3],mcb:m[4]};
 m=c.match(/^(MM|YN|SQ|ED|SA)-(S[12])-([1-8])(?:-([1-9]|10))?$/);
 if(m)return{sec:S.filter(function(s){return PF[s]==m[1]})[0],p:m[2],f:"",sh:+m[3],mcb:m[4]};
 return null;
}
function vTask(){
 var t=(taskList||[]).filter(function(x){return x.id==st.tid})[0];
 if(!t)return bar("Task","go('tasks')")+(taskList?'<div class="card m">Task not found</div>':'<div class="card m" id="tloading">Loading…</div>');
 var c=t.dept=="Electrical"?parseCode(t.code):null,x=extra(t);
 return bar("Task","go('tasks')")+'<div class="card res">'+badges(t)+'<h2 style="margin:12px 0 6px" data-raw>'+esc(t.code)+'</h2><p style="margin:0 0 10px;white-space:pre-wrap" data-raw data-orig data-tr="'+esc(t.note)+'">'+esc(t.note)+'</p>'
 +kv("From",t.by_name)+kv("Sent",when(t.created_at))+(x.due?kv("Due",day(x.due)):"")+kv("Assigned to",t.workers)
 +(t.status=="done"?kv("Done by",t.done_name)+kv("Done at",when(t.done_at))+(t.done_note?'<div class="kv"><span class="m">Remark</span><span data-raw data-orig data-tr="'+esc(t.done_note)+'">'+esc(t.done_note)+'</span></div>':""):"")
 +'<div id="tx"></div>'+(c?floorMap(c.sec,c.p,c.f,c.sh,t.code):"")+(c&&c.mcb?'<button onclick="openCode(\''+esc(t.code)+'\')">Open MCB record</button>':"")+'</div>'
 +(t.status=="open"&&t.mine&&st.role=="Worker"?'<div class="card"><label>Remark (optional)<input id="dn" maxlength="500" placeholder="What did you fix?"></label>'+(extraMissing?"":photoPicker("donePhoto","Add photo of the repair"))+'<div class="er" id="er"></div><button class="p" id="db" onclick="doneTask()">✔ Maintenance Done</button></div>':'');
}
async function loadTaskPhotos(){
 var id=st.tid,t=(taskList||[]).filter(function(x){return x.id==id})[0];
 if(!t||!extra(t).has_photo&&!extra(t).has_done_photo)return;
 try{
  var p=(await authed("/rest/v1/rpc/get_task_photos",{p_id:String(id)}))[0];
  if(!p||!$("tx")||st.tid!=id)return;
  var img=function(l,src){return/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(src||"")?'<div class="m" style="margin-top:10px">'+l+'</div><img class="shot" alt="'+l+'" src="'+src+'">':""};
  $("tx").innerHTML=img("Fault photo",p.photo)+img("Repair photo",p.done_photo);
 }catch(e){if($("tx"))$("tx").innerHTML='<div class="m">Connect to the internet to see photos.</div>'}
}
function photoPicker(name,label){
 return'<input type="file" accept="image/*" id="'+name+'F" hidden onchange="pickPhoto(\''+name+'\',this.files[0])"><button onclick="$(\''+name+'F\').click()">'+label+'</button><img class="shot" id="'+name+'P" alt="" hidden>';
}
function shrink(f){
 return new Promise(function(ok,no){
  var url=URL.createObjectURL(f),im=new Image();
  im.onload=function(){
   var max=1000,q=.65,out;
   do{
    var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");
    c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);
    out=c.toDataURL("image/jpeg",q);max*=.8;
   }while(out.length>390000&&max>200);
   URL.revokeObjectURL(url);ok(out);
  };
  im.onerror=function(){URL.revokeObjectURL(url);no(new Error("Could not read this photo"))};
  im.src=url;
 });
}
async function pickPhoto(name,f){
 if(!f)return;
 try{var d=await shrink(f);if(name=="newPhoto")newPhoto=d;else donePhoto=d;var i=$(name+"P");i.src=d;i.hidden=false}
 catch(e){$("er").textContent=e.message}
}
function taskDept(){return isMC()?st.tdept||"Electrical":st.dept}
function codeHint(){return taskDept()=="Electrical"?"SM-L-1-3-7 or SM-L-1-3":"Code or place"}
function pickDept(d){st.tdept=d;$("tc").placeholder=codeHint();$("er").textContent="";$("wl").innerHTML='<div class="m">Loading…</div>';loadWorkers()}
function vNewTask(){
 newPhoto="";
 return bar("New task","go('tasks')")+'<div class="card">'+(isMC()?'<label>Department<select id="td" onchange="pickDept(this.value)">'+D.map(function(d){return'<option value="'+d+'"'+(d==taskDept()?' selected':'')+'>'+d+'</option>'}).join("")+'</select></label>':'')
 +'<label>MCB or shaft code<input id="tc" autocomplete="off" autocapitalize="characters" placeholder="'+codeHint()+'" maxlength="60" value="'+esc(st.tcode)+'"></label><label>Message<input id="tn" maxlength="500" placeholder="What needs to be done?"></label>'
 +(extraMissing?'<div class="m">'+SETUP_MSG+'</div>':'<label>Priority<select id="tp"><option value="normal">Normal</option><option value="urgent">Urgent</option></select></label><label>Due date (optional)<input id="tdue" type="date" min="'+today()+'"></label>'+photoPicker("newPhoto","Add photo of the fault"))
 +'</div><div class="sec-t">Select workers</div><div class="card" id="wl"><div class="m">Loading…</div></div><div class="er" id="er"></div><button class="p" id="tb" onclick="sendTask()">Send task</button>';
}
async function loadWorkers(){
 try{
  var d=taskDept(),w=await authed("/rest/v1/rpc/list_dept_workers",{p_dept:d}),box=$("wl");if(!box||d!=taskDept())return;
  box.innerHTML=w.length?'<label class="chk"><input type="checkbox" id="all" onchange="[].forEach.call(document.querySelectorAll(\'.wk\'),function(x){x.checked=$(\'all\').checked})"><b>Select all</b></label>'+w.map(function(x){return'<label class="chk"><input type="checkbox" class="wk" value="'+esc(x.email)+'" onchange="$(\'all\').checked=!document.querySelector(\'.wk:not(:checked)\')"><span data-raw>'+esc(x.name)+'</span></label>'}).join(""):'<div class="m">No registered workers in this department yet.</div>';
 }catch(e){if($("wl"))$("wl").innerHTML='<div class="er">'+esc(e.message)+'</div>'}
}
function notifyTask(id,event){fetch(SHEET_WEBHOOK,{method:"POST",mode:"no-cors",body:JSON.stringify({secret:SHEET_SECRET,action:"task_notify",token:st.at,task_id:id,event:event})}).catch(function(){})}
async function sendTask(){
 var code=$("tc").value.trim().toUpperCase(),note=$("tn").value.trim(),er=$("er"),b=$("tb");
 var w=[].map.call(document.querySelectorAll(".wk:checked"),function(x){return x.value});
 var pr=$("tp")?$("tp").value:"normal",due=$("tdue")&&$("tdue").value||null,photo=newPhoto||null;
 if(!code)return er.textContent="Enter the code";
 if(taskDept()=="Electrical"&&!parseCode(code))return er.textContent="Code not found. Example: SM-L-1-3-7";
 if(!note)return er.textContent="Write the message";
 if(!w.length)return er.textContent="Select at least one worker";
 b.disabled=true;er.textContent="Sending…";
 try{
  var id=await authed("/rest/v1/rpc/create_task",{p_code:code,p_note:note,p_workers:w,p_dept:taskDept()});
  if(!extraMissing&&(pr=="urgent"||due||photo)){
   try{await authed("/rest/v1/rpc/set_task_extra",{p_id:String(id),p_priority:pr,p_due:due,p_photo:photo})}
   catch(e){alert("Task sent, but priority, date and photo were not saved.")}
  }
  notifyTask(id,"new");taskList=null;go("tasks");
 }catch(e){er.textContent=e.message;b.disabled=false}
}
async function doneTask(){
 var id=st.tid,b=$("db"),er=$("er"),note=$("dn").value.trim();
 if(!confirm("Mark this maintenance as done?"))return;
 b.disabled=true;er.textContent="Saving…";
 try{
  if(donePhoto)await authed("/rest/v1/rpc/set_task_done_photo",{p_id:String(id),p_photo:donePhoto});
  await authed("/rest/v1/rpc/complete_task",{p_id:id,p_note:note});
  donePhoto="";notifyTask(id,"done");taskList=null;go("tasks");
 }catch(e){er.textContent=e.message;b.disabled=false}
}

/* ---------- QR codes ---------- */
var scanStream=null,scanRun=0;
function codeFrom(text){
 var m=String(text).match(/#c=([A-Za-z0-9-]+)/),c=(m?m[1]:String(text).trim()).toUpperCase();
 return parseCode(c)?c:null;
}
function openCode(c){
 var x=parseCode(c);if(!x)return;
 if(!seesElec())return alert("Only Electrical staff can open panel codes.");
 go("sec",{dept:"Electrical",sec:x.sec,p:x.p,f:x.f,sh:x.sh});
 if(x.mcb)showR(c);
}
/* A printed label opened with the phone camera arrives as ...#c=CODE */
function codeFromLink(){
 var c=/^#c=/.test(location.hash)&&codeFrom(location.hash);if(!c)return;
 history.replaceState(history.state,"",location.pathname+location.search);
 try{sessionStorage.setItem("ak_code",c)}catch(e){}
}
function openPending(){
 var c,u;try{c=sessionStorage.getItem("ak_code");u=sessionStorage.getItem("ak_unlocked")}catch(e){}
 if(!c||u!=="1"||!st.role||/^(welcome|login|otp|setup|unlock|hello|waiting)$/.test(st.v))return;
 sessionStorage.removeItem("ak_code");openCode(c);
}
codeFromLink();
window.addEventListener("hashchange",function(){codeFromLink();openPending()});
function vQr(){
 return bar("Scan QR code","history.back()")+'<div class="card" style="text-align:center"><video id="cam" playsinline muted></video><div class="m" style="margin:8px 0">Point the camera at the label on the panel.</div><div class="er" id="er"></div>'
 +'<input type="file" accept="image/*" id="qf" hidden onchange="scanFile(this.files[0])"><button onclick="$(\'qf\').click()">Scan from a photo</button></div>';
}
function decode(src,w,h){
 var k=Math.min(1,800/Math.max(w,h)),c=document.createElement("canvas");c.width=w*k|0;c.height=h*k|0;
 var x=c.getContext("2d",{willReadFrequently:true});x.drawImage(src,0,0,c.width,c.height);
 var r=jsQR(x.getImageData(0,0,c.width,c.height).data,c.width,c.height);
 return r&&r.data;
}
function found(text){
 var c=codeFrom(text);
 if(!c){if($("er"))$("er").textContent="This QR code is not an Akshardham Tech label.";return false}
 stopScan();if(navigator.vibrate)navigator.vibrate(60);openCode(c);return true;
}
function stopScan(){scanRun++;if(scanStream){scanStream.getTracks().forEach(function(t){t.stop()});scanStream=null}}
async function startScan(){
 stopScan();var run=scanRun;
 try{
  if($("er"))$("er").textContent="Loading scanner…";
  await loadJsQr();
  if($("er"))$("er").textContent="";
  var s=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
  if(run!=scanRun||!$("cam"))return s.getTracks().forEach(function(t){t.stop()});
  scanStream=s;var v=$("cam");v.srcObject=s;await v.play();
  (function tick(){
   if(run!=scanRun)return;
   var t=v.videoWidth&&decode(v,v.videoWidth,v.videoHeight);
   if(t&&found(t))return;
   setTimeout(tick,250);
  })();
 }catch(e){if($("er"))$("er").textContent=e.message||"Camera not available. Allow camera access, or scan from a photo."}
}
async function scanFile(f){
 if(!f)return;
 try{await loadJsQr()}catch(e){if($("er"))$("er").textContent=e.message;return}
 var url=URL.createObjectURL(f),im=new Image();
 im.onload=function(){var t=decode(im,im.width,im.height);URL.revokeObjectURL(url);if(t)found(t);else $("er").textContent="No QR code found in this photo."};
 im.src=url;
}
function labelCodes(){
 var sm=st.sec=="Sabha Mandap",a=[];
 if(st.sh){var base=sm?"SM-"+st.p+"-"+st.f+"-"+st.sh:PF[st.sec]+"-"+st.p+"-"+st.sh;a.push(base);for(var m=1;m<=(sm?20:10);m++)a.push(base+"-"+m);return a}
 (sm?["L","R"]:["S1","S2"]).forEach(function(p){for(var f=sm?1:0;f<=(sm?3:0);f++)for(var h=1;h<=8;h++)a.push(sm?"SM-"+p+"-"+f+"-"+h:PF[st.sec]+"-"+p+"-"+h)});
 return a;
}
function qrSvg(c){
 var q=qrcode(0,"M");q.addData(location.origin+location.pathname+"#c="+c);q.make();
 return q.createSvgTag({cellSize:4,margin:8,scalable:true});
}
function vLabels(){
 return bar("QR labels","history.back()")+'<div class="m np" style="margin-bottom:10px">'+(st.sh?"Labels for this shaft and its MCBs":"Labels for every shaft in this section")+'</div><button class="p np" style="margin:0 0 14px" onclick="print()">Print</button><div class="labels">'
 +labelCodes().map(function(c){return'<div class="label">'+qrSvg(c)+'<b data-raw>'+c+'</b></div>'}).join("")+'</div>';
}

/* ---------- Shared ---------- */
function clearData(email){
 try{localStorage.removeItem("akmcb");localStorage.removeItem("aktasks:"+email)}catch(e){}
 clearMsgCache();mcbMap=null;mcbAt=0;taskList=null;taskAt=0;taskExtra={};taskQ="";taskFilter="all";
}
(function(){var c=document.createElement("style");c.textContent=".langs{display:flex;gap:6px}.langs button.on{border-color:var(--ac);color:var(--ac);font-weight:700}.orig{display:block;margin-top:2px}";document.head.appendChild(c)})();
function netBar(){
 var n=document.getElementById("net");if(!n)return;
 n.hidden=navigator.onLine!==false;
}
window.addEventListener("online",function(){netBar();mcbAt=0;taskAt=0;if($("tdot")){loadMcb();loadTasks()}});
window.addEventListener("offline",netBar);
function afterDraw(){
 var v=st.v;netBar();
 if(v!="qr")stopScan();else startScan();
 if(v=="sec"||v=="elec"||v=="mcb")loadMcb();
 if(v=="mcb")loadHistory();
 if(v=="task")loadTaskPhotos();
 if(v=="newtask")donePhoto="";
 setTimeout(openPending,0);
}
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
