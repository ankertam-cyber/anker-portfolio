export function frameComparison(image, frame = {}) {
 const zoom = Math.max(1, Math.min(3, Number(frame.zoom) || 1));
 const position = axis => Math.max(0, Math.min(100, Number(frame[axis] ?? 50)));
 Object.assign(image.style, {position:'absolute', inset:'0', width:'100%', height:'100%', maxWidth:'none', objectFit:'cover', objectPosition:position('x')+'% '+position('y')+'%', transformOrigin:position('x')+'% '+position('y')+'%', transform:'scale('+zoom+')', clipPath:'none'});
}
