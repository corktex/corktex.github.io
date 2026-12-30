{
// Cabecera
const nav=document.getElementById('nav'),hero=document.querySelector('.hero,.lh');
const on=()=>nav.classList.toggle('on',!hero||scrollY>(hero.matches('.lh')?10:hero.offsetHeight-90));addEventListener('scroll',on,{passive:true});on();
document.querySelectorAll('.nav details a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
// Muestras: seis como máximo
const cs=[...document.querySelectorAll('.pick input')],cnt=document.getElementById('cnt');
const upd=()=>{const n=cs.filter(c=>c.checked).length;if(cnt)cnt.textContent=n;cs.forEach(c=>c.disabled=n>=6&&!c.checked)};
// Color ya elegido en el combinador
try{const m=sessionStorage.getItem('mu');if(m&&cnt){sessionStorage.removeItem('mu');m.split(',').forEach(c=>{const x=document.getElementById('c'+c);if(x)x.checked=true})}}catch(e){}
cs.forEach(c=>c.addEventListener('change',upd));upd();
// Formulario: solo envía desde www.corktex.com; en la web de pruebas enseña lo que llegaría
const f=document.getElementById('frm');
if(f){const t0=Date.now(),$=i=>document.getElementById(i),tp=$('tp'),adj=$('adj'),ff=$('ff'),bt=f.querySelector('[type=submit]'),o=f.querySelector('output'),txt0=bt.textContent,envio=/^(www\.)?corktex\.com$/.test(location.hostname)?f.dataset.envio:'';
const T=['muestras','plano','tarifa','ficha','distribuidor','otra'],tipo=()=>tp?T[tp.selectedIndex]:f.dataset.tipo;
if(tp){const s=()=>{adj.hidden=tipo()!=='plano';const m=$('mue');if(m)m.hidden=tipo()!=='muestras'};tp.addEventListener('change',s);tp.addEventListener('input',s);s()}
const decir=(...n)=>o.replaceChildren(...n),P=x=>{const p=document.createElement('p');p.textContent=x;return p};
const copia=(t,buzon)=>{const r=document.createElement('pre'),a=document.createElement('a'),b=document.createElement('button');r.textContent=t;
 a.className='btn';a.textContent='Im E-Mail-Programm öffnen';a.href='mailto:'+buzon+'?subject='+encodeURIComponent('Anfrage über die Website')+'&body='+encodeURIComponent(t);
 b.type='button';b.className='btn o';b.textContent='Text kopieren';b.onclick=()=>navigator.clipboard.writeText(t).then(()=>b.textContent='Kopiert').catch(()=>b.textContent='Text markieren und kopieren');return[r,a,b]};
const leer=x=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]||'');r.onerror=no;r.readAsDataURL(x)});
f.addEventListener('submit',async e=>{e.preventDefault();if(bt.disabled)return;decir();
 const bad=[...f.querySelectorAll('[required]')].filter(x=>!x.closest('[hidden]')).find(x=>x.type==='checkbox'?!x.checked:!x.checkValidity()||!x.value.trim());
 if(bad){decir(P(bad.type==='checkbox'?'Bitte stimmen Sie den Datenschutzhinweisen zu.':'Bitte dieses Feld prüfen: '+bad.labels[0].textContent+'.'));bad.focus();return}
 const k=tipo(),file=k==='plano'&&ff&&ff.files[0];
 if(k==='muestras'&&cs.length&&!cs.some(x=>x.checked)){decir(P('Wählen Sie mindestens eine Farbe.'));cs[0].focus();return}
 if(file&&(!/\.(pdf|jpe?g|png|dwg|dxf)$/i.test(file.name)||file.size>8388608||!file.size)){decir(P('Der Plan muss als PDF, JPG, PNG, DWG oder DXF vorliegen, höchstens 8 MB.'));ff.focus();return}
 const C=k==='catalogo'?[['Anfrage','Katalog als PDF']]:[];f.querySelectorAll('input:not([type=checkbox]):not([type=file]):not(#hp),select,textarea').forEach(x=>{if(x.value.trim()&&!x.closest('[hidden]'))C.push([x.labels[0].textContent,x.value.trim()])});
 if($('nov'))C.push(['Neuigkeiten per E-Mail',$('nov').checked?'Ja':'Nein']);const c=cs.filter(x=>x.checked).map(x=>x.value);if(c.length)C.push(['Farben',c.join(', ')]);
 const m=$('medidas');if(m&&m.textContent)C.push(['Maße',m.textContent]);
 C.push(['Sprache','Deutsch']);const t=C.map(x=>x.join(': ')).join('\n')+(file?'\nPlan: '+file.name:''),buzon=k==='otra'?'info@corktex.com':'comercial@corktex.com';
 const baja=()=>{const a=document.createElement('a'),u=f.dataset.pdf;a.className='btn';a.textContent='PDF öffnen';a.href=u;a.target='_blank';a.rel='noopener';a.download=u.split('/').pop();a.onclick=async e=>{return;try{const d=await claude.use('downloads'),b=await(await fetch(u)).blob();if(d)await d.save({filename:a.download,data:b});else open(u,'_blank')}catch{open(u,'_blank')}};return a};
 if(k==='catalogo'&&!envio){const a=baja();decir(P('Testversion: Ihre Daten wurden nicht gesendet. Auf der veröffentlichten Website gehen sie vor dem Download an '+buzon+'.'),a);return}
 if(!envio){decir(P('Testversion: Es wurde nichts gesendet. Auf der veröffentlichten Website ginge dies an '+buzon+':'),...copia(t,buzon));return}
 bt.disabled=true;bt.textContent='Wird gesendet…';
 try{const d={web:f.dataset.web,tipo:k==='catalogo'?'ficha':k,nombre:$('fn').value.trim(),correo:$('fm').value.trim(),campos:C,privacidad:$('okp').checked,trampa:$('hp').value,segundos:(Date.now()-t0)/1000};
  if(file)d.adjunto={nombre:file.name,datos:await leer(file)};
  const q=await fetch(envio,{method:'POST',body:JSON.stringify(d),signal:AbortSignal.timeout(60000)}),r=await q.json();if(!r.ok)throw 0;
  f.reset();if(tp)tp.dispatchEvent(new Event('change'));f.querySelectorAll('.pick input').forEach(x=>x.disabled=false);if(cnt)cnt.textContent=0;if(tp)adj.hidden=true;
  if(k==='catalogo'){const a=baja();decir(P('Vielen Dank. Hier ist der Katalog.'),a);a.click()}else decir(P('Anfrage gesendet. Ihre Referenz lautet '+r.ref+'. Wir antworten per E-Mail, Montag bis Freitag, 7:00 bis 17:00 Uhr (Madrider Zeit).'))}
 catch{decir(P('Der Versand konnte nicht bestätigt werden. Schreiben Sie uns an '+buzon+' mit diesem Text'+(file?' und fügen Sie den Plan an':'')+'.'),...copia(t,buzon))}
 bt.disabled=false;bt.textContent=txt0})}
}
