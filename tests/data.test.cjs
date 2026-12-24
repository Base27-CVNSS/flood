const assert = require('node:assert/strict');
global.window = {};
require('../data/stations.js');
require('../data/atlas.js');
const {basins, alarms} = window.FLOOD;
const {zones} = window.ATLAS;
const unique = new Set();
let series = 0, count = 0, stations = 0, hub = 0, issues = 0;
assert.equal(basins.length,9);
for (const b of basins) {
  assert(zones[b.id]?.length);
  assert.equal(b.season.years.length,12);
  assert.equal(b.season.years.reduce((n,v)=>n+v,0),45);
  if(b.main)assert(b.gauges.some(p=>p.id===b.main));
  if(b.history){
    assert(b.history.issues.some(i=>i.issued===b.history.default_issue));
    issues+=b.history.issues.length;
  }
  for (const p of b.gauges) {
    assert(!unique.has(p.id));
    unique.add(p.id);
    if(p.flood_hub)hub++;
    assert(p.lat>8&&p.lat<24&&p.lon>101&&p.lon<111);
    if (p.alarm) {
      stations++;
      const [,l1,l2,l3]=alarms[p.alarm];
      assert(l1<l2&&l2<l3);
    }
    for (const i of b.history?.issues||[]) {
      assert.equal(i.flow[p.id].length,b.history.lead_days.length);
      assert(i.flow[p.id].every(v=>Number.isFinite(v)&&v>=0));
      series++;
      count+=i.flow[p.id].length;
    }
  }
}
assert.equal(unique.size,45);
assert.equal(stations,43);
assert.equal(hub,8);
console.log({points:unique.size,stations,hub,issues,series,count});
