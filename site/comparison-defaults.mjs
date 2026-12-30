const defaults=[
  {
    "target": "o4",
    "files": [
      "1iwh5vGzNA-eypB3E9lZInk7v_rVeWhdL.jpg",
      "1YOQ2Dyh2ewM2z3rix_DLeAmYw-6PV5Yd.png"
    ]
  },
  {
    "target": "1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j",
    "files": [
      "1_RJM0bfekgoUEuCgRB86IbWOW_z-PF2e.jpg",
      "4db186_fdf88a1b14d14aa18e5560a4b507a3c9~mv2-2048.jpg"
    ]
  },
  {
    "target": "1suawVT8NiDvCSslbqgJEKl84YRrUIBXc",
    "files": [
      "178ugsz-H53BAGteo0JCJ4XcxdT-McZuW-4a236dfa09-srgb-v27.jpg",
      "1lQFOGt-f2BBx4AIdTzK4kXW5RmRvSTtq-ac0b408f38-srgb-v27.jpg"
    ]
  }
];
export function defaultComparisons(entries,mediaFor){
 return defaults.flatMap(({target,files})=>{
  const p=entries.find(item=>item.id===target);if(!p)return [];
  const media=mediaFor(p);const [before,after]=files.map(file=>media.find(item=>item.src?.endsWith("/"+file))?.src);
  return before&&after?[{target,before,after}]:[];
 });
}
