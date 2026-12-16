(function(){
const $=s=>document.querySelector(s);
let panel;
function make(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;}
async function encodePayload(obj){
 const bytes=new TextEncoder().encode(JSON.stringify(obj));
 if(typeof CompressionStream==='function'){
  try{const stream=new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
   const packed=new Uint8Array(await new Response(stream).arrayBuffer());
   return 'gz.'+btoa(Array.from(packed,c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }catch(e){console.warn('Compresión no disponible',e)}
 }
 return 'raw.'+utf8b64(JSON.stringify(obj)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function utf8b64(s){return btoa(Array.from(new TextEncoder().encode(s),c=>String.fromCharCode(c)).join(''));}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function cleanClone(el){let clone=el.cloneNode(true);clone.querySelectorAll('.seleccion-multiple-activa,.seleccionada,.seleccionado,.activo,.selected,.ge-image-selected-teacher').forEach(n=>n.classList.remove('seleccion-multiple-activa','seleccionada','seleccionado','activo','selected','ge-image-selected-teacher'));clone.querySelectorAll('button, input, select, textarea, .no-descargar, .controles-foto, .control-picto').forEach(n=>n.remove());clone.querySelectorAll('*').forEach(n=>{[...n.attributes].forEach(a=>{if(a.name.startsWith('on')||a.name==='contenteditable')n.removeAttribute(a.name)});});return clone;}
function collect(){const lines=[...$('#resultado').children];return lines.map((el,i)=>({index:i,html:cleanClone(el).outerHTML,isBlank:!!el.querySelector('.renglon-escritura'),miniCount:el.querySelectorAll('.ge-mini-slot').length,imageCount:el.querySelectorAll('.ge-image-slot').length}));}
function openPanel(){const lines=collect();if(!lines.length){alert('Primero creá una actividad con el botón CREAR.');return;}panel.hidden=false;panel.innerHTML='';const unirLines=lines.filter(l=>l.html.includes('gn-unir-resultado'));const conjLines=lines.filter(l=>l.html.includes('gn-conj-resultado'));const hayOtros=lines.some(l=>l.isBlank||l.miniCount||l.imageCount);panel.append(make('h2','CREAR ACTIVIDAD INTERACTIVA'));if(hayOtros||(!unirLines.length&&!lines.some(l=>l.html.includes('gn-recta-resultado')||l.html.includes('gn-conj-resultado'))))panel.append(make('p','Seleccioná los renglones donde querés que tus estudiantes respondan. Escribí la oración correcta en cada uno. Esas palabras se mezclarán para que puedan ordenarlas al realizar la actividad. Los espacios ___ también aceptan una palabra cada uno pero comparten un banco común. Podés editar los apoyos visuales de cada ficha antes de generar la actividad.'));const unirForms=[];unirLines.forEach(l=>{const section=make('div',undefined,'gn-unir-respuestas');section.append(make('h3','UNIR CON FLECHAS · RESPUESTAS CORRECTAS'));section.append(make('p','Indicá qué elemento de la derecha corresponde a cada elemento de la izquierda.'));const temp=document.createElement('div');temp.innerHTML=l.html;const filas=[...temp.querySelectorAll('.gn-unir-fila-resultado')];const controles=[];filas.forEach((fila,i)=>{const izquierda=fila.children[0],derecha=fila.children[1];if(!izquierda||izquierda.classList.contains('gn-unir-vacio'))return;const row=make('div',undefined,'gn-unir-respuesta-fila');const nombre=izquierda.querySelector('img')?.alt||izquierda.textContent.trim()||('Elemento '+(i+1));row.append(make('span',nombre+' → '));const select=make('select');const inicial=make('option','Elegí la respuesta correcta');inicial.value='';select.append(inicial);filas.forEach((f,j)=>{const der=f.children[1];if(!der||der.classList.contains('gn-unir-vacio'))return;const opt=make('option',der.querySelector('img')?.alt||der.textContent.trim()||('Imagen '+(j+1)));opt.value=String(j);select.append(opt)});select.addEventListener('change',()=>{const box=panel.querySelector('#ge-links');if(box)box.hidden=true});row.append(select);section.append(row);controles.push({i,select});});panel.append(section);unirForms.push({line:l.index,controles});});
const conjForms=[];conjLines.forEach(l=>{const tmp=document.createElement('div');tmp.innerHTML=l.html;const node=tmp.querySelector('.gn-conj-resultado');if(!node)return;let cfg;try{cfg=JSON.parse(node.dataset.gnConjConfig)}catch{return}const sec=make('div',undefined,'gn-conj-respuestas');sec.append(make('h3',cfg.mode==='cantidad'?'FORMAR CANTIDADES · RESPUESTAS CORRECTAS':'FORMAR CONJUNTOS · RESPUESTAS CORRECTAS'));const controls=[];cfg.items.forEach((item,i)=>{const row=make('div',undefined,'gn-conj-respuesta-fila');const title=make('span',item.text||('IMAGEN '+(i+1)));if(item.img){const img=document.createElement('img');img.src=item.img;img.alt=item.text||'Imagen';img.style.cssText='width:46px;height:46px;object-fit:contain';row.append(img)}row.append(title);const sel=document.createElement('select');cfg.circles.forEach((c,j)=>{const opt=document.createElement('option');opt.value=String(j);opt.textContent=c.name||('CÍRCULO '+(j+1));sel.append(opt)});if(cfg.mode==='clasificar'||cfg.mode==='cantidad'){const none=document.createElement('option');none.value='-1';none.textContent='NINGUNO';sel.append(none)}sel.value=String(item.circle??0);row.append(sel);const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=item.correctOn!==false;toggle.setAttribute('role','switch');toggle.setAttribute('aria-label','Respuesta correcta automática de imagen '+(i+1));const status=make('span',toggle.checked?'ON':'OFF');const label=make('label',undefined,'gn-conj-respuesta-toggle');label.append(document.createTextNode('RESPUESTA CORRECTA '),toggle,status);toggle.addEventListener('change',()=>{status.textContent=toggle.checked?'ON':'OFF';sel.disabled=!toggle.checked;const box=panel.querySelector('#ge-links');if(box)box.hidden=true});sel.disabled=!toggle.checked;row.append(label);controls.push({index:i,select:sel,toggle});sec.append(row)});const names=[];cfg.circles.forEach((c,i)=>{if(c.showName===false||!c.studentName)return;const row=make('div',undefined,'gn-conj-respuesta-fila');row.append(make('strong','CÍRCULO '+(i+1)+' · NOMBRE'));const answer=document.createElement('input');answer.type='text';answer.value=c.name||'';answer.placeholder='Respuesta correcta';row.append(answer);const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=c.nameCorrect!==false;const checkLabel=document.createElement('label');checkLabel.className='gn-conj-respuesta-toggle';checkLabel.append(document.createTextNode('RESPUESTA CORRECTA '),toggle);row.append(checkLabel);sec.append(row);names.push({i,answer,toggle})});panel.append(sec);conjForms.push({line:l.index,controls,names})});
const rectaForms=[];lines.filter(l=>l.html.includes('gn-recta-resultado')).forEach(l=>{const section=make('div',undefined,'gn-recta-config-correcta');section.append(make('h3','RECTA NUMÉRICA · RESPUESTAS CORRECTAS'));const temp=document.createElement('div');temp.innerHTML=l.html;let cfg={inicio:0,cantidad:5};try{cfg=JSON.parse(temp.querySelector('.gn-recta-resultado')?.dataset.gnRectaConfig||'{}')}catch{}const ocultos=(cfg.ocultos||(!cfg.mostrar?Array.from({length:cfg.cantidad},(_,i)=>i):[])).length>0;if(ocultos)section.append(make('p','COMPLETAR NÚMEROS: el estudiante escribirá solamente los números ocultos. Se corregirán esas posiciones.'));const row=make('div',undefined,'gn-recta-secuencia-config');row.hidden=ocultos;const label=make('label','SALTOS');const select=make('select');for(let i=1;i<=2;i++){const op=make('option','DE '+i+' EN '+i);op.value=String(i);select.append(op)}const manual=make('option','PERSONALIZADO');manual.value='manual';select.append(manual);label.append(select);row.append(label);const input=make('input');input.type='text';input.placeholder='Ejemplo: 20, 22, 24, 26';const help=make('p','');function actualizar(){const paso=Number(select.value);input.hidden=select.value!=='manual';if(select.value!=='manual'){const numeros=[];for(let i=0;i<cfg.cantidad;i+=paso)numeros.push(Number(cfg.inicio||0)+i);input.value=numeros.join(', ');help.textContent='Secuencia de corrección: '+input.value;}else help.textContent='Escribí los números correctos, en orden y separados por comas.';const box=panel.querySelector('#ge-links');if(box)box.hidden=true}select.addEventListener('change',actualizar);input.addEventListener('input',()=>{if(select.value==='manual')help.textContent='Secuencia de corrección: '+input.value;const box=panel.querySelector('#ge-links');if(box)box.hidden=true});section.append(row,input,help);if(ocultos){input.hidden=true;help.hidden=true;}panel.append(section);rectaForms.push({line:l.index,input,ocultos});actualizar();});const forms=[];const miniForms=[];const imageForms=[];const uploadedImages=[];lines.filter(l=>l.isBlank).forEach((l,k)=>{const section=make('div',undefined,'ge-teacher-line');const check=document.createElement('input');check.type='checkbox';check.checked=true;const label=make('label',` Renglón ${k+1}`);label.prepend(check);const heading=make('div',undefined,'ge-answer-heading');const input=document.createElement('input');input.placeholder='Oración correcta, por ejemplo: EL NENE ESTÁ PINTANDO';input.className='ge-answer';const preview=make('div',undefined,'ge-preview');
// Los apoyos de ESCRITURA LIBRE son una decisión exclusiva del docente.
const freeSupports=make('div',undefined,'gn-free-supports');
const supportInputs={};
[['pictograma','PICTOGRAMA'],['color','COLOR'],['simbolos','SÍMBOLOS']].forEach(([key,title])=>{
 const label=make('label',undefined,'ge-mode-label gn-free-support-option');
 const checkbox=make('input');checkbox.type='checkbox';checkbox.checked=true;checkbox.setAttribute('role','switch');
 const caption=make('span',title);const status=make('span','ON','ge-mode-status gn-free-support-status');
 checkbox.addEventListener('change',()=>{status.textContent=checkbox.checked?'ON':'OFF';const box=panel.querySelector('#ge-links');if(box)box.hidden=true;});
 label.append(caption,checkbox,status);freeSupports.append(label);supportInputs[key]=checkbox;
});
const modeLabel=make('label',undefined,'ge-mode-label');const modeText=make('span','RESPUESTA CORRECTA');const modeStatus=make('span','ON','ge-mode-status');const modeToggle=document.createElement('input');modeToggle.type='checkbox';modeToggle.checked=true;modeToggle.setAttribute('role','switch');modeToggle.setAttribute('aria-label','Respuesta correcta automática ON u OFF');modeLabel.append(modeText,modeToggle,modeStatus);modeToggle.addEventListener('change',()=>{modeStatus.textContent=modeToggle.checked?'ON':'OFF';if(!modeToggle.checked){input.value='';preview.replaceChildren();}input.hidden=!modeToggle.checked;preview.hidden=!modeToggle.checked;freeSupports.hidden=modeToggle.checked;const box=panel.querySelector('#ge-links');if(box)box.hidden=true;});input.addEventListener('input',()=>{drawTokens(input.value,preview);const box=panel.querySelector('#ge-links');if(box)box.hidden=true;});check.addEventListener('change',()=>{input.disabled=!check.checked;preview.hidden=!check.checked;});heading.append(label,modeLabel);freeSupports.hidden=true;
// Agrupar fichas por selección explícita, sin alterar la representación de cada palabra.
const groupBar=make('div',undefined,'ge-group-bar');
groupBar.hidden=!modeToggle.checked;
modeToggle.addEventListener('change',()=>{groupBar.hidden=!modeToggle.checked;});
const unite=make('button','UNIR FICHAS');unite.type='button';
const separate=make('button','SEPARAR');separate.type='button';
let groups=[];
const tokens=()=>[...preview.querySelectorAll('.ge-edit-token')];
const refreshGroups=()=>{
  // Desarmar solamente los contenedores visuales, sin recrear las fichas ni sus ediciones.
  preview.querySelectorAll('.ge-group-teacher').forEach(wrapper=>wrapper.replaceWith(...wrapper.children));
  const items=tokens();
  items.forEach(el=>el.classList.toggle('ge-group-selected',!!el.querySelector('.ge-group-check')?.checked));
  groups.slice().sort((a,b)=>a[0]-b[0]).forEach(indices=>{
    const members=indices.map(i=>items[i]).filter(Boolean);
    if(members.length<2)return;
    const wrapper=make('div',undefined,'ge-group-teacher');
    wrapper.title='Tocá este grupo para seleccionarlo y después SEPARAR';
    wrapper.addEventListener('click',event=>{
      if(event.target.closest('button,select,.menu-pictos,.flecha-picto,.eliminar-picto'))return;
      if(event.target.closest('.ge-group-select'))return;
      const allChecked=members.every(el=>el.querySelector('.ge-group-check')?.checked);
      members.forEach(el=>{const cb=el.querySelector('.ge-group-check');if(cb)cb.checked=!allChecked;});
      refreshGroups();
    });
    members[0].before(wrapper);members.forEach(el=>wrapper.append(el));
  });
};
const resetGroups=()=>{groups=[];refreshGroups();};
const attachSelectors=()=>{tokens().forEach(el=>{if(el.querySelector('.ge-group-check'))return;const lbl=make('label',undefined,'ge-group-select');const cb=document.createElement('input');cb.type='checkbox';cb.className='ge-group-check';cb.addEventListener('change',refreshGroups);lbl.append(cb,document.createTextNode(' Seleccionar'));el.prepend(lbl);});refreshGroups();};
unite.onclick=()=>{const items=tokens();const ids=items.map((el,i)=>el.querySelector('.ge-group-check')?.checked?i:-1).filter(i=>i>=0);
 if(ids.length<2){alert('Seleccioná dos o más fichas para unir.');return;}
 if(ids.some((v,i)=>i&&v!==ids[i-1]+1)){alert('Para unir, seleccioná fichas consecutivas en el orden de la oración.');return;}
 groups=groups.filter(g=>!g.some(i=>ids.includes(i)));groups.push(ids);
 items.forEach(el=>{el.querySelector('.ge-group-check').checked=false});refreshGroups();
};
separate.onclick=()=>{const ids=tokens().flatMap((el,i)=>el.querySelector('.ge-group-check')?.checked?[i]:[]);
 let toSeparate=groups.filter(g=>g.some(i=>ids.includes(i)));
 // Cuando solo existe un grupo, SEPARAR funciona incluso sin selección previa.
 if(!toSeparate.length && groups.length===1)toSeparate=[groups[0]];
 if(!toSeparate.length){alert('Tocá el recuadro del grupo que querés separar y después SEPARAR.');return;}
 groups=groups.filter(g=>!toSeparate.includes(g));
 tokens().forEach(el=>{const cb=el.querySelector('.ge-group-check');if(cb)cb.checked=false;});
 refreshGroups();
};
input.addEventListener('input',()=>{resetGroups();queueMicrotask(attachSelectors)});
groupBar.append(unite,separate);section.append(heading,input,preview,groupBar,freeSupports);panel.append(section);forms.push({line:l.index,check,input,preview,modeToggle,supportInputs,getGroups:()=>groups});});
// Los espacios se configuran por separado; las fichas se reúnen en un banco único.
lines.filter(l=>l.miniCount).forEach(l=>{
 for(let i=0;i<l.miniCount;i++){
  const section=make('div',undefined,'ge-teacher-line');
  const label=make('label',`Completar palabra ${i+1} · Línea ${l.index+1}`);
  const heading=make('div',undefined,'ge-answer-heading');
  const modeLabel=make('label',undefined,'ge-mode-label');
  const modeText=make('span','RESPUESTA CORRECTA');const modeStatus=make('span','ON','ge-mode-status');
  const modeToggle=document.createElement('input');modeToggle.type='checkbox';modeToggle.checked=true;modeToggle.setAttribute('role','switch');
  modeToggle.setAttribute('aria-label','Respuesta correcta de mini renglón ON u OFF');modeLabel.append(modeText,modeToggle,modeStatus);
  const input=document.createElement('input');input.className='ge-answer';input.placeholder='Una sola palabra correcta, por ejemplo: LAVÓ';
  const preview=make('div',undefined,'ge-preview');
  modeToggle.addEventListener('change',()=>{modeStatus.textContent=modeToggle.checked?'ON':'OFF';if(!modeToggle.checked){input.value='';preview.replaceChildren();}input.hidden=!modeToggle.checked;preview.hidden=!modeToggle.checked;const box=panel.querySelector('#ge-links');if(box)box.hidden=true;});
  input.addEventListener('input',()=>{drawTokens(input.value.trim().split(/\s+/)[0]||'',preview);const box=panel.querySelector('#ge-links');if(box)box.hidden=true;});
  heading.append(label,modeLabel);section.append(heading,input,preview);panel.append(section);miniForms.push({line:l.index,slot:i,input,preview,modeToggle});
 }
});
// Fotografías: fichas individuales, con distractores y asignación por cuadro.
const imageSlots=lines.flatMap(l=>Array.from({length:l.imageCount},(_,slot)=>({line:l.index,slot})));
if(imageSlots.length){
 const section=make('div',undefined,'ge-teacher-line');
 section.append(make('h3','RESPUESTAS · FOTOGRAFÍAS'));
 section.append(make('p','Cargá las fotografías y elegí si cada cuadro tiene respuesta correcta (ON) o es una elección libre (OFF).')); 
 const upload=make('input');upload.type='file';upload.accept='image/*';upload.multiple=true;
 const gallery=make('div',undefined,'ge-image-gallery');
 const assignments=make('div',undefined,'ge-image-assignments');
 const renderAssignments=()=>{
  assignments.replaceChildren();
  imageForms.forEach((f,i)=>{
   const label=make('label','Cuadro '+(i+1)+' · Línea '+(f.line+1));
   const modeLabel=make('label',undefined,'ge-mode-label');const modeText=make('span','RESPUESTA CORRECTA');const modeStatus=make('span',f.modeToggle.checked?'ON':'OFF','ge-mode-status');modeLabel.append(modeText,f.modeToggle,modeStatus);
   f.modeToggle.onchange=()=>{modeStatus.textContent=f.modeToggle.checked?'ON':'OFF';select.hidden=!f.modeToggle.checked;preview.hidden=!f.modeToggle.checked||!select.value;const box=panel.querySelector('#ge-links');if(box)box.hidden=true;};
   const select=f.select;const current=select.value;
   select.replaceChildren();const empty=make('option','Elegí la imagen correcta');empty.value='';select.append(empty);
   uploadedImages.forEach((im,j)=>{const opt=make('option','Foto '+(j+1)+' · '+im.name);opt.value=im.id;select.append(opt)});
   select.value=uploadedImages.some(im=>im.id===current)?current:'';
   const preview=make('img');preview.className='ge-image-answer-preview';
   const update=()=>{const im=uploadedImages.find(x=>x.id===select.value);preview.src=im?im.src:'';preview.hidden=!im||!f.modeToggle.checked;const box=panel.querySelector('#ge-links');if(box)box.hidden=true;};
   select.onchange=update;update();const row=make('div',undefined,'ge-image-assignment');const heading=make('div',undefined,'ge-answer-heading');heading.append(label,modeLabel);row.append(heading,select,preview);select.hidden=!f.modeToggle.checked;assignments.append(row);
  });
 };
 imageSlots.forEach(slot=>{const modeToggle=make('input');modeToggle.type='checkbox';modeToggle.checked=true;modeToggle.setAttribute('role','switch');modeToggle.setAttribute('aria-label','Respuesta correcta de fotografía ON u OFF');imageForms.push({...slot,select:make('select'),modeToggle});});
 upload.onchange=async()=>{
  for(const file of upload.files){if(!file.type.startsWith('image/'))continue;
   const src=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)});
   const id='photo-'+uploadedImages.length;uploadedImages.push({id,name:file.name,src});
   const thumb=make('img');thumb.src=src;thumb.title=file.name;thumb.alt=file.name;gallery.append(thumb);
  }
  upload.value='';renderAssignments();
 };
 section.append(upload,gallery,assignments);panel.append(section);renderAssignments();
}
let distractInput=null,distractPreview=null;
if(miniForms.length){
 const section=make('div',undefined,'ge-teacher-line');section.append(make('label','Palabras distractoras (opcionales) · Banco común'));
 distractInput=document.createElement('input');distractInput.className='ge-answer';distractInput.placeholder='Ejemplo: COMIÓ MIRÓ';
 distractPreview=make('div',undefined,'ge-preview');distractInput.addEventListener('input',()=>{drawTokens(distractInput.value,distractPreview);const box=panel.querySelector('#ge-links');if(box)box.hidden=true;});
 section.append(distractInput,distractPreview);panel.append(section);
}
if(!forms.length&&!miniForms.length&&!imageForms.length&&!unirForms.length&&!rectaForms.length&&!conjForms.length&&!lines.some(l=>l.html.includes("gn-angle-result"))){panel.append(make('p','No encontré renglones [[RENGLON]] ni espacios ___ en el resultado.'));}
const buttons=make('div',undefined,'ge-teacher-actions');const generate=make('button','✨ Generar enlace de la actividad interactiva ✨');generate.className='ge-generate';generate.onclick=async()=>{if(rectaForms.some(f=>!f.ocultos&&!/^\s*-?\d+(\s*,\s*-?\d+)*\s*$/.test(f.input.value))){alert('Completá la secuencia correcta de la RECTA NUMÉRICA, separando los números con comas.');return;}rectaForms.forEach(f=>{const l=lines.find(x=>x.index===f.line);if(!l)return;const temp=document.createElement('div');temp.innerHTML=l.html;const caja=temp.querySelector('.gn-recta-resultado');if(caja){caja.dataset.gnRectaRespuestas=JSON.stringify(f.ocultos?[]:f.input.value.split(',').map(n=>Number(n.trim())));l.html=temp.firstElementChild?.outerHTML||l.html;}});if(unirForms.some(f=>f.controles.some(c=>c.select.value===''))){alert('Elegí las respuestas correctas de UNIR CON FLECHAS antes de generar el enlace.');return;}unirForms.forEach(f=>{const l=lines.find(x=>x.index===f.line);if(!l)return;const temp=document.createElement('div');temp.innerHTML=l.html;const caja=temp.querySelector('.gn-unir-resultado');if(caja){const resp=[];f.controles.forEach(c=>resp[c.i]=Number(c.select.value));caja.dataset.gnRespuestas=JSON.stringify(resp);l.html=temp.firstElementChild?.outerHTML||l.html;}});conjForms.forEach(f=>{const l=lines.find(x=>x.index===f.line);if(!l)return;const tmp=document.createElement('div');tmp.innerHTML=l.html;const node=tmp.querySelector('.gn-conj-resultado');if(!node)return;try{const cfg=JSON.parse(node.dataset.gnConjConfig);f.controls.forEach(c=>{if(cfg.items[c.index])cfg.items[c.index].circle=Number(c.select.value);cfg.items[c.index].correctOn=c.toggle.checked});f.names.forEach(n=>{cfg.circles[n.i].name=n.answer.value;cfg.circles[n.i].nameCorrect=n.toggle.checked});node.dataset.gnConjConfig=JSON.stringify(cfg);l.html=tmp.firstElementChild?.outerHTML||l.html}catch{}});const chosen=forms.filter(f=>f.check.checked);if((!chosen.length&&!miniForms.length&&!imageForms.length&&!lines.some(l=>l.html.includes("gn-unir-resultado"))&&!lines.some(l=>l.html.includes("gn-recta-resultado"))&&!lines.some(l=>l.html.includes("gn-conj-resultado"))&&!lines.some(l=>l.html.includes("gn-angle-result")))||chosen.some(f=>f.modeToggle.checked&&!f.input.value.trim())||miniForms.some(f=>f.modeToggle.checked&&(!f.input.value.trim()||f.input.value.trim().split(/\s+/).length!==1))||imageForms.some(f=>f.modeToggle.checked&&!f.select.value)||imageForms.length>0&&!uploadedImages.length){alert('Completá cada mini renglón con una sola palabra y las respuestas de los renglones seleccionados.');return;}const freeAnswers=chosen.filter(f=>!f.modeToggle.checked).map(f=>({line:f.line,supports:Object.fromEntries(Object.entries(f.supportInputs).map(([k,v])=>[k,v.checked]))}));const answers=chosen.filter(f=>f.modeToggle.checked).map(f=>({line:f.line,words:exportGroupedWords(f.preview,f.getGroups())}));const freeMinis=miniForms.filter(f=>!f.modeToggle.checked).map(f=>({line:f.line,slot:f.slot}));const minis=miniForms.filter(f=>f.modeToggle.checked).map(f=>({line:f.line,slot:f.slot,word:[...f.preview.querySelectorAll('.ge-edit-token')].map(e=>({text:e.dataset.word,html:exportTokenFace(e)}))[0]}));
const distractors=distractPreview?[...distractPreview.querySelectorAll('.ge-edit-token')].map(e=>({text:e.dataset.word,html:exportTokenFace(e)})):[];
const images=uploadedImages.map(({id,src,name})=>({id,src,name}));
const imageAnswers=imageForms.map(f=>({line:f.line,slot:f.slot,imageId:f.modeToggle.checked?f.select.value:null,free:!f.modeToggle.checked}));
const payload={version:1,lines,answers,freeAnswers,minis,freeMinis,distractors,images,imageAnswers};window.gnUltimaInteractiva=payload;const encoded=await encodePayload(payload);const base=new URL('estudiantes.html',location.href).href.split('#')[0];const url=base+'#'+encoded;const output=$('#ge-link');output.value=url;$('#ge-links').hidden=false;$('#ge-link-size').textContent='Tamaño del enlace: '+Math.round(url.length/1024)+' KB.'+(url.length>6000?' ⚠ Este enlace puede ser bloqueado por su longitud. Para compartirlo, usá GUARDAR ENLACE y obtené el enlace corto de MIS ENLACES. PROBAR COMO ESTUDIANTE usa una vista previa local sin URL larga.':'');$('#ge-link-size').hidden=false;};const close=make('button','×');close.className='ge-close';close.setAttribute('aria-label','Cerrar actividad interactiva');close.title='Cerrar';close.type='button';close.onclick=()=>panel.hidden=true;buttons.append(generate,close);panel.append(buttons);
const links=make('div',undefined,'ge-links');links.id='ge-links';links.hidden=true;const out=document.createElement('input');out.id='ge-link';out.type='hidden';links.append(out);const size=make('p');size.id='ge-link-size';size.hidden=true;links.append(size);const copy=make('button','COPIAR ENLACE');copy.className='ge-copy';copy.onclick=async()=>{try{await navigator.clipboard.writeText(out.value);copy.textContent='✓ ENLACE COPIADO';setTimeout(()=>copy.textContent='COPIAR ENLACE',2000)}catch(e){const fallback=document.createElement('textarea');fallback.value=out.value;document.body.append(fallback);fallback.select();document.execCommand('copy');fallback.remove();copy.textContent='✓ ENLACE COPIADO';setTimeout(()=>copy.textContent='COPIAR ENLACE',2000)}};const view=make('button','PROBAR COMO ESTUDIANTE');view.className='ge-view';view.onclick=()=>{
 // La vista previa no debe transportar los SVG y pictogramas dentro de la URL.
 // Se almacena una copia temporal en este navegador; los enlaces para compartir
 // siguen siendo los generados o los enlaces cortos de MIS ENLACES.
 try{
  const payload=window.gnUltimaInteractiva;
  if(!payload)throw Error('Generá primero la actividad.');
  const id='gn-preview-'+Date.now()+'-'+Math.random().toString(36).slice(2);
  localStorage.setItem(id,JSON.stringify(payload));
  const base=new URL('estudiantes.html',location.href).href.split('#')[0].split('?')[0];
  const opened=window.open(base+'#preview.'+encodeURIComponent(id),'_blank');
  if(!opened)alert('El navegador bloqueó la pestaña nueva. Permití ventanas emergentes para este sitio.');
 }catch(e){
  console.warn('Vista previa local no disponible',e);
  try{window.open(out.value,'_blank')}catch(_){alert('No se pudo abrir la vista previa: '+e.message)}
 }
};const save=make('button','GUARDAR ENLACE');save.className='ge-copy';save.onclick=()=>window.gnGuardarEnlaceInteractivo?.(out);links.append(copy,save,view);panel.append(links);links.hidden=true;panel.scrollIntoView({behavior:'smooth',block:'start'});
}
function exportGroupedWords(preview,groups){
 const items=[...preview.querySelectorAll('.ge-edit-token')];const used=new Set();const output=[];
 items.forEach((item,i)=>{if(used.has(i))return;const group=groups.find(g=>g[0]===i);if(!group){output.push({text:item.dataset.word,html:exportTokenFace(item)});return;}
 group.forEach(n=>used.add(n));const members=group.map(n=>items[n]);output.push({text:members.map(e=>e.dataset.word).join(' '),html:'<div class="ge-group-face">'+members.map(e=>'<div class="ge-group-member"><div class="ge-token-face">'+exportTokenFace(e)+'</div></div>').join('')+'</div>',group:true});
 });return output;
}
function exportTokenFace(item){
 const face=item.querySelector('.ge-token-face').cloneNode(true);
 face.querySelectorAll('.menu-pictos, .flecha-picto, .eliminar-picto, button').forEach(n=>n.remove());
 face.querySelectorAll('.picto-seleccionable').forEach(n=>{
   const img=n.querySelector('img');if(!img||img.style.display==='none'){n.remove();return;}
   const clean=img.cloneNode(true);n.replaceWith(clean);
 });
 if(face.querySelector('.ge-token-picto')?.style.display==='none')face.querySelector('.ge-token-picto').replaceChildren();
 return face.innerHTML;
}
function drawTokens(value,where){
  // Preservar ediciones de palabras ya existentes al escribir nuevas palabras.
  const old=[...where.querySelectorAll('.ge-edit-token')];
  const words=value.trim().split(/\s+/).filter(Boolean);
  if(words.length===old.length && words.every((w,i)=>old[i].dataset.word===w))return;
  where.replaceChildren();
  words.forEach((word,index)=>{
    const item=make('div',undefined,'ge-edit-token');item.dataset.word=word;
    const face=make('div',undefined,'ge-token-face');
    const picto=make('div',undefined,'ge-token-picto');
    const clean=word.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,'');
    const alias=typeof aplicarAlias==='function'?aplicarAlias(clean):null;
    const concepto=alias||clean; const interpretacion=typeof interpretarGramaticaCompartida==='function'?interpretarGramaticaCompartida(clean,words[index-1]||'',words[index+1]||''):{tipo:'sustantivo'}; const buscar=interpretacion.tipo==='verbo'?(interpretacion.base||concepto):concepto;
    const locales=typeof obtenerPictos==='function'?obtenerPictos(concepto):[];
    if(locales.length && typeof crearPictoLocalConArasaac==='function')picto.append(crearPictoLocalConArasaac(locales,concepto));
    else if(typeof crearPictoArasaacExperimental==='function')picto.append(crearPictoArasaacExperimental(buscar));
    const symbolRow=make('div',undefined,'fila-simbolo ge-symbol-row');
    const text=make('strong',word.toUpperCase(),'ge-token-word');
    if(typeof obtenerEstiloPalabraCompuesta==='function'){
      const style=obtenerEstiloPalabraCompuesta(word,words[index-1]||'',words[index+1]||'');
      if(style){text.style.color=interpretacion.tipo==='verbo'||interpretacion.tipo==='reflexivo'?'red':(interpretacion.ambiguas?'black':style.color);text.style.fontWeight=interpretacion.tipo==='verbo'||interpretacion.tipo==='reflexivo'?'bold':(interpretacion.ambiguas?'normal':(style.negrita?'bold':'normal'));}
    }
    face.append(picto,symbolRow,text);
    // Misma clasificación que el editor principal, sin heurística paralela.
    const grammatical=interpretacion.tipo;
    // Usar el mismo criterio de infinitivo del editor original (funciones.js).
    // La clasificación general puede devolver "verbo" tanto para COMER como para COME.
    const exacta=typeof normalizarTextoExacto==='function'?normalizarTextoExacto(clean):clean.toLowerCase();
    const aliasExacto=alias&&typeof normalizarTextoExacto==='function'?normalizarTextoExacto(alias):'';
    const esInfinitivo=grammatical==='verbo'&&!interpretacion.ambiguas&&(
      (typeof verbosBaseExactos!=='undefined'&&verbosBaseExactos.includes(exacta))||
      (typeof esInfinitivoRegularNoCargado==='function'&&esInfinitivoRegularNoCargado(exacta))||
      (aliasExacto&&(
        (typeof verbosBaseExactos!=='undefined'&&verbosBaseExactos.includes(aliasExacto))||
        (typeof esInfinitivoRegularNoCargado==='function'&&esInfinitivoRegularNoCargado(aliasExacto))
      ))
    );
    const simboloAutomatico=esInfinitivo?'infinitivo':grammatical;
    if(['verbo','infinitivo','adjetivo','pronombre','reflexivo','relacionante'].includes(simboloAutomatico) &&
       typeof agregarSimboloAPalabra==='function') {
      agregarSimboloAPalabra(face,simboloAutomatico);
    }
    // Reutilizar literalmente el selector y el renderizador de ambigüedades
    // del editor principal, sin un segundo motor ni selección automática fija.
    const opcionesAmbiguas = typeof obtenerOpcionesAmbiguas==='function'
      ? obtenerOpcionesAmbiguas(clean) : null;
    if(opcionesAmbiguas && opcionesAmbiguas.length &&
       typeof crearSelectorAmbiguedad==='function' &&
       typeof renderizarInterpretacionAmbigua==='function'){
      const aplicarOpcion = opcion => {
        renderizarInterpretacionAmbigua({opcion,filaPicto:picto,filaSimbolo:symbolRow,filaTexto:text});
        const anterior=item.querySelector('.selector-ambiguedad');
        if(anterior)anterior.remove();
        const selector=crearSelectorAmbiguedad(opcionesAmbiguas,opcion,aplicarOpcion);
        item.appendChild(selector); // La ficha usa orden visual propio; el CSS lo ubica bajo la palabra.
        // Una nueva categoría invalida los overrides manuales anteriores.
        const colorManual=item.querySelector('select[aria-label="COLOR"]');
        const simboloManual=item.querySelector('select[aria-label="SÍMBOLOS"]');
        if(colorManual)colorManual.value='auto';
        if(simboloManual)simboloManual.value='auto';
      };
      aplicarOpcion(opcionesAmbiguas[0]);
    }
    const tools=make('div',undefined,'ge-token-tools');
    const buscarBtn=make('button','PICTOGRAMA');buscarBtn.className='ge-picto-add';buscarBtn.type='button';buscarBtn.title='Buscar o reemplazar pictograma';
    buscarBtn.onclick=()=>{
      const previous=item.querySelector('.ge-manual-search');if(previous){previous.remove();return;}
      const search=make('div',undefined,'ge-manual-search');
      const query=make('input');query.value=buscar||clean;query.placeholder='Buscar pictograma';
      const run=make('button','BUSCAR');run.type='button';
      const results=make('div',undefined,'ge-manual-results');
      run.onclick=async()=>{
        results.replaceChildren(make('span','Buscando pictogramas…'));
        const term=query.value.trim();if(!term)return;
        const own=typeof obtenerPictos==='function'?obtenerPictos(term):[];
        const remote=typeof buscarPictogramasArasaac==='function'?await buscarPictogramasArasaac(term,Infinity):[];
        const urls=[...new Set([...(Array.isArray(own)?own:[]),...remote])];results.replaceChildren();
        if(!urls.length){results.append(make('span','Sin resultados. Probá otra palabra, por ejemplo LAVAR.'));return;}
        let count=0;const render=()=>{
          urls.slice(count,count+12).forEach(url=>{const choose=make('button');choose.type='button';choose.title='Usar este pictograma';const image=make('img');image.src=url;image.alt=term;choose.append(image);choose.onclick=()=>{const imageContainer=make('div',undefined,'picto-seleccionable');const selected=make('img');selected.src=url;selected.alt=term;imageContainer.append(selected);picto.replaceChildren(imageContainer);picto.style.display='';ensurePictoRemove();search.remove();};results.append(choose)});
          count+=12;more.hidden=count>=urls.length;
        };
        const more=make('button','+');more.type='button';more.className='ge-ver-mas-pictos';more.onclick=()=>{render();results.append(more);results.scrollTop=results.scrollHeight;};render();results.append(more);
      };
      search.append(query,run,results);item.append(search);query.focus();
    };
    // La X aparece solo sobre el pictograma presente, nunca como cuarto control.
    function ensurePictoRemove(){
      picto.querySelectorAll('.ge-remove-picto').forEach(b=>b.remove());
      if(!picto.querySelector('img'))return;
      const remove=make('button','×','ge-remove-picto');remove.type='button';
      remove.title='Quitar pictograma';remove.setAttribute('aria-label','Quitar pictograma');
      remove.onclick=(event)=>{event.preventDefault();event.stopPropagation();picto.replaceChildren();};
      picto.append(remove);
    }
    ensurePictoRemove();
    const color=make('select');color.setAttribute('aria-label','COLOR');color.title='COLOR';[['auto','COLOR'],['#111111','Negro'],['#ed1c24','Rojo'],['#2563eb','Azul']].forEach(([v,t])=>{const o=make('option',t);o.value=v;color.append(o)});
    color.onchange=()=>{const style=typeof obtenerEstiloPalabraCompuesta==='function'?obtenerEstiloPalabraCompuesta(word,words[index-1]||'',words[index+1]||''):null;text.style.color=color.value==='auto'?(style?.color||'black'):color.value};
    const symbol=make('select');symbol.setAttribute('aria-label','SÍMBOLOS');symbol.title='SÍMBOLOS';[['auto','SÍMBOLOS'],['borrar','Sin símbolo'],['verbo','Verbo'],['adjetivo','Adjetivo'],['infinitivo','Infinitivo'],['pronombre','Pronombre'],['reflexivo','Reflexivo'],['relacionante','Relacionante']].forEach(([v,t])=>{const o=make('option',t);o.value=v;symbol.append(o)});
    symbol.onchange=()=>{symbolRow.replaceChildren();if(symbol.value==='auto'){if(simboloAutomatico&&typeof agregarSimboloAPalabra==='function')agregarSimboloAPalabra(face,simboloAutomatico);}else if(typeof agregarSimboloAPalabra==='function')agregarSimboloAPalabra(face,symbol.value);};
    tools.append(buscarBtn,color,symbol);item.append(face,tools);where.append(item);
  });
}
window.addEventListener('DOMContentLoaded',()=>{const actions=$('.acciones-exportar');if(!actions)return;const btn=make('button','✨ GENERAR ACTIVIDAD INTERACTIVA ✨');btn.className='ge-launch';btn.type='button';btn.onclick=openPanel;actions.append(btn);panel=make('section',undefined,'ge-teacher-panel');panel.hidden=true;actions.closest('.zona-resultado').append(panel);});
})();
