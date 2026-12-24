
'use strict';
if(window.L&&window.FLOOD&&window.ATLAS){
  const {land,vn,lakes,rivers,zones}=window.ATLAS;
  const map=L.map('map',{
    zoomControl:false,attributionControl:false,zoomSnap:.05,zoomDelta:.75,
    scrollWheelZoom:false,zoomAnimation:false,markerZoomAnimation:false,
    maxBounds:[[1,91],[33,123]],maxBoundsViscosity:1,minZoom:4.25,maxZoom:12
  });
  let overview=true;
  function home(){
    overview=true;
    const height=$('map').clientHeight;
    const mobile=$('map').clientWidth<430;
    const zoom=Math.min(Math.log2(height/(mobile?14.1:12.4)),Math.log2($('map').clientWidth/7.7));
    map.setMinZoom(Math.min(zoom,5.25));
    map.setView([mobile?16.45:16.35,106.75],zoom,{animate:false});
  }
  home();
  function pane(name,order){
    const p=map.createPane(name);
    p.style.zIndex=order;
    p.style.pointerEvents='none';
  }
  pane('country',175);pane('zones',330);pane('waterways',350);pane('labels',360);
  const polygon=(coords,pane,cls)=>L.polygon(coords,{pane,interactive:false,className:cls,smoothFactor:.35});
  polygon(land.map(r=>[r]),'country','base-land').addTo(map);
  polygon(vn.map(r=>[r]),'country','base-vn').addTo(map);
  const hydro=L.layerGroup().addTo(map);
  polygon(lakes.map(r=>[r]),'waterways','lake').addTo(hydro);
  for(const major of [true,false]){
    L.polyline(rivers.filter(([rank])=>(rank<6)===major).map(([,r])=>r),
      {pane:'waterways',interactive:false,className:'river-line'+(major?' major':''),smoothFactor:.3}).addTo(hydro);
  }
  const zoneGroup=L.layerGroup().addTo(map);
  const regions=new Map();
  basins.forEach(b=>{
    const shape=polygon(zones[b.id].map(r=>[r]),'zones','zone');
    shape.addTo(zoneGroup);
    regions.set(b.id,shape);
  });
  // Zoom-dependent labels use the same projection as the model points.
  const names=[
    [24.2,108.4,'Trung Quốc','country'],[18.85,102.1,'Lào','country'],[14.9,99.6,'Thái Lan','country'],
    [12.2,103.8,'Campuchia','country'],[14.85,112.45,'Biển Đông','ocean'],
    [17.3,106.35,'Việt Nam','country'],[21.03,105.85,'Hà Nội'],[16.06,108.22,'Đà Nẵng'],
    [10.78,106.7,'TP. Hồ Chí Minh'],[10.04,105.78,'Cần Thơ'],[12.24,109.19,'Nha Trang'],
    [18.78,110.08,'Hải Nam'],[16.46,107.59,'Huế'],[18.67,105.68,'Vinh'],[20.86,106.68,'Hải Phòng'],
    [17.97,102.6,'Viêng Chăn'],[11.56,104.92,'Phnôm Pênh'],[13.75,100.5,'Bangkok'],
    [16.5,112.1,'QĐ. Hoàng Sa'],[10.1,114.2,'QĐ. Trường Sa'],
    [8.95,105.15,'Cà Mau'],[21.88,102.25,'Điện Biên Phủ'],[22.33,103.84,'Sa Pa'],
    [22.82,108.33,'Nam Ninh'],[20.95,107.08,'Hạ Long'],[11.94,108.44,'Đà Lạt'],
    [21.33,103.91,'Sơn La'],[19.81,105.77,'Thanh Hóa'],[21.34,105.4,'Việt Trì'],
    [14.0,108.0,'Pleiku'],[10.35,107.08,'Vũng Tàu'],[13.78,109.22,'Quy Nhơn'],
    [17.47,106.62,'Đồng Hới'],[15.12,108.81,'Quảng Ngãi'],[10.38,105.44,'Long Xuyên'],
    [20.42,106.17,'Nam Định'],[18.35,105.91,'Hà Tĩnh'],[10.02,105.08,'Rạch Giá']
  ];
  const labels=L.layerGroup().addTo(map);
  const markers=new Map();
  const markerSize=()=>map.getZoom()<5.5?4.2:5.5;
  function adjustMarkers(){
    for(const m of markers.values())if(m!==active)m.setRadius(markerSize());
  }
  const coords=g=>[g.lat,g.lon];
  let active,halo;
  for(const {b,g} of all){
    const m=L.circleMarker(coords(g),{radius:markerSize(),weight:1.8,color:'#fff',fillOpacity:1,
      fillColor:g.flood_hub?'#009b88':'#326b95',className:'station-marker',bubblingMouseEvents:false})
      .addTo(map);
    m.on('click',()=>choose(b,g,'map'));
    m.bindTooltip(`${g.place} · ${labelRiver(g)}`,{direction:'top',offset:[0,-6]});
    markers.set(g.id,m);
  }
  function drawLabels(){
    labels.clearLayers();
    if(!$('names').checked||$('streets').checked)return;
    const zoom=map.getZoom();
    const size=map.getSize();
    const occupied=[];
    function reserve(x,y,w,h){
      occupied.push([x-w/2,y-h/2,x+w/2,y+h/2]);
    }
    function label(lat,lon,name,kind='city'){
      const pt=map.latLngToContainerPoint([lat,lon]);
      const width=name.length*(kind==='country'?10:kind==='ocean'?11:6.6)+9;
      const x=pt.x+(kind==='city'?width/2+2:0),y=pt.y;
      if(x<width/2||x>size.x-width/2||y<12||y>size.y-18)return;
      if(occupied.some(([x1,y1,x2,y2])=>x+width/2>x1&&x-width/2<x2&&y+9>y1&&y-9<y2))return;
      reserve(x,y,width,18);
      const anchor=map.containerPointToLatLng([x,y]);
      L.marker(anchor,{interactive:false,keyboard:false,pane:'labels',icon:L.divIcon({className:'label-text '+kind,
        iconSize:[0,0],html:`<span>${name}</span>`})}).addTo(labels);
    }
    for(const {g} of all){
      const pos=map.latLngToContainerPoint(coords(g));
      reserve(pos.x,pos.y,14,14);
      if(g===gauge)reserve(pos.x+55,pos.y,100,34);
    }
    for(const [lat,lon,txt,type] of names){
      if(zoom<6.4&&!type&&txt.length>10)continue;
      if(zoom>7.4&&type==='country')continue;
      label(lat,lon,txt,type);
    }
    if(zoom>6.8)for(const {g} of all){
      if(g!==gauge)label(g.lat,g.lon+.008,g.place,'city');
    }
  }
  function select(focus){
    if(active){
      active.closeTooltip().unbindTooltip().setRadius(markerSize()).setStyle({weight:1.8,fillColor:active.normalColor});
      active.bindTooltip(active.normalText,{direction:'top',offset:[0,-6]});
      halo.remove();
    }
    for(const [id,r] of regions){
      r.setStyle({className:'zone',color:id===basin.id?'var(--selected)':'var(--other)',
        weight:id===basin.id?1.65:.95,opacity:id===basin.id?.96:.74,fillOpacity:id===basin.id?.22:.075});
    }
    if(focus==='basin'){
      const bounds=L.latLngBounds(basin.gauges.map(coords)).pad(.15);
      overview=false;
      const small=map.getSize().x<430;
      map.fitBounds(bounds,{paddingTopLeft:[34,62],paddingBottomRight:[small?47:80,small?49:117],maxZoom:9,animate:false});
    }else if(focus==='point'){
      overview=false;map.setView(coords(gauge),Math.max(7.55,map.getZoom()),{animate:false});
    }else if(focus==='map'){
      const p=map.latLngToContainerPoint(coords(gauge));
      if(p.x<40||p.x>map.getSize().x-95||p.y<58||p.y>map.getSize().y-80){
        overview=false;map.panTo(coords(gauge),{animate:false});
      }
    }
    const p=map.latLngToContainerPoint(coords(gauge));
    const size=map.getSize();
    if(!overview&&(p.x<165&&p.y>size.y-146||p.x>size.x-75&&p.y>size.y-176)){
      map.panTo(coords(gauge),{animate:false});
    }
    active=markers.get(gauge.id);
    active.normalColor=gauge.flood_hub?'#009b88':'#326b95';
    active.normalText=`${gauge.place} · ${labelRiver(gauge)}`;
    halo=L.circleMarker(coords(gauge),{radius:15,interactive:false,weight:1.2,color:'#f27c43',fillOpacity:.24}).addTo(map);
    active.unbindTooltip().setRadius(8).setStyle({fillColor:'#ef733c',weight:2.5}).bringToFront();
    const space=map.getSize().x-map.latLngToContainerPoint(coords(gauge)).x;
    const right=space>gauge.place.length*7+45;
    active.bindTooltip(gauge.place,{permanent:true,direction:right?'right':'left',offset:[right?9:-9,0]}).openTooltip();
    adjustMarkers();
    $('mapDetails').textContent='Xem dữ liệu · '+gauge.place;
    drawLabels();
  }
  function toggleGroup(id,layer){
    $(id).onchange=()=>{
      if($(id).checked)layer.addTo(map);
      else map.removeLayer(layer);
      $('zoneKey').hidden=!$('catchments').checked;
      drawLabels();
    };
  }
  toggleGroup('streams',hydro);
  toggleGroup('catchments',zoneGroup);
  toggleGroup('names',labels);
  let tiles;
  const credit=$('mapCredit').innerHTML;
  function streets(){
    if(tiles){tiles.remove();tiles=null}
    $('mapCredit').innerHTML=credit;
    $('tileError').hidden=true;
    if($('streets').checked){
      const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:12,noWrap:true});
      let failures=0;
      layer.on('tileerror',()=>{
        if(layer!==tiles||++failures<3)return;
        $('streets').checked=false;streets();
        $('tileError').hidden=false;
        setTimeout(()=>$('tileError').hidden=true,4800);
      });
      tiles=layer;layer.addTo(map);
      $('mapCredit').innerHTML='<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> · HydroSHEDS · Leaflet';
    }
    drawLabels();
  }
  $('streets').onchange=streets;
  $('legendToggle').onclick=()=>{
    const open=$('legend').classList.toggle('visible');
    $('legendToggle').setAttribute('aria-expanded',open);
  };
  $('layers').onclick=()=>{
    $('layerPanel').hidden=!$('layerPanel').hidden;
    $('layers').setAttribute('aria-expanded',!$('layerPanel').hidden);
  };
  document.addEventListener('click',e=>{
    if(!e.target.closest('#legendToggle,#legend')&&$('legend').classList.contains('visible'))$('legendToggle').click();
    if(!e.target.closest('#layerPanel,#layers')&&!$('layerPanel').hidden)$('layers').click();
  });
  $('plus').onclick=()=>{overview=false;map.zoomIn(.75)};
  $('minus').onclick=()=>{overview=false;map.zoomOut(.75)};
  $('home').onclick=home;
  $('locate').onclick=()=>{
    overview=false;
    map.setView(coords(gauge),9,{animate:false});
    $('mapCard').scrollIntoView({block:'nearest'});
  };
  $('expand').onclick=()=>{
    const expanded=$('mapCard').classList.toggle('expanded');
    $('expand').innerHTML=icon(expanded?'x':'expand');
    $('expand').title=expanded?'Thu gọn bản đồ':'Mở rộng bản đồ';
    $('expand').setAttribute('aria-label',$('expand').title);
    $('mapDetails').hidden=!expanded;
    map.invalidateSize({pan:true,animate:false});
    if(overview)home();
  };
  $('mapDetails').onclick=()=>{$('expand').click();$('report').scrollIntoView({block:'nearest'})};
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(!$('layerPanel').hidden)$('layers').click();
    else if($('mapCard').classList.contains('expanded'))$('expand').click();
  });
  map.on('dragstart dblclick',()=>{overview=false});
  map.on('moveend',drawLabels);
  map.on('zoomend',adjustMarkers);
  window.addEventListener('station',e=>select(e.detail.focus));
  new ResizeObserver(()=>{
    map.invalidateSize({pan:true,animate:false});
    if(overview)home();
    drawLabels();
  }).observe($('map'));
  select('home');
  $('mapMessage').remove();
}

