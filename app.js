const photos=[
 ['jardin-panorama','Vista panorámica del jardín','exterior'],['fachada','Fachada y jardín','exterior'],['jardin','Jardín arbolado','exterior'],['entrada','Entrada a la casa','exterior'],['terraza','Terraza','exterior'],['quincho','Quincho cubierto','quincho'],['parrilla','Parrilla y lavaplatos','quincho'],['comedor-exterior','Comedor exterior','quincho'],['living','Living con chimenea','interior'],['comedor','Comedor y living','interior'],['principal','Dormitorio principal · cama King','habitaciones'],['triple','Dormitorio · 3 camas individuales','habitaciones'],['doble','Dormitorio · 2 camas individuales','habitaciones'],['bano1','Baño 1 · con ducha','habitaciones'],['bano2','Baño 2 · con ducha','habitaciones']
].map(([file,title,category])=>({file,title,category}));
const tips=[
 ['Playas y paseos','Playa Norte (Marbella), Playa Sur y paseo hacia la desembocadura del río Maipo. Revisa mareas y condiciones de seguridad.','https://santodomingo.cl/atractivos-naturales/','Conoce los atractivos naturales'],
 ['Parque Tricao','Senderos, aviario y actividades al aire libre. Compra entradas con anticipación; no hay venta presencial.','https://www.tricao.cl/','Ver entradas y actividades'],
 ['Dónde comer','Santa Pizza (Santa María del Mar), restaurante de Parque Tricao y Querida Lima (rotonda de Santo Domingo).'],
 ['Pescados y mariscos','En San Antonio recomendamos los locales frente al mall, entre ellos Don Tuco. Pregunta por los días de llegada de pescado fresco.'],
 ['Cabalgatas','Club Ecuestre de calle Santa Teresita y sector cercano a Copec. Consulta disponibilidad y condiciones antes de ir.'],
 ['Feria y persa de Llolleo','Feria de calle Divina Providencia, tradicionalmente los sábados por la mañana, con frutas, verduras y un persa.'],
 ['Agenda de verano','Consulta la cartelera de actividades en el sitio oficial de la municipalidad.','https://santodomingo.cl/','Ver agenda municipal']
];
const $=id=>document.getElementById(id);
let filtered=photos, active='all', lightPhotos=[], index=0;
function renderGallery(category){active=category;filtered=photos.filter(p=>category==='all'||p.category===category);$('gallerygrid').replaceChildren(...filtered.map(p=>{let b=document.createElement('button');b.className='gallerycard';b.setAttribute('aria-label','Ampliar '+p.title);b.innerHTML='<img loading="lazy" src="assets/'+p.file+'.webp" alt=""><span>'+p.title+'</span><span class="viewmark">Ampliar</span>';b.addEventListener('click',()=>openLight(filtered,filtered.indexOf(p)));return b}));$('gallerycount').textContent=filtered.length+' fotografías';document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.filter===category);b.setAttribute('aria-pressed',b.dataset.filter===category)});}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>renderGallery(b.dataset.filter)));document.querySelector('[data-select]').addEventListener('click',()=>renderGallery('quincho'));renderGallery('all');
const dialog=$('lightbox');function openLight(list,i){lightPhotos=list;index=i;updateLight();dialog.showModal()}function updateLight(){const p=lightPhotos[index];$('light-img').src='assets/'+p.file+'.webp';$('light-img').alt=p.title;$('light-title').textContent=p.title;$('light-counter').textContent=lightPhotos.length>1?(index+1)+' / '+lightPhotos.length:'';$('prev').disabled=index===0;$('next').disabled=index===lightPhotos.length-1;document.querySelector('.light-controls').style.display=lightPhotos.length>1?'flex':'none';}
$('prev').onclick=()=>{if(index>0){index--;updateLight()}};$('next').onclick=()=>{if(index<lightPhotos.length-1){index++;updateLight()}};dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});document.addEventListener('keydown',e=>{if(!dialog.open)return;if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()});
document.querySelector('[data-show-plan]').onclick=()=>openLight([{file:'plano',title:'Plano de la casa · croquis ilustrativo'}],0);document.querySelectorAll('[data-open-photo]').forEach(b=>b.onclick=()=>{let p=photos.find(p=>p.file===b.dataset.openPhoto),list=photos.filter(p=>p.category==='habitaciones');openLight(list,list.indexOf(p))});
$('tips').innerHTML=tips.map(([title,content,url,label])=>'<article class="tipcard"><h3>'+title+'</h3><p>'+content+'</p>'+(url?'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a>':'')+'</article>').join('');
const menu=document.querySelector('.menu'),nav=$('navlinks');menu.onclick=()=>{const state=nav.classList.toggle('open');menu.setAttribute('aria-expanded',state)};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});

const form = $('availability'), arrival = $('arrival'), departure = $('departure');
function localDate(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const MIN_STAY_NIGHTS=4;
function nextDate(value){const [y,m,d]=value.split('-').map(Number);return new Date(Date.UTC(y,m-1,d+MIN_STAY_NIGHTS)).toISOString().slice(0,10)}
function nightsBetween(start,end){return Math.round((Date.parse(end+'T00:00:00Z')-Date.parse(start+'T00:00:00Z'))/86400000)}
arrival.min=localDate(new Date());
departure.min=nextDate(arrival.min);
function syncDates(){
  departure.min=nextDate(arrival.value || arrival.min);
  const invalid=Boolean(arrival.value && departure.value && departure.value<departure.min);
  departure.setCustomValidity(invalid?'La estadía mínima es de 5 días / 4 noches. Selecciona una salida al menos cuatro noches después.':'');
  const duration=$('stay-duration');
  if(duration){const n=arrival.value&&departure.value?nightsBetween(arrival.value,departure.value):null;duration.textContent=n===null?'Mínimo 4 noches.':n<MIN_STAY_NIGHTS?'La estadía debe ser de al menos 4 noches.':(n+1)+' días / '+n+' noches seleccionadas.';duration.style.color=invalid?'#b31f23':'#007e89';}
}
arrival.addEventListener('input',syncDates);
departure.addEventListener('input',syncDates);
arrival.addEventListener('change',syncDates);
departure.addEventListener('change',syncDates);
syncDates();
form.addEventListener('submit',e=>{
  syncDates();
  if(!form.checkValidity()){e.preventDefault();form.reportValidity();return;}
  if(location.protocol!=='https:'&&location.protocol!=='http:'){
    e.preventDefault();$('form-error').textContent='Publica la página en GitHub Pages para habilitar el envío web o utiliza el enlace de correo.';
    return;
  }
  $('form-next').value=new URL('gracias.html',location.href).href;
});
