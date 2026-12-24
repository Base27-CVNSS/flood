
'use strict';
const MrcData=(()=>{
  const api='https://api.mrcmekong.org/api/v1/time-series/telemetry/recent/';
  const interval=15*60*1000;
  const number=v=>Number.isFinite(v)?v:null;
  // The station feed uses local wall time, measurements[].d on the chart uses UTC.
  function time(value){
    if(typeof value!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(value))return null;
    return number(Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(value)?value:value+'+07:00'));
  }
  function parse(rows){
    if(!Array.isArray(rows))throw Error('Sai cấu trúc MRC');
    const output=new Map();
    for(const row of rows){
      if(!row||row.showOnWebsite===false||!/^\d{6}$/.test(row.stationId))continue;
      const at=time(row.lastMeasurement);
      const empty=row.lastStatus==='NODATA'||at===null;
      const water=empty||row.wlSensor===false?null:number(row.waterLevel);
      const rain=[1,6,12,24].map(hours=>{
        const mm=number(row['rainFall'+hours+'H']);
        return empty||row.rainfallSensor===false||mm<0?null:mm;
      });
      const notice=typeof row.notice==='string'?row.notice.trim():'';
      output.set(row.stationId,{at:empty?null:at,water,rain,notice});
    }
    if(!output.size)throw Error('Chưa có danh mục trạm');
    return output;
  }
  return {api,interval,parse,time};
})();
if(typeof module!=='undefined')module.exports=MrcData;

if(typeof window!=='undefined'&&window.MRC_STATIONS)(()=>{
  const countries={VN:'Việt Nam',KH:'Campuchia',LA:'Lào',TH:'Thái Lan',CN:'Trung Quốc','*':'Tất cả'};
  const stations=window.MRC_STATIONS.map(([id,name,country,river,lat,lon])=>({id,name,country,river,lat,lon}));
  const index=new Map(stations.map(s=>[s.id,s]));
  const model={subhybas_4121119300:'440201',subhybas_4121134430:'451305',subhybas_4121139930:'014901',subhybas_4121149890:'019803'};
  const country=$('mrcCountry'),search=$('mrcSearch'),list=$('mrcList');
  const status=$('mrcStatus'),refresh=$('mrcRefresh'),warning=$('mrcWarning');
  const values=$('mrcReadings'),holder=$('mrcFrame');
  const precise=v=>Number.isFinite(v)?v.toLocaleString('vi-VN',{maximumFractionDigits:3}):'—';
  const displayTime=t=>`${vnTime(new Date(t))} · ${new Date(t).toLocaleDateString('vi-VN',{timeZone:tz})}`;
  function node(tag,text){
    const el=document.createElement(tag);
    el.textContent=text;
    return el;
  }
  function modelLink(){
    const s=index.get(model[gauge.id]),a=$('mrcJump');
    a.hidden=!s;
    if(s){
      a.innerHTML=icon('radio')+'Xem trạm MRC cùng địa danh '+icon('down');
      a.onclick=()=>locate(s);
    }
  }
  modelLink();
  window.addEventListener('station',modelLink);
  for(const [v,label] of Object.entries(countries))country.add(new Option(label,v));

  let active=index.get('019803'),visible=false,requested=0,fetched=0,rows=null,busy=false,failed=false;
  let map,markers,matchList=[],frameId=null;
  function initMap(){
    if(map||!window.L||!window.ATLAS)return;
    const {land,vn,rivers}=window.ATLAS;
    map=L.map('mrcMap',{attributionControl:false,scrollWheelZoom:false,zoomSnap:.25,minZoom:3,maxZoom:12,zoomAnimation:false});
    for(const [shapes,cls] of [[land,'base-land'],[vn,'base-vn']]){
      L.polygon(shapes.map(r=>[r]),{className:cls,interactive:false,weight:1,fillOpacity:1}).addTo(map);
    }
    L.polyline(rivers.map(([,r])=>r),{className:'river-line',interactive:false,weight:1}).addTo(map);
    markers=L.layerGroup().addTo(map);
    new ResizeObserver(()=>{map.invalidateSize({animate:false});drawMap(true)}).observe($('mrcMap'));
  }
  function drawMap(fit){
    if(!map)return;
    markers.clearLayers();
    const locations=matchList.map(s=>[s.lat,s.lon]);
    if(fit&&locations.length)map.fitBounds(locations,{padding:[22,22],maxZoom:8,animate:false});
    for(const s of [...matchList].sort((a,b)=>Number(a===active)-Number(b===active))){
      const selected=s===active;
      const marker=L.circleMarker([s.lat,s.lon],{radius:selected?7:4.5,color:'#fff',weight:1.65,fillColor:selected?'#d65713':'#067e82',fillOpacity:1})
        .addTo(markers).bindTooltip(node('span',s.name+' · '+s.id));
      marker.on('click',()=>select(s));
    }
  }
  function filter(fit=true){
    const q=normalize(search.value);
    matchList=stations.filter(s=>(country.value==='*'||s.country===country.value)&&
      normalize([s.name,s.id,s.river,countries[s.country]].join(' ')).includes(q));
    $('mrcCount').textContent=`${matchList.length} trạm`;
    list.replaceChildren();
    if(!matchList.length)list.append(node('p','Không tìm thấy. Hãy đổi từ khóa hoặc quốc gia.'));
    for(const s of matchList){
      const btn=document.createElement('button');
      btn.dataset.code=s.id;
      btn.setAttribute('aria-pressed',String(s===active));
      const label=node('span','');
      label.append(node('strong',s.name),node('small',s.id+' · '+s.river));
      const r=rows?.get(s.id);
      const value=node('span',r?.notice?'Lưu ý':r?.water!=null?`${precise(r.water)} m`:rows?'—':s.country);
      if(r?.at)value.title='Giờ đo '+displayTime(r.at);
      if(r?.notice||r?.at&&Date.now()-r.at>3600000||failed)value.className='mrc-flag';
      btn.append(label,value);
      list.append(btn);
    }
    drawMap(fit);
  }
  function select(s){
    active=s;
    for(const btn of list.children)if(btn.dataset.code)btn.setAttribute('aria-pressed',String(btn.dataset.code===s.id));
    const current=list.querySelector('[aria-pressed=true]');
    if(current&&(current.offsetTop<list.scrollTop||current.offsetTop+current.offsetHeight>list.scrollTop+list.clientHeight)){
      list.scrollTop=current.offsetTop;
    }
    if(map&&!map.getBounds().contains([s.lat,s.lon]))map.panTo([s.lat,s.lon],{animate:false});
    drawMap(false);
    render();
    if(visible)frame();
  }
  function locate(s){
    country.value=s.country;
    search.value='';
    filter();
    select(s);
  }
  country.onchange=()=>{
    search.value='';
    filter();
    if(!matchList.includes(active)&&matchList.length)select(matchList[0]);
  };
  search.oninput=()=>filter();
  search.onkeydown=e=>{if(e.key==='Enter'&&matchList.length)select(matchList[0])};
  list.onclick=e=>{
    const btn=e.target.closest('button');
    if(btn)select(index.get(btn.dataset.code));
  };
  function render(){
    const s=active,r=rows?.get(s.id);
    $('mrcName').textContent=s.name;
    $('mrcMeta').textContent=`${s.id} · ${s.river} · ${countries[s.country]} · ${s.lat.toFixed(4)}°B, ${s.lon.toFixed(4)}°Đ`;
    $('mrcOpen').href='https://monitoring.mrcmekong.org/station/'+s.id;
    values.hidden=!r;
    const notes=[];
    if(r){
      const stats=$('mrcStats');
      stats.replaceChildren();
      const labels=['Mực nước','Mưa 1 giờ','Mưa 6 giờ','Mưa 12 giờ','Mưa 24 giờ'];
      [r.water,...r.rain].forEach((v,i)=>{
        const cell=node('div','');
        const reading=node('strong',precise(v));
        if(v!==null)reading.append(node('small',i?' mm':' m'));
        cell.append(node('span',labels[i]),reading);
        stats.append(cell);
      });
      $('mrcStamp').textContent=r.at===null?'Chưa có thời điểm đo.':`Giờ đo theo danh sách MRC · ${displayTime(r.at)} (UTC+7)`;
      if(r.notice)notes.push('MRC lưu ý về dữ liệu trạm. '+r.notice);
      if(r.water===null&&r.rain.every(v=>v===null))notes.push('MRC chưa cung cấp số đo cho trạm này.');
      else if(r.at>Date.now()+300000)notes.push('Giờ đo ở tương lai. Cần kiểm tra lại đồng hồ và nguồn.');
      else if(Date.now()-r.at>3600000)notes.push('Số đo đã hơn 1 giờ. Hãy kiểm tra thời điểm trên biểu đồ gốc.');
    }else if(rows)notes.push('Trạm chưa có trong phản hồi mới của MRC.');
    if(failed&&rows)notes.unshift('Không cập nhật được bảng. Đang giữ lần tải trước.');
    if(!navigator.onLine)notes.unshift('Đang ngoại tuyến. Các số liệu hiển thị có thể đã cũ.');
    warning.hidden=notes.length===0;
    warning.textContent=notes.join(' ');
  }
  function frame(force=false){
    if(!force&&frameId===active.id)return;
    const iframe=document.createElement('iframe');
    iframe.title='MRC · '+active.name;
    iframe.referrerPolicy='strict-origin-when-cross-origin';
    iframe.src=$('mrcOpen').href;
    holder.replaceChildren(iframe);
    frameId=active.id;
  }
  async function load(){
    if(busy||!visible||document.hidden)return;
    if(!navigator.onLine){render();status.textContent='Chờ kết nối';return}
    busy=refresh.disabled=true;
    requested=Date.now();
    status.textContent='Đang yêu cầu dữ liệu…';
    frame(true);
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),9500);
    try{
      const resp=await fetch(MrcData.api+'stations',{signal:controller.signal,credentials:'omit',cache:'no-store'});
      if(!resp.ok)throw Error('MRC '+resp.status);
      const next=MrcData.parse(await resp.json());
      if(![...next.keys()].some(id=>index.has(id)))throw Error('Không nhận diện được mã trạm');
      rows=next;
      fetched=Date.now();
      failed=false;
    }catch{failed=true}
    finally{
      clearTimeout(timer);
      busy=refresh.disabled=false;
      status.textContent=rows?(failed?'Bảng cũ · ':'Tải bảng lúc ')+displayTime(fetched):'Xem trong khung MRC · Yêu cầu lúc '+vnTime(new Date(requested));
      filter(false);
      render();
    }
  }
  function tick(){
    if(!visible||document.hidden)return;
    if(!requested||Date.now()-requested>=MrcData.interval)load();
    else render();
  }
  refresh.onclick=()=>{visible=true;load()};
  window.addEventListener('offline',()=>{status.textContent='Chờ kết nối';render()});
  window.addEventListener('online',()=>{requested=0;tick()});
  document.addEventListener('visibilitychange',tick);
  setInterval(tick,15000);
  filter();
  render();
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(visible){
      if(!map){initMap();drawMap(true)}
      if(requested)frame();
      tick();
    }
  },{threshold:0}).observe($('mrc'));
  updateNav();
})();

