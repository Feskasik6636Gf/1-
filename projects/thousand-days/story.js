// A Thousand Days with Death. One file per section, all share the cast, the places and the props.
import {cast} from '/project/cast.js';
import {dress} from '/project/gear.js';
import {sets,props} from '/project/places.js';
import {inserts,overlays} from '/project/inserts.js';
import opening from '/project/s01_opening.js';
export default function(vo){
  const n=s=>s.toLowerCase(),h={L:i=>vo.lines[i].start,E:i=>vo.lines[i].end,W:(i,w)=>{const q=vo.lines[i].words.find(q=>n(q[0]).startsWith(w));if(!q)throw Error(`line ${i}: no word "${w}"`);return q[1];}};
  const shots=[...opening(vo,h)];
  return{title:'A Thousand Days with Death',dur:vo.dur,lines:vo.lines,cast,sets,props,inserts,overlays,shots:dress(shots,vo.dur)};
}
