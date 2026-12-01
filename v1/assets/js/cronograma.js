/* Cronograma — what the Lab is working on (ES/EN).
   Anonymised for the public repo: requesters and sponsors are shown as roles,
   group companies and clients are not named, and there are no internal links. */
(function(){

var TODAY='2026-12-01', START='2026-04-01', END='2027-04-01';
function d(s){return new Date(s+'T00:00:00Z').getTime()}
var span = d(END)-d(START);
function pct(s){return Math.max(0,Math.min(100,(d(s)-d(START))/span*100))}
function days(a,b){return Math.round((d(b)-d(a))/864e5)}

var UI = {
es: {
  loc:'es-ES', lbl:'Cronograma', h1:'En qué está el Lab',
  lede:'{n} líneas de trabajo abiertas. {w} esperan a terceros para avanzar, {b} está bloqueada y solo una tiene brief según el método nuevo.',
  k:['líneas de trabajo abiertas','esperando a terceros','bloqueada','con cambio de alcance','con brief'], of:'de',
  legend:['Exploración','Experimento','PoC','Piloto','Producto en uso','Dedicación fija semanal','En espera de terceros','Cambio de alcance','Bloqueado','Hito'],
  st:{exp:'Exploración',xpr:'Experimento',poc:'PoC',pil:'Piloto',prd:'Producto en uso',wait:'En espera',cont:'Dedicación fija'},
  today:'Hoy', note:'Pulsa un proyecto para ver su detalle. En el móvil, el cronograma se desplaza en horizontal.',
  milestones:'Hitos', noMs:'Sin hitos definidos.',
  dl:{req:'Solicitado por',sp:'Sponsor',type:'Tipo',stage:'Etapa actual',brief:'Brief',block:'Bloqueo',wait:'En espera',tasks:'Tareas en curso',ext:'Cambio de alcance'},
  yes:'Sí', noBrief:'No, iniciativa anterior al método', waitFor:'Esperando a:',
  since:'Desde el {a} ({n} días).', extTxt:'La entrega pasó del {a} al {b} ({n} días).',
  src:'Fechas tomadas de la documentación interna del Lab; algunas están pendientes de confirmar. Nombres de personas, empresas y clientes omitidos. Actualizado el 1 de diciembre de 2026.'
},
en: {
  loc:'en-GB', lbl:'Timeline', h1:'What the Lab is working on',
  lede:'{n} open lines of work. {w} are waiting on third parties to move forward, {b} is blocked and only one has a brief under the new method.',
  k:['open lines of work','waiting on third parties','blocked','with a scope change','with a brief'], of:'of',
  legend:['Exploration','Experiment','PoC','Pilot','Product in use','Fixed weekly allocation','Waiting on third parties','Scope change','Blocked','Milestone'],
  st:{exp:'Exploration',xpr:'Experiment',poc:'PoC',pil:'Pilot',prd:'Product in use',wait:'Waiting',cont:'Fixed allocation'},
  today:'Today', note:'Click a project to see its detail. On mobile, the timeline scrolls sideways.',
  milestones:'Milestones', noMs:'No milestones defined.',
  dl:{req:'Requested by',sp:'Sponsor',type:'Type',stage:'Current stage',brief:'Brief',block:'Blocker',wait:'Waiting',tasks:'Tasks in progress',ext:'Scope change'},
  yes:'Yes', noBrief:'No, initiative predates the method', waitFor:'Waiting on:',
  since:'Since {a} ({n} days).', extTxt:'Delivery moved from {a} to {b} ({n} days).',
  src:'Dates taken from the Lab\'s internal documentation; some are still to be confirmed. Names of people, companies and clients omitted. Updated 1 December 2026.'
}
};

/* Bilingual field helper */
function T(es,en){return {es:es,en:en}}

var P = [
{k:'her',n:'HER',s:T('Inteligencia operacional por voz','Voice-based operational intelligence'),
 req:T('Dirección del grupo','Group management'),sp:T('Dirección del grupo','Group management'),
 type:T('Innovación','Innovation'),stage:T('Piloto en una empresa del grupo','Pilot in a group company'),brief:false,
 segs:[{s:'exp',a:'2026-04-27',b:'2026-06-02'},{s:'pil',a:'2026-06-02',b:'2026-07-07',t:T('Grupo de control','Control group')},{s:'pil',a:'2026-07-07',b:TODAY,t:T('Piloto en empresa del grupo','Pilot in group company'),open:1}],
 block:{a:'2026-09-18',why:T('Paso a MVP y expansión al resto del grupo bloqueados: falta la presentación al grupo.','Move to MVP and expansion to the rest of the group blocked: the presentation to the group is pending.'),who:T('Dirección del grupo','Group management')},
 ms:[['2026-06-02',T('Arranque del piloto con el grupo de control','Pilot starts with the control group')],['2026-07-07',T('Check-ins activos para los 9 empleados de la empresa piloto','Check-ins live for the 9 employees of the pilot company')],['2026-09-18',T('Revisión de estado y siguientes pasos; expansión pendiente','Status review and next steps; expansion pending')]],
 status:[['',T('Piloto activo','Pilot running')],['red',T('Expansión bloqueada','Expansion blocked')]]},
{k:'coe',n:'Coexistencia',s:T('Resúmenes de conversaciones comerciales en HER','Sales conversation summaries in HER'),sub:1,
 req:T('Dirección del Lab','Lab management'),sp:T('Por confirmar','To be confirmed'),
 type:T('Innovación (parte de HER)','Innovation (part of HER)'),stage:T('Implementada, sin piloto','Implemented, no pilot yet'),brief:false,
 segs:[{s:'poc',a:'2026-09-07',b:'2026-10-05',t:T('Implementación','Implementation')},{s:'wait',a:'2026-10-05',b:TODAY,t:T('Pendiente de pilotos','Pending pilots'),open:1}],
 wait:{why:T('Implementada, incluido el cron diario; faltan las pruebas piloto.','Implemented, including the daily cron; pilot tests are pending.'),who:T('Usuarios piloto de HER','HER pilot users')},
 ms:[['2026-09-07',T('Reunión inicial de integración','Integration kick-off meeting')],['2026-09-21',T('Cron diario de ingesta desplegado','Daily ingestion cron deployed')],['2026-10-05',T('Última tarea de implementación cerrada','Last implementation task closed')]],
 status:[['',T('Implementada','Implemented')],['wait',T('Esperando pilotos','Waiting for pilots')]]},
{k:'ders',n:'DERS/DERCAS',s:T('Plugin para el área de consultoría','Plugin for the consulting area'),
 req:T('Dirección del grupo y del Lab','Group and Lab management'),sp:T('Por confirmar','To be confirmed'),
 type:T('Optimización','Optimisation'),stage:T('Entregado, sin piloto','Delivered, no pilot yet'),brief:false,
 segs:[{s:'xpr',a:'2026-07-10',b:'2026-09-16',t:T('Exploración y experimento','Exploration and experiment')},{s:'ext',a:'2026-09-16',b:'2026-11-19',t:T('Cambio de alcance: plugin','Scope change: plugin')},{s:'wait',a:'2026-11-19',b:TODAY,t:T('Piloto con consultores','Pilot with consultants'),open:1}],
 ext:{a:'2026-09-16',b:'2026-11-19',why:T('El alcance original era una interfaz propia y se cambió a un plugin de Claude Cowork. Incluyó iteraciones y 4 valoraciones de consultores.','The original scope was a custom interface and it was changed to a Claude Cowork plugin. It included iterations and 4 consultant reviews.')},
 wait:{why:T('Plugin de Claude Cowork entregado; faltan las pruebas piloto del equipo de consultoría.','Claude Cowork plugin delivered; pilot tests by the consulting team are pending.'),who:T('Equipo de consultoría','Consulting team')},
 ms:[['2026-07-31',T('Documento de esfuerzo: entrega comprometida el 16 de septiembre','Effort document: delivery committed for 16 September')],['2026-09-16',T('Cambio de alcance: de interfaz propia a plugin de Claude Cowork','Scope change: from a custom interface to a Claude Cowork plugin')],['2026-11-19',T('Entrega del plugin de Claude Cowork','Claude Cowork plugin delivered')]],
 status:[['',T('Entregado','Delivered')],['wait',T('Esperando piloto','Waiting for pilot')],['y',T('Cambio de alcance','Scope change')]]},
{k:'news',n:'Claude News',s:T('Agregador de novedades de Claude','Claude news aggregator'),
 req:T('Lab (iniciativa propia)','Lab (own initiative)'),sp:T('Lab','Lab'),
 type:T('Innovación','Innovation'),stage:T('Primera versión en uso','First version in use'),brief:false,
 segs:[{s:'exp',a:'2026-11-10',b:'2026-11-12'},{s:'prd',a:'2026-11-12',b:TODAY,t:T('v1','v1'),open:1}],
 ms:[['2026-11-12',T('Despliegue de la primera versión (fecha por confirmar)','First version deployed (date to be confirmed)')]],
 status:[['',T('v1 desplegada','v1 deployed')]]},
{k:'kg',n:'Knowledge Graph',s:T('Mapa de relaciones del grupo','Map of relationships across the group'),
 req:T('Dirección del Lab','Lab management'),sp:T('Por confirmar','To be confirmed'),
 type:T('Innovación','Innovation'),stage:T('Exploración','Exploration'),brief:false,
 segs:[{s:'exp',a:'2026-11-10',b:TODAY,t:T('Exploración','Exploration'),open:1}],
 ms:[],status:[['',T('En exploración','In exploration')],['',T('Sin fechas definidas','No dates defined')]]},
{k:'fin',n:T('Finanzas con Cowork','Finance with Cowork'),s:T('Statements y casos de Finanzas','Statements and Finance use cases'),
 req:T('Área de Finanzas','Finance area'),sp:T('Dirección de Finanzas','Head of Finance'),
 type:T('Optimización','Optimisation'),stage:T('Brief, pendiente de aprobación','Brief, pending approval'),brief:true,
 segs:[],
 wait:{why:T('Brief de statements redactado; falta la aprobación del sponsor para arrancar el experimento.','Statements brief written; sponsor approval is needed to start the experiment.'),who:T('Sponsor','Sponsor')},
 ms:[['2026-11-30',T('Nueva iniciativa: brief de statements','New initiative: statements brief')]],
 status:[['',T('Nueva','New')],['wait',T('Esperando aprobación','Waiting for approval')]]},
{k:'gov',n:T('Gobernanza de Claude','Claude Governance'),s:T('Investigar, probar y regular el uso de Claude','Research, test and regulate the use of Claude'),
 req:T('Dirección del Lab','Lab management'),sp:T('Dirección del Lab (por confirmar)','Lab management (to be confirmed)'),
 type:T('Gobernanza (línea continua)','Governance (ongoing line)'),stage:T('Dedicación fija del 10 %','Fixed 10% allocation'),brief:false,briefNote:T('No, pendiente de redactar','No, still to be written'),
 segs:[{s:'cont',a:'2026-12-01',b:'2027-04-01',t:T('10 % semanal (3 h)','10% weekly (3 h)'),open:1}],
 tasks:[T('Conexión de Claude a M365 de una empresa del grupo: funcionamiento, riesgos y procedimiento de solicitud y aprobación (incluida la aprobación desde M365 una vez aprobado el conector en Claude).','Connecting Claude to a group company\'s M365: how it works, risks, and the request and approval procedure (including approval from M365 once the connector is approved in Claude).'),T('Procedimiento de solicitud y aprobación de conectores dentro de Claude.','Request and approval procedure for connectors inside Claude.')],
 ms:[['2026-10-26',T('Antecedente: página de gobernanza de Claude Team','Background: Claude Team governance page')],['2026-11-25',T('Antecedente: configuración de Claude Teams','Background: Claude Teams configuration')],['2026-12-01',T('Se propone formalizarla con un 10 % fijo, a revisar','Proposal to formalise it with a fixed 10%, to be reviewed')]],
 status:[['',T('Nueva','New')],['y',T('10 % fijo, a revisar','Fixed 10%, to be reviewed')]]}
];

/* ── helpers ── */
var lang='es', sel='her', U;
function tx(v){return (v && typeof v==='object') ? v[lang] : v}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(s){return new Date(s+'T00:00:00Z').toLocaleDateString(U.loc,{day:'numeric',month:'short',timeZone:'UTC'}).replace('.','')}
function rep(s,o){return s.replace(/\{(\w)\}/g,function(_,k){return o[k]})}
var months=[]; for(var i=0;i<12;i++){months.push(new Date(Date.UTC(2026,3+i,1)).toISOString().slice(0,10))}
function mlab(s){var t=new Date(s+'T00:00:00Z'),m=t.toLocaleDateString(U.loc,{month:'short',timeZone:'UTC'}).replace('.','');return t.getUTCMonth()===0?m+' '+t.getUTCFullYear():m}

var page=document.getElementById('page');

function render(){
  U = UI[lang];
  var nB=P.filter(function(p){return p.block}).length, nW=P.filter(function(p){return p.wait}).length, nE=P.filter(function(p){return p.ext}).length, nBr=P.filter(function(p){return p.brief}).length;
  var sw=['background:#D5D4D2','background:var(--red)','background:#E9A097','background:#3B4A7A','background:var(--dark)','background:rgba(193,59,47,.1);border:1.5px solid var(--red)','border:1.5px dashed var(--gray)','background:repeating-linear-gradient(135deg,var(--red) 0 4px,#F1C9C4 4px 8px)','height:6px;background:#7A1610','width:10px;height:10px;transform:rotate(45deg);border:2px solid var(--navy)'];
  var h='<section class="lp-band bg-w"><div class="lp-wrap">';
  h+='<div class="sec-lbl"><span class="d"></span><span>'+esc(U.lbl)+'</span></div>';
  h+='<h1 class="lp-h1">'+esc(U.h1)+'</h1><p class="lp-lede">'+esc(rep(U.lede,{n:P.length,w:nW,b:nB}))+'</p>';
  h+='<div class="kpis"><div class="kpi"><b>'+P.length+'</b><span>'+esc(U.k[0])+'</span></div><div class="kpi"><b>'+nW+'</b><span>'+esc(U.k[1])+'</span></div><div class="kpi red"><b>'+nB+'</b><span>'+esc(U.k[2])+'</span></div><div class="kpi"><b>'+nE+'</b><span>'+esc(U.k[3])+'</span></div><div class="kpi"><b>'+nBr+' '+esc(U.of)+' '+P.length+'</b><span>'+esc(U.k[4])+'</span></div></div>';
  h+='<div class="legend">'+U.legend.map(function(l,i){return '<span><i class="sw" style="'+sw[i]+'"></i>'+esc(l)+'</span>'}).join('')+'</div>';

  var grid=months.map(function(m){return '<i class="grid-m" style="left:'+pct(m)+'%"></i>'}).join('');
  var g='<div class="g-head"><div></div><div class="months">'+months.map(function(m){return '<span style="left:'+pct(m)+'%">'+esc(mlab(m))+'</span>'}).join('')+'</div></div>';
  g+=P.map(function(p){
    var bars=p.segs.map(function(sg){var l=pct(sg.a),w=Math.max(.6,pct(sg.b)-l),lab=tx(sg.t)||U.st[sg.s];return '<div class="bar s-'+sg.s+(sg.open?' open':'')+'" style="left:'+l+'%;width:'+w+'%" title="'+esc(lab)+': '+esc(fmt(sg.a))+' – '+esc(fmt(sg.b))+'">'+(w>5?esc(lab):'')+'</div>'}).join('');
    var bl=p.block?'<div class="blk" style="left:'+pct(p.block.a)+'%;width:'+(pct(TODAY)-pct(p.block.a))+'%"></div>':'';
    var ms=p.ms.map(function(m){return '<i class="ms" style="left:'+pct(m[0])+'%" title="'+esc(fmt(m[0]))+': '+esc(tx(m[1]))+'"></i>'}).join('');
    return '<div class="g-row'+(p.sub?' sub':'')+'" role="button" tabindex="0" data-k="'+p.k+'" aria-pressed="'+(p.k===sel)+'"><div class="lbl"><b>'+esc(tx(p.n))+'</b><small>'+esc(tx(p.stage))+'</small></div><div class="track">'+grid+bars+bl+ms+'</div></div>';
  }).join('');
  g+='<div style="position:absolute;top:0;bottom:0;right:0;pointer-events:none" id="tl"><i class="today" style="left:'+pct(TODAY)+'%"></i><span class="today-lbl" style="left:'+pct(TODAY)+'%">'+esc(U.today)+'</span></div>';
  h+='<div class="g-scroll"><div class="gantt" id="gantt">'+g+'</div></div><p class="lp-note">'+esc(U.note)+'</p>';
  h+='<div class="lp-detail" id="detail" aria-live="polite"></div></div></section>';

  h+='<section class="lp-band bg-w tight"><div class="lp-wrap"><p class="lp-note" style="margin:0">'+esc(U.src)+'</p></div></section>';
  page.innerHTML=h;

  var gantt=document.getElementById('gantt');
  gantt.addEventListener('click',function(e){var r=e.target.closest('.g-row');if(!r)return;sel=r.dataset.k;show()});
  gantt.addEventListener('keydown',function(e){var r=e.target.closest('.g-row');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();sel=r.dataset.k;show()}});
  fixTl(); show();
}

/* the "today" overlay starts where the label column ends */
function fixTl(){var r=document.querySelector('.g-row'),tl=document.getElementById('tl');if(r&&tl)tl.style.left=getComputedStyle(r).gridTemplateColumns.split(' ')[0]}
window.addEventListener('resize',fixTl);

function show(){
  var p=P.filter(function(x){return x.k===sel})[0], D=U.dl;
  var st=p.status.map(function(s){return '<span class="tag '+(s[0]==='y'?'red':s[0])+'">'+esc(tx(s[1]))+'</span>'}).join('');
  var rows='<dt>'+D.req+'</dt><dd>'+esc(tx(p.req))+'</dd><dt>'+D.sp+'</dt><dd>'+esc(tx(p.sp))+'</dd><dt>'+D.type+'</dt><dd>'+esc(tx(p.type))+'</dd><dt>'+D.stage+'</dt><dd>'+esc(tx(p.stage))+'</dd><dt>'+D.brief+'</dt><dd>'+esc(p.brief?U.yes:(tx(p.briefNote)||U.noBrief))+'</dd>';
  if(p.block) rows+='<dt>'+D.block+'</dt><dd>'+esc(tx(p.block.why))+' '+esc(U.waitFor)+' '+esc(tx(p.block.who))+'. '+esc(rep(U.since,{a:fmt(p.block.a),n:days(p.block.a,TODAY)}))+'</dd>';
  if(p.wait) rows+='<dt>'+D.wait+'</dt><dd>'+esc(tx(p.wait.why))+' '+esc(U.waitFor)+' '+esc(tx(p.wait.who))+'.</dd>';
  if(p.tasks) rows+='<dt>'+D.tasks+'</dt><dd><ul>'+p.tasks.map(function(t){return '<li>'+esc(tx(t))+'</li>'}).join('')+'</ul></dd>';
  if(p.ext) rows+='<dt>'+D.ext+'</dt><dd>'+esc(tx(p.ext.why))+' '+esc(rep(U.extTxt,{a:fmt(p.ext.a),b:fmt(p.ext.b),n:days(p.ext.a,p.ext.b)}))+'</dd>';
  var hs=p.ms.length?'<ul class="hitos">'+p.ms.map(function(m){return '<li><time>'+esc(fmt(m[0]))+'</time><span>'+esc(tx(m[1]))+'</span></li>'}).join('')+'</ul>':'<p class="lp-note">'+esc(U.noMs)+'</p>';
  document.getElementById('detail').innerHTML='<div><div class="dt-title">'+esc(tx(p.n))+'</div><p class="lp-note" style="margin-top:0">'+esc(tx(p.s))+'</p>'+st+'<h3 class="lp-h3" style="margin-top:14px">'+esc(U.milestones)+'</h3>'+hs+'</div><dl>'+rows+'</dl>';
  document.querySelectorAll('.g-row').forEach(function(r){r.setAttribute('aria-pressed',r.dataset.k===sel)});
}

/* ── hook into the site-wide language switch (i18n.js) ── */
var baseSetLang=window.setLang;
window.setLang=function(l){
  baseSetLang(l);
  if(!UI[l]) return;
  if(l!==lang || !U){ lang=l; render(); }
};
})();
