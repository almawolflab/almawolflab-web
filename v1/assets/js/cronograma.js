/* Cronograma — what the Lab is working on (ES/EN).
   Anonymised for the public repo: requesters, sponsors and deciders are shown
   as roles, group companies and clients are not named, and there are no
   internal links (Confluence, claude.ai, GitHub). */
(function(){

var TODAY='2026-12-02', START='2026-04-01', END='2027-04-01';
function d(s){return new Date(s+'T00:00:00Z').getTime()}
var span = d(END)-d(START);
function pct(s){return Math.max(0,Math.min(100,(d(s)-d(START))/span*100))}
function days(a,b){return Math.round((d(b)-d(a))/864e5)}

var UI = {
es: {
  loc:'es-ES', lbl:'Cronograma', h1:'En qué está el Lab',
  lede:'{n} líneas de trabajo abiertas. {b} están bloqueadas ({names}) y hay {d} decisiones pendientes de dirección o de sponsors. {k} tareas esperan en el backlog.',
  and:' y ',
  k:['líneas de trabajo abiertas','decisiones pendientes de dirección o sponsors','bloqueadas','con extensión o cambio de alcance','tareas en backlog'],
  linesH:'Líneas en curso',
  legend:['Exploración','Experimento','PoC','Piloto','Producto en uso','Dedicación fija semanal','Gestión (brief, plan, método)','Requests: en espera de respuesta','Extensión o cambio de alcance (vuelta al brief)','Stuck: bloqueado y escalado','Hito'],
  st:{exp:'Exploración',xpr:'Experimento',poc:'PoC',pil:'Piloto',prd:'Producto en uso',wait:'En espera',cont:'Dedicación fija',ges:'Gestión'},
  today:'Hoy',
  note:'Pulsa una línea para ver sus tareas activas. Los estados son los de Zoho Projects; qué provoca cada paso está en {link}. En el móvil, el cronograma se desplaza en horizontal.',
  noteLink:'Cómo trabajamos, sección «Recorrido de una tarea»',
  milestones:'Hitos', noMs:'Sin hitos definidos.',
  dl:{req:'Solicitado por',sp:'Sponsor',type:'Tipo',stage:'Etapa actual',brief:'Brief',block:'Bloqueo',wait:'En espera',act:'Tareas activas',back:'Backlog',tasks:'Tareas'},
  yes:'Sí', noBrief:'No, iniciativa anterior al método', waitFor:'Esperando a:',
  since:'Desde el {a} ({n} días).', extTxt:'Del {a} al {b} ({n} días).', end:'fin', noDate:'sin fecha',
  backN:function(n){return n? n+(n===1?' tarea':' tareas')+' en espera, sin fechas' : 'Sin tareas en backlog'},
  backH:'Backlog', backP:'Tareas sin fechas, a la espera de hueco. Se priorizan cada 15 días frente a las 30 h semanales.', backTh:['Línea','Tarea','Código'],
  nextH:'Próximas fechas',
  needH:'Pendiente de dirección y sponsors', needTh:['Línea','Qué falta','Quién decide','Plazo'],
  src:'Fuente de tareas: Zoho Projects, proyecto «IA Aplicada» (HER y Coexistencia, en su propio proyecto). Fechas de la documentación interna del Lab; algunas están pendientes de confirmar. Nombres de personas, empresas y clientes omitidos. Actualizado el 2 de diciembre de 2026.'
},
en: {
  loc:'en-GB', lbl:'Timeline', h1:'What the Lab is working on',
  lede:'{n} open lines of work. {b} are blocked ({names}) and {d} decisions are pending from management or sponsors. {k} tasks are waiting in the backlog.',
  and:' and ',
  k:['open lines of work','decisions pending from management or sponsors','blocked','with an extension or scope change','tasks in backlog'],
  linesH:'Lines in progress',
  legend:['Exploration','Experiment','PoC','Pilot','Product in use','Fixed weekly allocation','Management (brief, plan, method)','Requests: waiting for an answer','Extension or scope change (back to the brief)','Stuck: blocked and escalated','Milestone'],
  st:{exp:'Exploration',xpr:'Experiment',poc:'PoC',pil:'Pilot',prd:'Product in use',wait:'Waiting',cont:'Fixed allocation',ges:'Management'},
  today:'Today',
  note:'Click a line to see its active tasks. Statuses are the Zoho Projects ones; what triggers each step is in {link}. On mobile, the timeline scrolls sideways.',
  noteLink:'How we work, section «A task\'s journey»',
  milestones:'Milestones', noMs:'No milestones defined.',
  dl:{req:'Requested by',sp:'Sponsor',type:'Type',stage:'Current stage',brief:'Brief',block:'Blocker',wait:'Waiting',act:'Active tasks',back:'Backlog',tasks:'Tasks'},
  yes:'Yes', noBrief:'No, initiative predates the method', waitFor:'Waiting on:',
  since:'Since {a} ({n} days).', extTxt:'From {a} to {b} ({n} days).', end:'due', noDate:'no date',
  backN:function(n){return n? n+(n===1?' task':' tasks')+' waiting, with no dates' : 'No tasks in backlog'},
  backH:'Backlog', backP:'Tasks with no dates, waiting for a slot. They are prioritised every 15 days against the 30 weekly hours.', backTh:['Line','Task','Code'],
  nextH:'Upcoming dates',
  needH:'Pending from management and sponsors', needTh:['Line','What is missing','Who decides','Deadline'],
  src:'Task source: Zoho Projects, «IA Aplicada» project (HER and Coexistencia live in their own project). Dates from the Lab\'s internal documentation; some are still to be confirmed. Names of people, companies and clients omitted. Updated 2 December 2026.'
}
};

/* Bilingual field helper */
function T(es,en){return {es:es,en:en}}
var R = {
  grp: T('Dirección del grupo','Group management'),
  lab: T('Dirección del Lab','Lab management'),
  tbc: T('Por confirmar','To be confirmed'),
  inno: T('Innovación','Innovation'),
  opt: T('Optimización','Optimisation'),
  cont: T('Línea continua','Ongoing line'),
  fin: T('Dirección de Finanzas','Head of Finance')
};

var P = [
{k:'her',n:'HER',s:T('Inteligencia operacional por voz','Voice-based operational intelligence'),
 req:R.grp,sp:R.grp,type:R.inno,stage:T('Piloto en una empresa del grupo','Pilot in a group company'),brief:false,
 segs:[{s:'exp',a:'2026-04-27',b:'2026-06-02'},{s:'pil',a:'2026-06-02',b:'2026-07-07',t:T('Grupo de control','Control group')},{s:'pil',a:'2026-07-07',b:TODAY,t:T('Piloto en empresa del grupo','Pilot in group company'),open:1}],
 block:{a:'2026-09-18',why:T('Paso a MVP y expansión al resto del grupo bloqueados: falta la presentación al grupo.','Move to MVP and expansion to the rest of the group blocked: the presentation to the group is pending.'),who:R.grp},
 ms:[['2026-06-02',T('Arranque del piloto con el grupo de control','Pilot starts with the control group')],['2026-07-07',T('Check-ins activos para los 9 empleados de la empresa piloto','Check-ins live for the 9 employees of the pilot company')],['2026-09-18',T('Revisión de estado y siguientes pasos; expansión pendiente','Status review and next steps; expansion pending')]],
 status:[['',T('Piloto activo','Pilot running')],['red',T('Expansión bloqueada','Expansion blocked')]]},
{k:'coe',n:'Coexistencia',s:T('Resúmenes de conversaciones comerciales en HER','Sales conversation summaries in HER'),sub:1,
 req:R.lab,sp:R.tbc,type:T('Innovación (parte de HER)','Innovation (part of HER)'),stage:T('Implementada, sin piloto','Implemented, no pilot yet'),brief:false,
 segs:[{s:'poc',a:'2026-09-07',b:'2026-10-05',t:T('Implementación','Implementation')},{s:'wait',a:'2026-10-05',b:TODAY,t:T('Pendiente de pilotos','Pending pilots'),open:1}],
 wait:{why:T('Implementada, incluido el cron diario; faltan las pruebas piloto.','Implemented, including the daily cron; pilot tests are pending.'),who:T('Usuarios piloto de HER','HER pilot users')},
 ms:[['2026-09-07',T('Reunión inicial de integración','Integration kick-off meeting')],['2026-09-21',T('Cron diario de ingesta desplegado','Daily ingestion cron deployed')],['2026-10-05',T('Última tarea de implementación cerrada','Last implementation task closed')]],
 status:[['',T('Implementada','Implemented')],['wait',T('Esperando pilotos','Waiting for pilots')]]},
{k:'ders',n:'DERS/DERCAS',s:T('Plugin para el área de consultoría','Plugin for the consulting area'),
 req:T('Dirección del grupo y del Lab','Group and Lab management'),sp:R.grp,type:R.opt,stage:T('Piloto bloqueado','Pilot blocked'),brief:false,
 segs:[{s:'xpr',a:'2026-07-10',b:'2026-09-16',t:T('Exploración y experimento','Exploration and experiment')},{s:'ext',a:'2026-09-16',b:'2026-11-19',t:T('Cambio de alcance: plugin','Scope change: plugin')},{s:'pil',a:'2026-11-19',b:TODAY,t:T('Piloto con consultores','Pilot with consultants'),open:1}],
 ext:{lbl:T('Cambio de alcance','Scope change'),a:'2026-09-16',b:'2026-11-19',why:T('Se pasó del desarrollo de la interfaz web a un plugin de Claude Cowork, con iteraciones y 4 valoraciones de consultores hasta la entrega.','The work moved from developing the web interface to a Claude Cowork plugin, with iterations and 4 consultant reviews until delivery.')},
 block:{a:'2026-12-02',why:T('El piloto con los consultores no ha avanzado desde la entrega del plugin el 19 de noviembre; se escala al sponsor.','The pilot with the consultants has not moved since the plugin was delivered on 19 November; it is escalated to the sponsor.'),who:T('Equipo de consultoría','Consulting team')},
 ms:[['2026-07-31',T('Documento de esfuerzo: entrega comprometida el 16 de septiembre','Effort document: delivery committed for 16 September')],['2026-09-16',T('Cambio de alcance: de interfaz propia a plugin de Claude Cowork','Scope change: from a custom interface to a Claude Cowork plugin')],['2026-11-19',T('Entrega del plugin de Claude Cowork','Claude Cowork plugin delivered')]],
 status:[['red',T('Piloto bloqueado','Pilot blocked')],['y',T('Cambio de alcance: plugin','Scope change: plugin')]]},
{k:'news',n:'Claude News',s:T('Agregador de novedades de Claude','Claude news aggregator'),
 req:T('Lab (iniciativa propia)','Lab (own initiative)'),sp:T('Lab','Lab'),type:R.cont,stage:T('Revisión diaria (30 min/día)','Daily review (30 min/day)'),brief:false,
 segs:[{s:'exp',a:'2026-11-10',b:'2026-11-12'},{s:'cont',a:'2026-11-12',b:'2026-12-31',t:T('Revisión diaria','Daily review'),open:1}],
 ms:[['2026-11-12',T('Despliegue de la primera versión (fecha por confirmar)','First version deployed (date to be confirmed)')]],
 status:[['',T('Portal terminado','Portal finished')],['',T('Revisión diaria','Daily review')]]},
{k:'kg',n:'Knowledge Graph',s:T('Mapa de relaciones del grupo','Map of relationships across the group'),
 req:R.lab,sp:R.tbc,type:R.inno,stage:T('Exploración','Exploration'),brief:false,
 segs:[{s:'exp',a:'2026-11-10',b:'2026-12-30',t:T('Exploración','Exploration'),open:1}],
 ms:[],status:[['',T('En exploración hasta el 30 dic','In exploration until 30 Dec')],['wait',T('Brief pendiente de aprobar por dirección del Lab','Brief pending approval by Lab management')]]},
{k:'gov',n:T('Gobernanza de Claude','Claude Governance'),s:T('Investigar, probar y regular el uso de Claude','Research, test and regulate the use of Claude'),
 req:R.lab,sp:T('Dirección del Lab (por confirmar)','Lab management (to be confirmed)'),type:T('Gobernanza (línea continua)','Governance (ongoing line)'),stage:T('10 % fijo; brief en Requests','Fixed 10%; brief in Requests'),brief:true,
 segs:[{s:'cont',a:'2026-12-01',b:'2026-12-31',t:T('10 % semanal (3 h)','10% weekly (3 h)'),open:1}],
 ms:[['2026-10-26',T('Antecedente: página de gobernanza de Claude Team','Background: Claude Team governance page')],['2026-11-25',T('Antecedente: configuración de Claude Teams','Background: Claude Teams configuration')],['2026-12-01',T('Se propone formalizarla con un 10 % fijo, a revisar','Proposal to formalise it with a fixed 10%, to be reviewed')]],
 status:[['y',T('10 % fijo, a revisar','Fixed 10%, to be reviewed')],['wait',T('Brief en Requests hasta el 9 dic','Brief in Requests until 9 Dec')]]},
{k:'web',n:'Web Lab',s:T('Web del Lab del grupo','The group\'s Lab website'),
 req:R.tbc,sp:R.tbc,type:R.inno,stage:T('En uso, v2 en revisión','In use, v2 in review'),brief:false,
 segs:[{s:'prd',a:'2026-09-21',b:TODAY,t:T('Web en uso','Website in use'),open:1}],
 ms:[['2026-09-21',T('Demo de la web del Lab','Lab website demo')],['2026-10-13',T('Versión bilingüe ES/EN','Bilingual ES/EN version')],['2026-12-01',T('v2 en revisión','v2 in review')]],
 status:[['',T('En uso','In use')],['',T('v2 en revisión','v2 in review')]]},
{k:'sop',n:T('Soporte y onboarding','Support and onboarding'),s:T('Ayuda puntual a personas del grupo con Claude','One-off help with Claude for people in the group'),
 req:T('Varias áreas','Several areas'),sp:T('Lab','Lab'),type:R.cont,stage:T('Sin dedicación fija','No fixed allocation'),brief:false,briefNote:T('No aplica: peticiones de hasta 2 h (propuesta); si pasan o se repiten, brief','Not applicable: requests of up to 2 h (proposal); beyond that or if repeated, a brief'),
 segs:[{s:'cont',a:'2026-12-02',b:'2026-12-31',t:T('Soporte bajo demanda','Support on demand'),open:1}],
 ms:[['2026-12-02',T('Se abre la línea con las dos primeras peticiones','Line opened with the first two requests')]],
 status:[['',T('Nueva','New')],['',T('Sin dedicación fija','No fixed allocation')]]},
{k:'met',grp:T('Gestiones','Management'),n:T('Método del Lab','Lab method'),s:T('Definición de procesos, brief y cronograma','Defining processes, the brief and the timeline'),
 req:R.lab,sp:T('PMO del Lab','Lab PMO'),type:T('Gestión (línea continua 10 %)','Management (ongoing line, 10%)'),stage:T('Dedicación del 10 %','10% allocation'),brief:false,briefNote:T('No aplica (gestión interna)','Not applicable (internal management)'),
 segs:[{s:'ges',a:'2026-11-25',b:'2026-12-31',t:T('Método · 10 % semanal','Method · 10% weekly'),open:1}],
 ms:[['2026-11-26',T('Reunión de definición de procesos','Process definition meeting')],['2026-12-01',T('Dirección del Lab valida el brief; skill brief-lab','Lab management validates the brief; brief-lab skill')]],
 status:[['',T('En curso','In progress')]]},
{k:'fin',grp:T('Gestiones','Management'),n:T('Finanzas con Cowork','Finance with Cowork'),s:T('Plan de acción y briefs de los casos de Finanzas','Action plan and briefs for the Finance use cases'),
 req:T('Área de Finanzas','Finance area'),sp:R.fin,type:R.opt,stage:T('Plan y briefs, pendientes de envío','Plan and briefs, pending sending'),brief:true,
 segs:[{s:'ges',a:'2026-11-24',b:TODAY,t:T('Plan de acción y briefs','Action plan and briefs'),open:1}],
 ms:[['2026-11-24',T('Plan de acción de Finanzas','Finance action plan')],['2026-11-30',T('Brief de statements','Statements brief')]],
 status:[['wait',T('Pendiente de enviar al sponsor','Pending sending to the sponsor')]]}
];

/* Active Zoho tasks per line: [code, name, Zoho status, due date] */
var HERZ = T('Las tareas de HER y Coexistencia están en su propio proyecto de Zoho.','HER and Coexistencia tasks live in their own Zoho project.');
var ACT = {
  ders:{a:[['IA1-T1',T('Lanzamiento · Piloto con consultores','Launch · Pilot with consultants'),'Stuck','2026-11-19']],b:1},
  news:{a:[['IA1-T13',T('Línea continua · Claude News – revisión diaria','Ongoing line · Claude News – daily review'),'In Progress','2026-12-31']],b:4},
  kg:{a:[['IA1-T3',T('Descubrimiento · Knowledge Graph','Discovery · Knowledge Graph'),'In Progress','2026-12-30']],b:1},
  gov:{a:[['IA1-T18',T('Línea continua · Gobernanza (10 %)','Ongoing line · Governance (10%)'),'In Progress','2026-12-31'],['IA1-T17',T('Brief · Gobernanza','Brief · Governance'),'Requests','2026-12-09'],['IA1-T4',T('Conexión de Claude con M365 de una empresa del grupo','Connecting Claude to a group company\'s M365'),'In Review','']],b:1},
  web:{a:[['IA1-T15',T('Desarrollo · Web Lab','Development · Web Lab'),'In Progress','2026-12-31'],['IA1-T6',T('Cambios a v2: «Cómo trabajamos» y «En qué estamos»','Changes for v2: «How we work» and «What we are working on»'),'In Review','2026-12-18']],b:2},
  sop:{a:[['IA1-T25',T('Línea continua · Soporte y onboarding','Ongoing line · Support and onboarding'),'In Progress','2026-12-31']],b:0,c:T('2 peticiones atendidas el 2 dic (área de Finanzas).','2 requests handled on 2 Dec (Finance area).')},
  met:{a:[['IA1-T8',T('Gestión · Definición del método del Lab','Management · Defining the Lab method'),'In Progress','2026-12-31']],b:3},
  fin:{a:[['IA1-T7',T('Plan de acción Finanzas','Finance action plan'),'In Review','2026-12-04'],['IA1-T9',T('Brief · Statements','Brief · Statements'),'In Review','2026-12-04'],['IA1-T10',T('Brief · Conciliaciones','Brief · Reconciliations'),'In Review','2026-12-04']],b:0},
  her:{z:HERZ}, coe:{z:HERZ}
};
var ZCOL = {'In Progress':'#5fc8f2','In Review':'#98ca3c','Planned':'#fbc11e','Requests':'#ff7bd7','Stuck':'#f56b62'};

var BACK = [
  [T('Claude News','Claude News'),[[T('Foro quincenal · preparar y llevar ideas','Fortnightly forum · prepare and bring ideas'),'IA1-T2'],[T('Brief · Claude News','Brief · Claude News'),'IA1-T12'],[T('Brief · Destacados por empresa','Brief · Highlights per company'),'IA1-T19'],[T('Versión Destacados para cada empresa del grupo','Highlights version for each group company'),'IA1-T20']]],
  [T('Knowledge Graph','Knowledge Graph'),[[T('Brief · Knowledge Graph, a aprobar por dirección del Lab','Brief · Knowledge Graph, to be approved by Lab management'),'IA1-T16']]],
  [T('Gobernanza de Claude','Claude Governance'),[[T('Procedimiento de solicitud y aprobación de conectores en Claude','Request and approval procedure for connectors in Claude'),'IA1-T5']]],
  [T('Web Lab','Web Lab'),[[T('Brief · Web Lab','Brief · Web Lab'),'IA1-T14'],[T('Automatizar cronograma desde Zoho','Automate the timeline from Zoho'),'IA1-T21']]],
  [T('DERS/DERCAS','DERS/DERCAS'),[[T('Brief · DERS/DERCAS plugin','Brief · DERS/DERCAS plugin'),'IA1-T11']]],
  [T('Método del Lab','Lab method'),[[T('Automatizar alertas y notificaciones','Automate alerts and notifications'),'IA1-T22'],[T('Adaptar Confluence de Jira a Zoho Projects','Adapt Confluence from Jira to Zoho Projects'),'IA1-T23'],[T('Crear la skill zoho-project-tasks','Create the zoho-project-tasks skill'),'IA1-T24']]]
];

/* Pending decisions: [line, what is missing, who decides, deadline, blocked?] */
var NEED = [
  [T('HER','HER'),T('Paso a MVP y expansión al resto del grupo: falta la presentación al grupo.','Move to MVP and expansion to the rest of the group: the presentation to the group is pending.'),R.grp,T('Bloqueado desde el 18 sept','Blocked since 18 Sept'),1],
  [T('DERS/DERCAS','DERS/DERCAS'),T('El piloto con los consultores no avanza desde la entrega del plugin (19 nov). Escalado al sponsor.','The pilot with the consultants has not moved since the plugin was delivered (19 Nov). Escalated to the sponsor.'),R.grp,T('Bloqueado desde el 2 dic','Blocked since 2 Dec'),1],
  [T('Finanzas con Cowork','Finance with Cowork'),T('Plan de acción y briefs de statements y conciliaciones, en revisión por el PMO del Lab.','Action plan and briefs for statements and reconciliations, in review by the Lab PMO.'),R.fin,T('Envío el 4 dic','Sending on 4 Dec'),0],
  [T('Gobernanza de Claude','Claude Governance'),T('Brief enviado para aprobación; si no hay respuesta, recordatorio el 9 dic y aprobado el 11 dic.','Brief sent for approval; if there is no answer, reminder on 9 Dec and approved on 11 Dec.'),R.lab,T('Hasta el 9 dic','Until 9 Dec'),0],
  [T('Knowledge Graph','Knowledge Graph'),T('Brief pendiente de redactar y aprobar; sponsor por confirmar.','Brief still to be written and approved; sponsor to be confirmed.'),R.lab,T('Antes del 30 dic','Before 30 Dec'),0],
  [T('Web Lab','Web Lab'),T('Falta definir solicitante y sponsor.','Requester and sponsor still to be defined.'),R.lab,T('Sin fecha','No date'),0]
];

var NEXT = [
  ['2026-12-04',T('Envío al sponsor del plan de acción y los briefs de Finanzas','Finance action plan and briefs sent to the sponsor')],
  ['2026-12-09',T('Gobernanza: recordatorio si el brief sigue sin respuesta (aprobado el 11 dic si no responde)','Governance: reminder if the brief is still unanswered (approved on 11 Dec if no answer)')],
  ['2026-12-18',T('Web Lab: cambios a v2 y automatización del cronograma','Web Lab: v2 changes and timeline automation')],
  ['2026-12-30',T('Knowledge Graph: fin de la exploración','Knowledge Graph: end of exploration')],
  ['2026-12-31',T('Revisión mensual de las líneas continuas y del método','Monthly review of ongoing lines and the method')]
];

/* ── helpers ── */
var lang='es', sel='her', U;
function tx(v){return (v && typeof v==='object') ? v[lang] : v}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(s){return new Date(s+'T00:00:00Z').toLocaleDateString(U.loc,{day:'numeric',month:'short',timeZone:'UTC'}).replace('.','')}
function rep(s,o){return s.replace(/\{(\w+)\}/g,function(_,k){return o[k]})}
var months=[]; for(var i=0;i<12;i++){months.push(new Date(Date.UTC(2026,3+i,1)).toISOString().slice(0,10))}
function mlab(s){var t=new Date(s+'T00:00:00Z'),m=t.toLocaleDateString(U.loc,{month:'short',timeZone:'UTC'}).replace('.','');return t.getUTCMonth()===0?m+' '+t.getUTCFullYear():m}

var page=document.getElementById('page');

function render(){
  U = UI[lang];
  var blocked=P.filter(function(p){return p.block}), nB=blocked.length, nE=P.filter(function(p){return p.ext}).length;
  var nBack=BACK.reduce(function(t,b){return t+b[1].length},0);
  var sw=['background:#D5D4D2','background:var(--red)','background:#E9A097','background:#3B4A7A','background:var(--dark)','background:rgba(193,59,47,.1);border:1.5px solid var(--red)','background:#CBD3E6','border:1.5px dashed var(--gray)','background:repeating-linear-gradient(135deg,var(--red) 0 4px,#F1C9C4 4px 8px)','height:6px;background:#7A1610','width:10px;height:10px;transform:rotate(45deg);border:2px solid var(--navy)'];
  var h='<section class="lp-band bg-w"><div class="lp-wrap">';
  h+='<div class="sec-lbl"><span class="d"></span><span>'+esc(U.lbl)+'</span></div>';
  h+='<h1 class="lp-h1">'+esc(U.h1)+'</h1><p class="lp-lede">'+esc(rep(U.lede,{n:P.length,b:nB,names:blocked.map(function(p){return tx(p.n)}).join(U.and),d:NEED.length,k:nBack}))+'</p>';
  h+='<div class="kpis"><div class="kpi"><b>'+P.length+'</b><span>'+esc(U.k[0])+'</span></div><div class="kpi"><b>'+NEED.length+'</b><span>'+esc(U.k[1])+'</span></div><div class="kpi red"><b>'+nB+'</b><span>'+esc(U.k[2])+'</span></div><div class="kpi"><b>'+nE+'</b><span>'+esc(U.k[3])+'</span></div><div class="kpi"><b>'+nBack+'</b><span>'+esc(U.k[4])+'</span></div></div>';
  h+='<h2 class="lp-h2" style="margin-top:56px">'+esc(U.linesH)+'</h2>';
  h+='<div class="legend">'+U.legend.map(function(l,i){return '<span><i class="sw" style="'+sw[i]+'"></i>'+esc(l)+'</span>'}).join('')+'</div>';

  var grid=months.map(function(m){return '<i class="grid-m" style="left:'+pct(m)+'%"></i>'}).join('');
  var g='<div class="g-head"><div></div><div class="months">'+months.map(function(m){return '<span style="left:'+pct(m)+'%">'+esc(mlab(m))+'</span>'}).join('')+'</div></div>';
  var lastG='';
  g+=P.map(function(p){
    var gname=tx(p.grp)||'', gh=(gname && gname!==lastG)?'<div class="g-group"><b>'+esc(gname)+'</b><span></span></div>':''; if(gname) lastG=gname;
    var bars=p.segs.map(function(sg){var l=pct(sg.a),w=Math.max(.6,pct(sg.b)-l),lab=tx(sg.t)||U.st[sg.s];return '<div class="bar s-'+sg.s+(sg.open?' open':'')+'" style="left:'+l+'%;width:'+w+'%" title="'+esc(lab)+': '+esc(fmt(sg.a))+' – '+esc(fmt(sg.b))+'">'+(w>5?esc(lab):'')+'</div>'}).join('');
    var bl=''; if(p.block){var bw=pct(TODAY)-pct(p.block.a); bl='<div class="blk" style="left:calc('+pct(p.block.a)+'% - '+(bw<1?14:0)+'px);width:max('+bw+'%,14px)"></div>';}
    var ms=p.ms.map(function(m){return '<i class="ms" style="left:'+pct(m[0])+'%" title="'+esc(fmt(m[0]))+': '+esc(tx(m[1]))+'"></i>'}).join('');
    return gh+'<div class="g-row'+(p.sub?' sub':'')+'" role="button" tabindex="0" data-k="'+p.k+'" aria-pressed="'+(p.k===sel)+'"><div class="lbl"><b>'+esc(tx(p.n))+'</b><small>'+esc(tx(p.stage))+'</small></div><div class="track">'+grid+bars+bl+ms+'</div></div>';
  }).join('');
  g+='<div style="position:absolute;top:0;bottom:0;right:0;pointer-events:none" id="tl"><i class="today" style="left:'+pct(TODAY)+'%"></i><span class="today-lbl" style="left:'+pct(TODAY)+'%">'+esc(U.today)+'</span></div>';
  h+='<div class="g-scroll"><div class="gantt" id="gantt">'+g+'</div></div>';
  h+='<p class="lp-note">'+esc(U.note).replace('{link}','<a href="../como-trabajamos/#recorrido-estados" style="color:inherit">'+esc(U.noteLink)+'</a>')+'</p>';
  h+='<div class="lp-detail" id="detail" aria-live="polite"></div>';

  h+='<h2 class="lp-h2" style="margin-top:72px">'+esc(U.backH)+'</h2><p class="lp-p">'+esc(U.backP)+'</p>';
  h+='<div class="lp-scroll"><table class="lp-table bkt"><thead><tr>'+U.backTh.map(function(t){return '<th>'+esc(t)+'</th>'}).join('')+'</tr></thead><tbody>';
  BACK.forEach(function(b){b[1].forEach(function(t,i){h+='<tr class="'+(i?'':'first')+'"><td>'+(i?'':esc(tx(b[0])))+'</td><td>'+esc(tx(t[0]))+'</td><td class="cod">'+esc(t[1])+'</td></tr>'})});
  h+='</tbody></table></div></div></section>';

  h+='<section class="lp-band bg-l"><div class="lp-wrap lp-two"><div><h2 class="lp-h2">'+esc(U.nextH)+'</h2><ul class="hitos">'+NEXT.map(function(n){return '<li><time>'+esc(fmt(n[0]))+'</time><span>'+esc(tx(n[1]))+'</span></li>'}).join('')+'</ul></div>';
  h+='<div><h2 class="lp-h2">'+esc(U.needH)+'</h2><div class="need">'+NEED.map(function(n){return '<div class="need-i"><div class="need-top"><b>'+esc(tx(n[0]))+'</b>'+(n[4]?'<span class="tag red">'+esc(tx(n[3]))+'</span>':'<span class="need-d">'+esc(tx(n[3]))+'</span>')+'</div><p>'+esc(tx(n[1]))+'</p><small>'+esc(U.needTh[2])+': '+esc(tx(n[2]))+'</small></div>'}).join('')+'</div></div></div></section>';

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
  var A=ACT[p.k]||{};
  if(A.a) rows+='<dt>'+D.act+'</dt><dd><ul class="act">'+A.a.map(function(t){return '<li><span class="zst" style="background:'+(ZCOL[t[2]]||'#d6dbe3')+'">'+esc(t[2])+'</span> '+esc(tx(t[1]))+' <small>'+esc(t[0])+' · '+(t[3]?esc(U.end)+' '+esc(fmt(t[3])):esc(U.noDate))+'</small></li>'}).join('')+'</ul>'+(A.c?'<p class="lp-note" style="margin:6px 0 0">'+esc(tx(A.c))+'</p>':'')+'</dd><dt>'+D.back+'</dt><dd>'+esc(U.backN(A.b))+'</dd>';
  if(A.z) rows+='<dt>'+D.tasks+'</dt><dd>'+esc(tx(A.z))+'</dd>';
  if(p.ext) rows+='<dt>'+esc(tx(p.ext.lbl))+'</dt><dd>'+esc(rep(U.extTxt,{a:fmt(p.ext.a),b:fmt(p.ext.b),n:days(p.ext.a,p.ext.b)}))+' '+esc(tx(p.ext.why))+'</dd>';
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
