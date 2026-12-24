
'use strict';
const $ = id => document.getElementById(id);
const paths = {
  radio:'M12 10a2 2 0 1 1 0 4 2 2 0 1 1 0-4M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14',
  folder:'M3 5h7l2 3h9v12H3zM3 11h18',
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16m6-14v16',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 14h2m4 0h3M7 17h2',
  list:'M8 6h13M8 12h13M8 18h13M3 6h.8M3 12h.8M3 18h.8',
  moon:'M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z',
  sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5m11-11L19 5',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7.5v.2',
  waves:'M2 6q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
  river:'M3 4h11q4 0 4 3t-4 3H9q-3 0-3 3t3 3h9q3 0 3 4M3 8h9M2 19q2 2 6 2h8',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM12 8v4m0 3v.3',
  out:'M7 17 18 6M7 6h11v11',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  down:'m6 9 6 6 6-6',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  focus:'M9 3H5q-2 0-2 2v4m12-6h4q2 0 2 2v4M3 15v4q0 2 2 2h4m12-6v4q0 2-2 2h-4M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  locate:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 2v4m0 12v4M2 12h4m12 0h4M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',x:'M5 5l14 14M5 19 19 5',
  activity:'M2 12h5l3-9 4 18 3-9h5',
  history:'M3 12a9 9 0 1 1 3 7M3 5v7h6m3-5v5l4 2',
  table:'M3 4h18v16H3zM3 9h18M3 14h18M10 9v11',
  download:'M12 3v12M7 10l5 5 5-5M4 15v5h16v-5',
  refresh:'M20 10a8 8 0 0 0-14-4L3 9m0 0V3m0 6h6m-5 5a8 8 0 0 0 14 4l3-3m0 0v6m0-6h-6',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  peak:'m3 17 6-6 4 4 8-9m-7 0h7v7',
  low:'m3 7 6 6 4-4 8 9m-7 0h7v-7'
};
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML=icon(el.dataset.icon));
const tz='Asia/Ho_Chi_Minh';
const vnTime = date => date.toLocaleTimeString('vi-VN',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const dateLabel = iso => iso.split('-').reverse().join('/');
const shortDate = iso => dateLabel(iso).slice(0,5);
const plusDays = (iso,n) => new Date(Date.parse(iso)+86400000*n).toISOString().slice(0,10);
const fmt = v => Number.isFinite(v)?v.toLocaleString('vi-VN',{maximumFractionDigits:2}):'—';
const normalize = str => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim();
const dark = () => document.documentElement.dataset.theme==='dark';
function clock(){
  const now=new Date();
  $('clock').innerHTML=icon('clock')+vnTime(now)+' · '+now.toLocaleDateString('vi-VN',{timeZone:tz,day:'2-digit',month:'2-digit',year:'numeric'});
}
clock();
setInterval(clock,20000);
$('theme').innerHTML=icon(dark()?'sun':'moon');
$('theme').onclick=()=>{
  const theme=dark()?'light':'dark';
  document.documentElement.dataset.theme=theme;
  try{localStorage.setItem('flood-theme',theme)}catch{}
  $('theme').innerHTML=icon(dark()?'sun':'moon');
  window.dispatchEvent(new Event('palette'));
};
document.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>{
  const popup=$(el.dataset.open);
  if(popup.id==='directory'){
    $('filterPoints').value='';
    renderDirectory();
  }
  popup.showModal();
  popup.scrollTop=0;
  if(popup.id==='directory')$('filterPoints').focus();
});
document.querySelectorAll('[data-close]').forEach(el=>el.onclick=()=>el.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
});
function updateNav(){
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
  const mrc=$('mrc').getBoundingClientRect().top < innerHeight*.46||atEnd;
  const season=!mrc&&$('season').getBoundingClientRect().top < innerHeight*.46;
  $('mrcLink').classList.toggle('current',mrc);
  $('seasonLink').classList.toggle('current',season);
  $('overviewLink').classList.toggle('current',!season&&!mrc);
}
window.addEventListener('scroll',updateNav,{passive:true});
if(!window.FLOOD){
  $('source').textContent='Không mở được dữ liệu điểm. Hãy tải lại trang hoặc xem bản tin NCHMF.';
  throw Error('Thiếu data/stations.js');
}
const {groups,basins,alarms}=window.FLOOD;
const all=basins.flatMap(b=>b.gauges.map(g=>({b,g})));
const match=(g,b,q)=>normalize(`${g.place} sông ${g.river} ${b.vi} ${g.alarm||''}`).includes(q);
const shortName=b=>b.vi.replace('Sông ','').split(' (')[0];
const labelRiver=g=>`Sông ${g.river}`;
const defaultPoint=b=>b.id==='red'?b.gauges.find(g=>g.place==='Hà Nội'):b.gauges.find(g=>g.id===b.main)||b.gauges[0];
let basin,gauge,mode='live',series=null,showTable=false,seq=0,aborter=null;
const latest=new Map();
for(const b of basins){
  const grp=document.createElement('optgroup');
  grp.label=b.vi;
  for(const g of b.gauges)grp.append(new Option(g.place+' · '+labelRiver(g),g.id));
  $('point').append(grp);
}
function renderRivers(){
  const q=normalize($('search').value);
  const el=$('rivers');
  el.classList.toggle('results',!!q);
  if(q){
    el.innerHTML=all.filter(({g,b})=>match(g,b,q)).map(({g,b})=>
      `<button data-id="${g.id}">${icon('pin')}<span>${g.place}<span class="match">${labelRiver(g)} · ${shortName(b)}</span></span></button>`).join('')||'<p>Không tìm thấy điểm phù hợp.</p>';
    return;
  }
  el.innerHTML=groups.map(group=>`<div><h3>${group.vi}</h3>`+basins.filter(b=>b.group===group.id)
    .map(b=>`<button data-basin="${b.id}" aria-pressed="${basin===b}" class="${basin===b?'active':''}" title="${b.vi} · ${b.gauges.length} điểm">${icon('river')}<span>${shortName(b)}</span><small>${b.gauges.length}</small></button>`).join('')+'</div>').join('');
  if(matchMedia('(max-width:1040px)').matches){
    const active=el.querySelector('.active');
    if(active)el.scrollLeft=active.offsetLeft-el.offsetLeft-el.clientWidth/2+active.clientWidth/2;
  }
}
$('search').oninput=renderRivers;
$('search').onkeydown=e=>{
  if(e.key==='Escape'){$('search').value='';renderRivers()}
  if(e.key==='Enter')$('rivers').querySelector('button')?.click();
};
$('rivers').onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  if(btn.dataset.id)return pickId(btn.dataset.id);
  const b=basins.find(b=>b.id===btn.dataset.basin);
  choose(b,defaultPoint(b),'basin');
};
function pickId(id){
  const p=all.find(p=>p.g.id===id);
  if(p)choose(p.b,p.g,'point');
}
$('point').onchange=e=>pickId(e.target.value);
function renderDirectory(){
  const q=normalize($('filterPoints').value);
  $('allPoints').innerHTML=all.filter(({g,b})=>match(g,b,q)).map(({g,b})=>`<tr><td><button data-id="${g.id}">${g.place}</button></td><td>${g.river}</td><td>${shortName(b)}</td><td>${g.flood_hub?'Có':'—'}</td></tr>`).join('')||'<tr><td colspan="4">Không tìm thấy điểm phù hợp.</td></tr>';
}
$('filterPoints').oninput=renderDirectory;
$('allPoints').onclick=e=>{
  const id=e.target.closest('button')?.dataset.id;
  if(id){$('directory').close();pickId(id);$('overview').scrollIntoView()}
};
function heatColor(v){
  const shades=dark()?['#1c3343','#204652','#206068','#197579','#168981','#36afa2','#75decb']:['#f1f5f8','#dff3f0','#bde9e1','#8ad6c9','#49bdb0','#148c87','#05665f'];
  return shades[v===0?0:v<=2?1:v<=5?2:v<=9?3:v<=14?4:v<=19?5:6];
}
function seasonTable(){
  $('heat').innerHTML=`<thead><tr><th>Hệ thống sông</th>${Array.from({length:12},(_,i)=>`<th scope="col">T${i+1}</th>`).join('')}</tr></thead><tbody>`+
    basins.map(b=>`<tr class="${b===basin?'active':''}"><th scope="row"><button data-basin="${b.id}">${shortName(b)}</button></th>${b.season.years.map((v,i)=>`<td style="background:${heatColor(v)};color:${dark()?(v>14?'#072625':'#f4fffe'):(v>14?'#fff':'#16394d')}" title="${b.vi}, tháng ${i+1} · ${v}/45 năm">${v}</td>`).join('')}</tr>`).join('')+'</tbody>';
  $('scale').innerHTML='0 '+[0,2,5,9,14,19,23].map(v=>`<span style="background:${heatColor(v)}"></span>`).join('')+' 23 năm';
}
window.addEventListener('palette',seasonTable);
$('heat').onclick=e=>{
  const id=e.target.closest('button')?.dataset.basin;
  if(id){const b=basins.find(b=>b.id===id);choose(b,defaultPoint(b),'basin');$('overview').scrollIntoView()}
};
function details(){
  const a=alarms[gauge.alarm];
  $('alarm').innerHTML=a?a.slice(1).map((v,i)=>`<div style="--level:${['#e2aa29','#f0803c','#dd485a'][i]}"><span>Báo động ${['I','II','III'][i]}</span><strong>${fmt(v)}</strong></div>`).join(''):'<p>Chưa có ngưỡng mực nước cho điểm này.</p>';
  $('alarmNote').textContent=a?`Trạm ${gauge.alarm} · QĐ 05/2020/QĐ-TTg. Không so trực tiếp với lưu lượng.`:'Không suy ra cấp báo động từ lưu lượng mô hình.';
  const s=basin.season;
  const peak=Math.max(...s.years);
  const peakMonth=s.years.indexOf(peak)+1;
  $('basinSummary').innerHTML=`<h3>${basin.vi}</h3>
    <p>${groups.find(x=>x.id===basin.group).vi} · ${basin.gauges.length} điểm mô hình</p>
    <dl><div><dt>Diện tích lưu vực</dt><dd>${fmt(basin.area_km2)} km²</dd></div>
    <div><dt>Mùa lũ chính</dt><dd>Tháng ${s.from} – ${s.to}</dd></div>
    <div><dt>Tháng có nhiều đỉnh lũ nhất</dt><dd>T${peakMonth} · ${peak}/45 năm</dd></div></dl>
    <p class="note"><strong>Lưu ý khi đọc mô hình</strong>${basin.note}</p>`;
}
function choose(b,g,focus){
  const changed=basin!==b;
  basin=b;gauge=g;
  $('search').value='';
  $('station').textContent=g.place;
  $('coordinates').textContent=`${labelRiver(g)} · ${g.lat.toFixed(4)}°B, ${g.lon.toFixed(4)}°Đ`;
  $('point').value=g.id;
  if(b.history && changed){
    $('issue').replaceChildren(...b.history.issues.map(i=>new Option(dateLabel(i.issued),i.issued)));
    $('issue').value=b.history.default_issue;
    $('event').textContent=b.event||'Dữ liệu trên máy';
  }
  renderRivers();seasonTable();details();
  window.dispatchEvent(new CustomEvent('station',{detail:{focus}}));
  if(mode==='live')liveForecast();
  else historyForecast();
}


function setMode(next){
  mode=next;
  $('flowLabel').innerHTML=(next==='live'?'Lưu lượng ô lưới':'Lưu lượng lịch sử')+' <span>(m³/s)</span>';
  $('gridNote').hidden=true;
  $('live').setAttribute('aria-pressed',next==='live');
  $('sample').setAttribute('aria-pressed',next==='history');
  $('issueRow').hidden=next==='live'||!basin.history;
  $('chartArea').classList.remove('compact');
  $('importPanel').hidden=next==='live'||!!basin.history;
  $('importButton').hidden=next==='live';
  $('refresh').hidden=next!=='live';
  $('offline').hidden=true;
  $('tip').hidden=true;
  if(aborter){aborter.abort();aborter=null}
  return ++seq;
}
function historyForecast(message){
  setMode('history');
  if(message&&!basin.history){
    setMode('live');
    clearReport('GloFAS · Open-Meteo · Chưa có dữ liệu hợp lệ');
    placeholder(message,'Thử tải lại',()=>liveForecast(true));
    return;
  }
  if(message){
    $('offline').hidden=false;
    $('offline').textContent=message+' Đang xem lịch sử. Chọn “Dự báo 7 ngày” để thử lại.';
  }
  const s=basin.history;
  if(!s){
    clearReport('Tệp lịch sử không được gửi lên máy chủ.');
    placeholder('Chưa chọn tệp lịch sử của '+basin.vi+'.','Xem dự báo 7 ngày',()=>liveForecast());
    return;
  }
  const i=s.issues.find(entry=>entry.issued===$('issue').value);
  const ys=i?.flow[gauge.id];
  if(!ys||!ys.some(Number.isFinite))return clearReport('Chưa có chuỗi lịch sử ở kỳ này.');
  display({xs:s.lead_days.map(day=>plusDays(i.issued,day)),ys,issued:i.issued,
    source:`${basin.local?'Tệp trên máy':'Dự báo lại của Google'} · Kỳ ${dateLabel(i.issued)} · Dữ liệu lịch sử`});
}
function placeholder(text,action,fn){
  $('chartArea').classList.add('compact');
  $('chart').hidden=false;
  $('gridData').hidden=true;
  $('chart').innerHTML='<div class="no-data">'+text+'<button>'+action+'</button></div>';
  $('chart').querySelector('button').onclick=fn;
}
$('importButton').onclick=()=>{$('importPanel').hidden=!$('importPanel').hidden};
$('getFile').onclick=()=>$('historyFile').click();
$('historyFile').onchange=async event=>{
  const file=event.target.files[0];
  event.target.value='';
  if(!file)return;
  $('importText').textContent='Đang đọc tệp trên máy…';
  try{
    const imported=await readArchive(file,basins);
    for(const b of basins){
      if(imported.has(b.id)){
        b.history=imported.get(b.id);b.local=true;
        b.event='Lịch sử · '+b.history.default_issue.slice(0,4);
      }
    }
    $('importText').textContent='Đã đọc '+imported.size+' hệ thống. Nếu thiếu lưu vực, hãy chọn lại gói đầy đủ.';
    if(mode==='history'&&basin.history){
      const b=basin;
      basin=null;
      choose(b,gauge,'keep');
    }
  }catch{
    $('importText').textContent='Không đọc được dữ liệu. Hãy chọn đúng bộ vietnam_floodcaster_data.zip có tệp sample.json.';
  }
};
function clearReport(message){
  series=null;
  $('chart').hidden=false; $('gridData').hidden=true;
  $('stats').innerHTML='';
  $('chart').replaceChildren();
  $('gridData').replaceChildren();
  $('source').textContent=message;
  $('csv').disabled=$('tableToggle').disabled=true;
  $('tip').hidden=true;
}
const dateICT = () => new Date(Date.now()+7*3600000).toISOString().slice(0,10);
async function liveForecast(force=false){
  const request=setMode('live');
  const g=gauge;
  const cached=latest.get(g.id);
  if(!force&&cached&&Date.now()-cached.at<900000&&cached.xs[0]===dateICT())return display(cached);
  clearReport('Đang tải dự báo GloFAS…');
  $('chart').innerHTML='<span class="loading">Đang tải lưu lượng…</span>';
  const ctrl=new AbortController();
  aborter=ctrl;
  const timer=setTimeout(()=>ctrl.abort(),9000);
  try{
    // Keep the model's original UTC days. Request dates explicitly across the ICT midnight boundary.
    const day=dateICT();
    const query=new URLSearchParams({latitude:g.lat,longitude:g.lon,daily:'river_discharge',
      start_date:day,end_date:plusDays(day,6),timezone:'GMT',cell_selection:'nearest'});
    const url='https://flood-api.open-meteo.com/v1/flood?'+query;
    const response=await fetch(url,{signal:ctrl.signal});
    if(!response.ok)throw Error('HTTP '+response.status);
    const d=await response.json();
    if(request!==seq)return;
    const xs=d.daily?.time,ys=d.daily?.river_discharge;
    if(!Array.isArray(xs)||xs.length!==7||!Array.isArray(ys)||ys.length!==7||
      !ys.some(Number.isFinite)||ys.some(y=>y!==null&&(!Number.isFinite(y)||y<0))||
      xs.some((x,i)=>x!==plusDays(dateICT(),i))||d.daily_units?.river_discharge!=='m³/s'){
      return historyForecast('GloFAS chưa có chuỗi hợp lệ cho 7 ngày tới.');
    }
    const obj={xs,ys,at:Date.now(),url,gridLat:d.latitude,gridLon:d.longitude,source:`GloFAS · Open-Meteo · Truy xuất ${vnTime(new Date())} ICT, ${dateLabel(xs[0])}`};
    latest.set(g.id,obj);
    display(obj);
  }catch(err){
    if(request!==seq)return;
    historyForecast(err.name==='AbortError'?'GloFAS phản hồi chậm.':'Chưa kết nối được GloFAS.');
  }finally{
    clearTimeout(timer);
    if(aborter===ctrl)aborter=null;
  }
}
$('live').onclick=()=>liveForecast();
$('refresh').onclick=()=>liveForecast(true);
$('sample').onclick=$('issue').onchange=()=>historyForecast();
function display(data){
  series=data;
  $('chart').hidden=showTable; $('gridData').hidden=!showTable;
  const {xs,ys}=data,known=ys.filter(Number.isFinite);
  const peak=ys.indexOf(Math.max(...known)),low=ys.indexOf(Math.min(...known));
  const positions=[0,peak,low];
  $('stats').innerHTML=positions.map((at,i)=>`<div><span>${['Ngày đầu',icon('peak')+'Cao nhất',icon('low')+'Thấp nhất'][i]}</span><strong>${fmt(ys[at])}</strong><small>${dateLabel(xs[at])}</small></div>`).join('');
  $('source').textContent=data.source+(known.length<ys.length?` · Thiếu ${ys.length-known.length} ngày`:'');
  if(!data.issued){
    const link=document.createElement('a');
    link.href=data.url;link.target='_blank';link.rel='noopener';
    link.textContent=Number.isFinite(data.gridLat)&&Number.isFinite(data.gridLon)?
      `Ô ${data.gridLat.toFixed(3)}°B, ${data.gridLon.toFixed(3)}°Đ`:'Ô GloFAS';
    link.title='Xem dữ liệu gốc của Open-Meteo';
    $('gridNote').replaceChildren(link,' · Ngày UTC · Lưới ~5 km có thể lệch nhánh sông.');
    $('gridNote').hidden=false;
  }
  $('csv').disabled=$('tableToggle').disabled=false;
  $('gridData').innerHTML=`<table><thead><tr><th>Ngày</th><th>Lưu lượng (m³/s)</th></tr></thead><tbody>${xs.map((day,i)=>`<tr><td>${dateLabel(day)}</td><td>${fmt(ys[i])}</td></tr>`).join('')}</tbody></table>`;
  $('gridData').scrollTop=0;
  plot();
}
$('tableToggle').onclick=()=>{
  showTable=!showTable;
  $('tableToggle').innerHTML=icon(showTable?'activity':'table');
  $('tableToggle').title=showTable?'Xem biểu đồ':'Xem bảng số liệu';
  $('tableToggle').setAttribute('aria-label',$('tableToggle').title);
  $('chart').hidden=showTable;
  $('gridData').hidden=!showTable;
  $('tip').hidden=true;
  plot();
};
$('csv').onclick=()=>{
  if(!series)return;
  const {xs,ys,issued}=series;
  const file=['Điểm mô hình;Sông;Hệ thống;Vĩ độ;Kinh độ;Loại;Nguồn;Kỳ phát hành;Ngày;Lưu lượng (m³/s);Vĩ độ ô GloFAS;Kinh độ ô GloFAS;Múi giờ ngày mô hình;Truy xuất UTC'];
  xs.forEach((day,i)=>file.push([gauge.place,gauge.river,basin.vi,gauge.lat,gauge.lon,issued?'Lịch sử':'Dự báo',issued?(basin.local?'Tệp trên máy':'Google reforecast'):'GloFAS / Open-Meteo',issued||'',day,ys[i]??'',series.gridLat??'',series.gridLon??'',issued?'':'UTC',series.at?new Date(series.at).toISOString():''].join(';')));
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+file.join('\r\n')],{type:'text/csv;charset=utf-8'}));
  a.download=`${basin.id}-${normalize(gauge.place).replace(/[^a-z0-9]+/g,'-')}-${mode}-${xs[0]}.csv`;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};
function niceStep(range){
  const step=10**Math.floor(Math.log10(range));
  return [1,1.5,2,2.5,3,4,5,6,8,10].find(v=>v*step>=range)*step;
}
function plot(){
  if(!series||showTable)return;
  const chart=$('chart');
  const w=chart.clientWidth,h=chart.clientHeight;
  if(w<100||h<70)return;
  const {xs,ys}=series;
  const values=ys.filter(Number.isFinite);
  const min=Math.min(...values),max=Math.max(...values);
  const pad=Math.max((max-min)*.1,max*.015,.01);
  const lo=Math.max(0,min-pad),hi=max+pad;
  const step=niceStep((hi-lo)/4);
  const y0=Math.floor(lo/step)*step;
  const ticks=Math.ceil((hi-y0)/step);
  const y1=y0+step*ticks;
  const axisFormat=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:step<.01?4:step<1?3:2});
  const left=Math.max(30,axisFormat(y1).length*7+10),right=w-19,top=12,bottom=h-26;
  const dx=(right-left)/(xs.length-1);
  const X=i=>left+i*dx,Y=v=>bottom-(v-y0)/(y1-y0)*(bottom-top);
  let svg=`<svg width="${w}" height="${h}" role="img" aria-label="Lưu lượng tại ${gauge.place} từ ${dateLabel(xs[0])} đến ${dateLabel(xs.at(-1))}. Xem bảng số liệu để đọc từng ngày.">
  <defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0bb1a2" stop-opacity=".33"/><stop offset="1" stop-color="#0bb1a2" stop-opacity=".02"/></linearGradient></defs>`;
  for(let i=0;i<=ticks;i++){
    const v=y0+i*step,y=Y(v);
    svg+=`<path d="M${left} ${y}H${right}" stroke="var(--line)" stroke-dasharray="4 4"/><text x="${left-8}" y="${y+4}" text-anchor="end">${axisFormat(v)}</text>`;
  }
  const stride=Math.max(1,Math.ceil(36/dx));
  let line='',start=0;
  xs.forEach((day,i)=>{
    if(i===xs.length-1||i%stride===0&&i<=xs.length-1-stride)
      svg+=`<text x="${X(i)}" y="${h-5}" text-anchor="middle">${shortDate(day)}</text>`;
    if(!Number.isFinite(ys[i]))return;
    if(!line)start=i;
    line+=(line?'L':'M')+X(i)+' '+Y(ys[i]);
    if(!Number.isFinite(ys[i+1])){
      svg+=`<path d="${line}V${bottom}H${X(start)}Z" fill="url(#wash)"/><path d="${line}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>`;
      line='';
    }
  });
  svg+='<path id="guide" stroke="currentColor" stroke-dasharray="3 3" opacity=".6"/>';
  ys.forEach((v,i)=>{
    if(!Number.isFinite(v))return;
    if(i===ys.indexOf(max))svg+=`<circle cx="${X(i)}" cy="${Y(v)}" r="8" fill="currentColor" opacity=".16"/>`;
    svg+=`<circle cx="${X(i)}" cy="${Y(v)}" r="${i===ys.indexOf(max)?4:3.4}" stroke="${i===ys.indexOf(max)?'var(--card)':'currentColor'}" stroke-width="2" fill="${i===ys.indexOf(max)?'currentColor':'var(--card)'}"/>`;
  });
  chart.innerHTML=svg+'</svg>';
  const tip=$('tip');
  tip.hidden=true;
  const inspect=event=>{
    if(series?.xs!==xs||!$('guide'))return;
    const x=event.clientX-chart.getBoundingClientRect().left;
    const i=Math.max(0,Math.min(xs.length-1,Math.round((x-left)/dx)));
    $('guide').setAttribute('d',`M${X(i)} ${top}V${bottom}`);
    tip.textContent=shortDate(xs[i])+' · '+(ys[i]==null?'Thiếu dữ liệu':fmt(ys[i])+' m³/s');
    tip.hidden=false;
    tip.style.left=Math.min(w-tip.offsetWidth,Math.max(0,X(i)-tip.offsetWidth/2))+'px';
    const y=ys[i]==null?top:Y(ys[i]);
    tip.style.top=(y>45?y-40:y+10)+'px';
  };
  chart.onpointermove=chart.onpointerdown=inspect;
  chart.onpointerleave=()=>{tip.hidden=true;$('guide')?.removeAttribute('d')};
}
new ResizeObserver(plot).observe($('chartArea'));
choose(basins[0],defaultPoint(basins[0]),'home');
window.addEventListener('load',()=>{
  if(!$('mapMessage'))return;
  $('mapMessage').textContent='Không mở được bản đồ. Bạn vẫn có thể chọn điểm trong danh mục và xem biểu đồ.';
  $('locate').disabled=true;
  document.querySelectorAll('.map-card button,.map-card input').forEach(b=>b.disabled=true);
});

