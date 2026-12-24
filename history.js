
'use strict';
// Import only the per-basin daily time series, in memory. No file upload.
async function readArchive(file,basinList){
  if(file.size>16*1024*1024)throw Error('Tệp quá lớn. Vui lòng chọn ZIP Floodcaster dưới 16 MB.');
  const buffer=await file.arrayBuffer();
  const view=new DataView(buffer);
  const u16=pos=>view.getUint16(pos,true),u32=pos=>view.getUint32(pos,true);
  const text=new TextDecoder('utf-8',{fatal:true});
  const files=new Map();
  const limit=300000;
  let end=buffer.byteLength-22;
  while(end>=0&&end>buffer.byteLength-65558&&u32(end)!==0x06054b50)end--;
  if(end<0||u32(end)!==0x06054b50||u16(end+10)>500)throw Error('Không nhận diện được gói ZIP.');
  let pos=u32(end+16);
  for(let n=0;n<u16(end+10);n++){
    if(u32(pos)!==0x02014b50)throw Error('Không đọc được danh mục ZIP.');
    const len=u16(pos+28);
    const name=text.decode(buffer.slice(pos+46,pos+46+len));
    const b=basinList.find(b=>name===b.id+'/sample.json'||name.endsWith('/'+b.id+'/sample.json'));
    if(b){
      const offset=u32(pos+42),method=u16(pos+10),size=u32(pos+24);
      if(size>limit||u32(offset)!==0x04034b50||![0,8].includes(method)||files.has(b.id))throw Error('Dữ liệu ZIP không hợp lệ.');
      const start=offset+30+u16(offset+26)+u16(offset+28);
      let bytes=new Uint8Array(buffer,start,u32(pos+20));
      if(method===8){
        const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
        bytes=new Uint8Array(size);
        let at=0;
        for(;;){
          const {value,done}=await reader.read();
          if(done)break;
          if(at+value.length>size){await reader.cancel();throw Error('Kích thước sai.')}
          bytes.set(value,at);at+=value.length;
        }
        if(at!==size)throw Error('Tệp thiếu dữ liệu.');
      }
      if(bytes.length!==size)throw Error('Không đọc được tệp.');
      const raw=JSON.parse(text.decode(bytes));
      const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
      if(!Array.isArray(raw.lead_days)||raw.lead_days.length!==11||!raw.lead_days.every((v,i)=>v===i)||
        !Array.isArray(raw.issues)||raw.issues.length>200||!raw.issues.some(k=>k.issued===raw.default_issue))throw Error('Sai cấu trúc chuỗi dự báo.');
      const issues=raw.issues.map(item=>{
        if(!validDate(item.issued))throw Error('Ngày không hợp lệ.');
        const flow={};
        for(const g of b.gauges){
          const series=item.flow[g.id];
          if(!Array.isArray(series)||series.length!==11||!series.every(v=>v===null||Number.isFinite(v)&&v>=0&&v<1e8))throw Error('Sai chuỗi lưu lượng.');
          flow[g.id]=series;
        }
        return {issued:item.issued,flow};
      });
      files.set(b.id,{lead_days:raw.lead_days,default_issue:raw.default_issue,issues});
    }
    pos+=46+len+u16(pos+30)+u16(pos+32);
  }
  if(!files.size)throw Error('Chọn đúng tệp vietnam_floodcaster_data.zip.');
  return files;
}
if(typeof module!=='undefined')module.exports=readArchive;

