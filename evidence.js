/* Media placeholders and timestamped recording inspection. */
window.Evidence = (() => {
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function slot(kind,title,note,extra='') {
  return `<div class="evidence-slot ${extra}" role="group" aria-label="${escape(title)}"><span class="evidence-kind">${escape(kind)}</span><div class="evidence-slot-center"><span class="evidence-cross ${kind==='VIDEO'?'evidence-play':''}" aria-hidden="true">${kind==='VIDEO'?playbackIcon(false):'+'}</span><strong>${escape(title)}</strong><p>${escape(note)}</p></div></div>`;
 }
 function playbackIcon(playing) {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">${playing?'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>':'<path d="m8 4 12 8-12 8z"/>'}</svg>`;
 }
 function atTime(episode,time,selectedIndex) {
  const index=Number.isInteger(selectedIndex)&&episode.events[selectedIndex]?.time_s<=time?selectedIndex:episode.events.findLastIndex(event=>event.time_s<=time);
  const past=episode.events.slice(0,index+1);
  return {index,event:index<0?null:episode.events[index],input:past.findLast(event=>event.input),output:past.findLast(event=>event.output),code:past.findLast(event=>event.code),images:past.findLast(event=>event.images?.length)};
 }
 function timeline(episode) {
  const channels={input:[],output:[]};
  episode.events.forEach((event,index)=>{
   for(const kind of ['input','output'])if(event[kind])channels[kind].push({index,time_s:event.time_s});
  });
  return channels;
 }
 return {slot,atTime,timeline,playbackIcon};
})();
