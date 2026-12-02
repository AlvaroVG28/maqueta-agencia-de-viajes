const routes=[
 {name:'Las Dolomitas',area:'Europa',country:'Italia',place:'Val di Funes',img:'1',days:5,line:'Refugios y senderos bajo agujas de piedra.',stops:['Val di Funes · Llegada entre prados alpinos.','Seceda · Miradores de la cresta y paseo de altura.','Ortisei · Un día de talleres y pequeñas plazas.','Alpe di Siusi · Caminata entre refugios.','Bolzano · Mercado y regreso por el valle.']},
 {name:'El sur marroquí',area:'África',country:'Marruecos',place:'Erg Chebbi',img:'2',days:6,line:'Del barro rojo del Atlas al silencio de las dunas.',stops:['Marrakech · Primera noche junto a la medina.','Ait Ben Haddou · Cruce del Atlas y paseo por el ksar.','Valle del Dadès · Carretera de gargantas y oasis.','Merzouga · Llegada al borde del desierto.','Erg Chebbi · Amanecer entre dunas.','Errachidia · Regreso a través del palmeral.']},
 {name:'Islas de Indonesia',area:'Asia',country:'Indonesia',place:'Nusa Penida',img:'3',days:5,line:'Arrozales, templos y acantilados frente al Índico.',stops:['Ubud · Llegada al interior de Bali.','Sidemen · Recorrido por terrazas de arroz.','Sanur · Costa y mercado de la mañana.','Nusa Penida · Travesía en barco y miradores.','Sanur · Regreso a Bali.']},
 {name:'Patagonia austral',area:'Sudamérica',country:'Chile',place:'Torres del Paine',img:'hero',days:5,line:'Lagos de origen glaciar y caminos de estepa.',stops:['Puerto Natales · Paseo por la costanera.','Torres del Paine · Entrada al parque y miradores.','Lago Pehoé · Sendero y vistas de los Cuernos.','Lago Grey · Caminata por la orilla glaciar.','Puerto Natales · Regreso por la estepa.']}
];
const $=s=>document.querySelector(s), dialog=$('dialog');
const motion=window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motion)gsap.from('.hero-copy > *',{y:14,opacity:0,stagger:.09,duration:.65});
let slide=3;
function change(by){
 slide=(slide+by+routes.length)%routes.length;const r=routes[slide];
 $('.photo').style.backgroundImage='url(img/'+r.img+'.webp)';$('#placename').textContent=r.place;$('#where').textContent=(slide===3?'PATAGONIA, CHILE':r.country).toUpperCase();$('#counter').textContent='0'+((slide+1)%4+1)+' / 04';
 if(motion)gsap.fromTo('.photo',{scale:1.035},{scale:1,duration:1});
}
$('#prev').onclick=()=>change(-1);$('#next').onclick=()=>change(1);
function show(title,kicker,body,img){
 $('#body').innerHTML=(img?'<img class="banner" alt="" src="img/'+img+'.webp">':'')+'<div class="inside"><div class="eyebrow ink">'+kicker+'</div><h2 id="modal-title">'+title+'</h2>'+body+'</div>';if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function itinerary(i){
 const r=routes[i];show(r.name,r.country.toUpperCase()+' · '+r.days+' DÍAS','<p>'+r.line+'</p><ol>'+r.stops.map(s=>'<li>'+s+'</li>').join('')+'</ol><button class="dark" id="pick">Personalizar esta ruta</button>',r.img);$('#pick').onclick=()=>plan(i);
}
$('#cards').innerHTML=routes.map((r,i)=>`<button class="card" data-route="${i}"><div class="frame"><img src="img/${r.img}.webp" alt="${r.place}"><span class="tag">${r.country.toUpperCase()}</span></div><span class="meta">${r.area.toUpperCase()} · ${r.days} DÍAS</span><h3>${r.name}</h3><p>${r.line}</p></button>`).join('');
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
document.querySelectorAll('.card').forEach(b=>b.onclick=()=>itinerary(Number(b.dataset.route)));
$('#region').onchange=e=>document.querySelectorAll('.card').forEach((b,i)=>b.hidden=!!e.target.value&&routes[i].area!==e.target.value);
function plan(i=0){
 show('Diseña tu viaje','MESA DE RUTAS','<p>Elige un destino y tu ritmo. Descarga la ruta día a día para llevarla contigo.</p><form><label for="dest">Destino</label><select id="dest">'+routes.map((r,i)=>'<option value="'+i+'">'+r.name+'</option>').join('')+'</select><label for="pace">Ritmo del viaje</label><select id="pace"><option value="0">Seguir la ruta original</option><option value="1">Añadir un día libre a mitad del viaje</option></select><button class="dark">Ver mi itinerario</button></form>');
 $('#dest').value=i;$('form').onsubmit=e=>{
 e.preventDefault();const n=Number($('#dest').value),r=routes[n],stops=[...r.stops];
 if($('#pace').value==='1')stops.splice(Math.ceil(stops.length/2),0,'Día libre · Una pausa para explorar la última parada a tu ritmo.');
 show(r.name,'TU ITINERARIO · '+stops.length+' DÍAS','<ol>'+stops.map(s=>'<li>'+s+'</li>').join('')+'</ol><p class="notice">Ruta orientativa. Confirma transportes, accesos y alojamiento antes de viajar.</p><button class="dark" id="download">Descargar itinerario</button>',r.img);
 $('#download').onclick=()=>{const url=URL.createObjectURL(new Blob(['Travesía — '+r.name+'\n\n'+stops.map((s,j)=>'Día '+(j+1)+'. '+s).join('\n')],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='Travesia-'+r.country+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1500)};
 };
}
$('.planner').onclick=()=>plan();
function journal(){show('Cuaderno de viaje','NOTAS DE CAMPO','<details open><summary>Patagonia · Una mochila para cuatro estaciones</summary><p>Reserva un bolsillo exterior para el cortaviento. En las orillas del Pehoé, la misma caminata puede empezar con sol y terminar bajo lluvia horizontal.</p></details><details><summary>Marruecos · Las primeras horas del día</summary><p>Deja tiempo para recorrer las dunas al amanecer. La arena guarda el fresco de la noche y las sombras permiten leer cada cambio de relieve.</p></details><details><summary>Dolomitas · Dormir en altura</summary><p>Antes de elegir el sendero, consulta el calendario del refugio. Muchos abren solo en temporada y piden reservar la cama con antelación.</p></details>','2')}
$('#journal').onclick=$('#foot-journal').onclick=journal;
$('#about').onclick=()=>show('La agencia','TRAVESÍA','<p>Travesía es una agencia conceptual de viajes de autor. Cada ruta empieza con una pregunta sencilla: ¿qué merece tiempo en este lugar?</p><p>El atlas reúne propuestas que puedes explorar y adaptar. Los paisajes son recreaciones visuales y los itinerarios sirven como punto de partida para planear.</p>','hero');
document.querySelector('#foot-about').onclick=document.querySelector('#about').onclick;
