/* Cómo trabajamos — Lab operating model (ES/EN).
   Content is anonymised for the public repo: no personal names, no client or
   group-company names, no links to internal tools. */
(function(){

var C = {
es: {
  lbl: 'Cómo trabajamos',
  h1: 'Cómo trabaja el Lab',
  lede: 'El Lab experimenta rápido y, sobre todo, experimenta. Cada iniciativa tiene brief desde el primer día: deja claro qué fase empieza, quién la patrocina, cuántas horas cuesta a cada parte y cuándo termina. Lo que funciona se gradúa a proyecto y sigue las fases de producto.',
  player: {aria:'Escuchar el resumen', title:'Escucha esta página', desc:'Resumen hablado de unos {m} minutos. Puedes seguir leyendo mientras suena.', play:'▶ Escuchar', pause:'❚❚ Pausa', resume:'▶ Seguir', stop:'Detener', part:'Parte {i} de {n}', paused:'En pausa · parte {i} de {n}', end:'Fin del resumen.', stopped:'Detenido.', nosupport:'Este navegador no permite leer en voz alta.', err:'No se pudo reproducir: '},
  zones: {pre:['Antes de empezar','Sin coste de proyecto'], lab:['Lab · experimentación','Donde pasa la mayor parte del trabajo'], gate:['Gate','Paso a proyecto'], prod:['Proyecto · ciclo de producto','Fases y fichas de documentación']},
  zn: {pre:'Antes de empezar', lab:'Lab · experimentación', gate:'Gate', prod:'Proyecto · ciclo de producto'},
  more:'Ver detalle', viewing:'Viendo detalle',
  dl: {imp:'Qué implica', who:'Quién', ef:'Esfuerzo', out:'Entregable', exit:'Criterio de salida', dec:'Decisión'},
  brief: {b:'Brief', t:'Se abre en la toma de requerimientos y se renueva en cada cierre', tk:['v1 · experimento','v2 · PoC','completo · proyecto','evaluación por fase']},
  routeNote: 'Pulsa cualquier etapa del recorrido para ver qué implica, quién participa, el esfuerzo y su criterio de salida. Los plazos son orientativos y están por validar.',
  S: [
    {k:'exp0',z:'pre',n:'Exploración',s:'Nace en el Lab',ex:'Salida: oportunidades para un sponsor',imp:'El Lab detecta oportunidades por su cuenta: observación, entrevistas, comentarios de pasillo. Sentarse con la gente para ver cómo trabaja y por qué, antes de que exista una petición.',who:'Lab, con los managers de área como sponsors.',ef:'1 h por persona entrevistada, más la síntesis del Lab.',out:'Lista de oportunidades, cada una con problema y posible sponsor.',exit:'Hay al menos una oportunidad que llevar al sponsor.',dec:'Llevarla a la reunión de prioridades o archivarla.'},
    {k:'opo',z:'pre',n:'Oportunidad y brief',s:'Prioridad con el sponsor y brief',ex:'Salida: brief aprobado por el sponsor',imp:'Llega de la exploración o de una petición (de un manager o de un solicitante) y entra siempre con su brief inicial. El sponsor revisa juntas las peticiones de su área y elige cuáles se hacen y en qué orden. El brief de las elegidas se completa con resumen ejecutivo, esfuerzo y recursos (horas, licencias, suscripciones) y el sponsor lo aprueba.',who:'Sponsor, solicitante y Lab.',ef:'Brief inicial, una reunión de prioridades y una de aprobación.',out:'Brief aprobado.',exit:'El sponsor aprueba el brief y las horas comprometidas del Lab y de su equipo.',dec:'Arrancar el experimento, aplazar o rechazar.'},
    {k:'exp',z:'lab',n:'Experimento',s:'Validar la idea',ex:'Salida: hipótesis confirmada',imp:'Validar la idea de la forma más sencilla posible, con herramientas que ya existen: un prompt, un mockup, una prueba manual o un servicio de terceros. Ejemplo: probar los check-ins de voz con una plataforma de agentes de voz externa antes de construir nada propio.',who:'Lab con el usuario clave.',ef:'Orientativo: hasta 2 semanas.',out:'Evidencia a favor o en contra de la hipótesis.',exit:'La hipótesis se confirma con la métrica fijada en el brief.',dec:'Pasar a PoC, pivotar o descartar.'},
    {k:'poc',z:'lab',n:'PoC',s:'Llevarlo a un sistema propio',ex:'Salida: solución propia que funciona',imp:'Llevar lo validado a un sistema propio y específico, con datos y sistemas reales. Ejemplo: pasar de la plataforma externa a nuestro propio RAG; o el plugin de DERS/DERCAS. La solución se diagrama antes de construirla.',who:'Lab; el equipo del sponsor lo prueba.',ef:'Orientativo: hasta 4 semanas.',out:'Solución propia demostrable, criterio técnico medido y coste de operación estimado.',exit:'Demo al sponsor que cumple el criterio técnico.',dec:'Proponer proyecto, ir directo a piloto, iterar o descartar.'},
    {k:'gate',z:'gate',n:'Aprobación del proyecto',s:'Brief completo',ex:'Salida: proyecto aprobado',imp:'El brief se completa: business case detallado, Project Board y RACI, tolerancias, plan de todas las fases y criterios de calidad.',who:'Sponsor. Finanzas y dirección general si se supera el umbral de coste o impacto.',ef:'Preparación del brief completo.',out:'Proyecto aprobado con presupuesto y fases.',exit:'Brief completo aprobado.',dec:'Aprobar, aplazar o rechazar.'},
    {k:'mvp',z:'prod',n:'MVP',s:'Producto con lo mínimo',ex:'Salida: V0 que cumple aceptación',imp:'El producto con el conjunto mínimo de funcionalidades, construido siguiendo las fases de producto con sus fichas de documentación. Todavía no lo usa nadie. El código de la PoC puede reescribirse.',who:'Lab con el Project Board.',ef:'Según el plan del proyecto.',out:'Versión V0 probada contra los criterios de aceptación.',exit:'Testeo superado y criterios de calidad cumplidos.',dec:'Lanzar el piloto o corregir.'},
    {k:'pil',z:'prod',n:'Piloto',s:'Poner en marcha con usuarios',ex:'Salida: criterio de paso de ola',imp:'Poner en marcha el MVP, más lo que necesite el piloto, con un grupo limitado de usuarios reales. Se miden calidad y adopción. No siempre viene después de un MVP: el plugin de DERS/DERCAS pasa de PoC a piloto con los consultores y puede quedarse ahí, en mantenimiento.',who:'Usuarios piloto, Lab y sponsor.',ef:'Orientativo: una ola de 4 a 6 semanas.',out:'Métricas de calidad y uso de la ola.',exit:'Se cumple el criterio de paso de ola. Ejemplo: menos del 10 % de las conversaciones interrumpidas por el agente de voz.',dec:'Siguiente ola, mantener como está, ajustar o parar.'},
    {k:'prd',z:'prod',n:'Producto desplegado',s:'Lanzamiento por olas · Customer Success',ex:'Salida: revisión periódica de valor',imp:'Despliegue al resto de usuarios por olas, con acompañamiento, formación, métricas y mejora continua.',who:'Lab y responsable de producto.',ef:'Recurrente.',out:'Versiones V1.X, métricas de uso y de valor.',exit:'Revisión periódica de valor.',dec:'Seguir, mejorar, extender a otra empresa del grupo o retirar.'}
  ],
  briefSec: {
    h:'El brief se exige desde el principio y se renueva en cada cierre de fase',
    p:'No es un documento que se rellena una vez. Marca dónde empieza cada fase y permite comprobar al final si se cumplió lo comprometido. Cada cierre sigue el mismo ciclo:',
    cycle:[['Evaluar','Horas previstas frente a reales del Lab y del equipo del sponsor. ¿Se cumplió el criterio de salida?'],['Aprender','Lecciones aprendidas de la fase, registradas en el brief.'],['Decidir','Continuar, pivotar, pausar o descartar. La decisión queda en el acta.'],['Planificar la siguiente','Qué implica, horas por persona, recursos (licencias, consultores), plazo máximo y criterio de salida.']],
    refH:'Brief de referencia',
    refP:'El primer brief hecho con este método, en etapa de experimento, es el de los statements mensuales del área de Finanzas. Sirve de ejemplo para los siguientes.'
  },
  entry: {
    h:'Por dónde entran las iniciativas y de qué tipo son',
    chH:'Canales de entrada',
    ch:[['De dirección','Una idea que baja desde arriba, como HER. No se dice que sí directamente: pasa por la reunión de prioridades y el brief.'],['Petición de un área','Un departamento pide algo concreto, como una migración.'],['Comentarios de pasillo','«¿Me ayudas con esto?» sin petición formal. El Lab la convierte en oportunidad con un potencial sponsor.'],['Detectada por el Lab','Sale de la exploración o de observar procesos. El Lab la presenta como propuesta; sin sponsor no arranca.']],
    tyH:'Tipos de iniciativa',
    ty:[['Migración','El mismo trabajo, en otra herramienta.'],['Automatización','El mismo proceso, sin trabajo manual.'],['Optimización','Mejorar cómo se trabaja; exige sentarse a entender el proceso. Ejemplos: el pipeline DERS/DERCAS de consultoría, o que Claude saque las tareas del correo en vez de copiarlas a mano.'],['Reinvención','Rediseñar el proceso desde cero. Solo con un sponsor que lo pida.']],
    inno:['Innovación','Crear una capacidad o un producto que no existía, sin un proceso previo que mejorar. Ejemplo: HER, la inteligencia operacional por voz.']
  },
  lessons: {
    h:'Lecciones aprendidas',
    p:'Lo que nos ha enseñado la experiencia hasta ahora y de dónde salen estas reglas.',
    L:[
      ['Sin brief ni trazabilidad no hay coste-beneficio','Sin un brief que estime el esfuerzo y sin registrar lo que ha llevado cada tarea, es imposible saber el coste-beneficio de una implementación.','En el método: brief desde el primer día, horas imputadas por tarea y evaluación de previsto frente a real en cada cierre.'],
      ['Sin horas propias, el Lab espera','Sin un stock de horas asignado al Lab para actuar de forma proactiva, los proyectos se atascan esperando la respuesta de los managers o la asignación de recursos.','En el método: 30 horas semanales del Lab, horas del sponsor comprometidas por escrito y silencio como aprobación.'],
      ['Sin fronteras claras, se retrocede','Sin fronteras precisas entre experimento, PoC, MVP, piloto y despliegue, la configuración de recursos provoca regresiones y obliga a volver atrás en el desarrollo: el principio de tierra quemada. Ejemplos: migrar infraestructura entre empresas, contratar servicios o suscripciones antes de tiempo.','En el método: cada etapa con criterio de salida, y nada de infraestructura ni suscripciones definitivas hasta la aprobación del proyecto.'],
      ['Un proveedor crítico sin alternativa frena el producto','Cuando una pieza clave falla, como el agente de voz que corta, interrumpe o no responde, buscar alternativas con el piloto en marcha cuesta mucho más.','En el método: el PoC valida también la dependencia principal y deja identificada una alternativa.'],
      ['Lo que funciona en pequeño falla al escalar','Límites como el número de resultados que recupera el RAG, las llamadas simultáneas o resumir lo que reportan más de 60 personas solo aparecen al crecer.','En el método: el criterio de paso de ola incluye pruebas de volumen antes de ampliar usuarios.'],
      ['Sin medir el punto de partida no hay beneficio demostrable','Si no se mide cómo funciona hoy un proceso antes de tocarlo, después no hay con qué comparar el resultado.','En el método: el experimento registra la línea base de la métrica del brief antes de empezar.'],
      ['Los accesos tardan más que el desarrollo','Permisos, entornos y cuentas bloquean más que el código. Ejemplos: una migración de entorno parada a la espera de accesos, o permisos limitados en Teams para quien viene de fuera.','En el método: los accesos necesarios se piden al aprobar el brief, no cuando hacen falta.']
    ]
  },
  rules: {
    h:'Bases y condiciones del Lab',
    p:'Las reglas que se publican y se aceptan al aprobar un brief. Las cifras marcadas son propuestas por validar.',
    R:[
      ['Sin brief no hay trabajo','Solo la exploración puede hacerse sin brief. Un experimento ya lo necesita.'],
      ['Toda iniciativa tiene sponsor','Alguien con autoridad, influencia e interés real en el resultado: normalmente dirección o el director del área. Puede delegar las reuniones, pero la aprobación es suya. El solicitante pide; el sponsor decide. Sin sponsor, una propuesta no arranca.'],
      ['Brief desde la entrada, prioridad del sponsor','Toda petición entra con su brief inicial. El sponsor revisa juntas las de su área y decide cuáles se hacen y en qué orden; el brief de las elegidas se completa y vuelve al sponsor para su aprobación.'],
      ['Horas comprometidas por las dos partes','El Lab trabaja con un stock de 30 horas semanales, acordado con dirección. El sponsor compromete horas por persona de su equipo (ejemplo: 5 h de una persona, 3 h de otra), acordadas con su manager antes de empezar.'],
      ['El silencio cuenta como aprobación','Si el sponsor no responde a una aprobación en {m:5 días hábiles} tras un recordatorio, se da por aprobada y se registra. Así ningún proyecto se bloquea.'],
      ['Sin dedicación, se pausa','Si el equipo del sponsor no dedica las horas comprometidas, se avisa una vez. Si sigue igual, la iniciativa se pausa y el Lab reasigna su capacidad hasta que haya disponibilidad.'],
      ['Si cambia el alcance, vuelta al brief','Un cambio de tecnología o de enfoque (como pasar DERS/DERCAS de una app a un plugin de Claude Cowork) se avisa y vuelve a oportunidad y brief. Se decide con el sponsor si se sigue o se abre otra iniciativa aprovechando lo hecho.'],
      ['Mismas fases y criterios para todo','Como una factoría: todas las iniciativas recorren las mismas etapas. Ninguna fase es infinita; cada una tiene plazo máximo y criterio de salida.'],
      ['Desviación, se decide antes de seguir','Si las horas reales superan la tolerancia del brief ({m:20 %}), se para y se decide con el sponsor.'],
      ['Cada cierre deja rastro','Evaluación de la fase y lecciones aprendidas en el brief; decisiones en el acta.'],
      ['Proyectos propios con horas reservadas','El Lab solo inicia proyectos propios con horas apartadas para ello dentro de su stock.'],
      ['Enseñar forma parte de entregar','El Lab forma a las personas para que usen y aprovechen lo que se les entrega.']
    ]
  },
  prio: {
    h:'Priorización del backlog',
    L:[
      ['Capacidad reservada por carril','{m:70 %} del stock de horas para eficiencia (migración, automatización, optimización, reinvención) y {m:30 %} para innovación.'],
      ['Eficiencia','beneficio medible (horas ahorradas, errores evitados, coste reducido) frente a horas totales del Lab y del equipo del sponsor.'],
      ['Innovación','se puntúa de 1 a 5 en tres ejes. Encaje estratégico con dirección y roadmap. Tamaño de la oportunidad: capacidad nueva, empresas del grupo a las que llega, posible venta. Reutilización en varias empresas.'],
      ['Beneficio de una innovación','cada brief define su propio indicador. Ejemplo para HER: porcentaje de check-ins completados y consultas semanales de los managers.'],
      ['Límite por capacidad','el Lab dispone de 30 horas semanales, repartidas entre las iniciativas abiertas según las horas comprometidas en sus briefs. Una iniciativa nueva solo se abre si sus horas caben en lo que queda libre.'],
      ['Revisión','{m:quincenal} con dirección del Lab.']
    ],
    toolsH:'Dónde vive cada cosa',
    T:[
      ['Zoho Projects','Fuente de verdad de la planificación: un proyecto del departamento y una lista de tareas por iniciativa, con fechas, dependencias, criterios de aceptación y comentarios. De aquí se alimenta el cronograma.'],
      ['Confluence','Documentación: brief, fichas por fase, actas y lecciones, según las convenciones de nomenclatura (Acta - AAAA-MM-DD - Tema). Se mantiene al día con cada cambio.'],
      ['Jira','Tareas en tablero kanban.'],
      ['GitLab','Issues y especificaciones técnicas.'],
      ['Diagramas','Lucid o Claude Design para diagramar la solución antes de diseño y arquitectura.']
    ]
  },
  rhythm: {
    h:'Ritmo del Lab',
    R:[
      ['Foro quincenal','Una hora cada 15 días con el equipo y las personas interesadas del grupo. Abre con 15 minutos de novedades de Claude (qué sirve, qué no y qué es peligroso), apoyados en Claude News, y cierra con aplicaciones concretas para el grupo. Después, cada uno comparte lo que ha probado.'],
      ['Revisión de prioridades','Cada 15 días con dirección del Lab: backlog, capacidad libre de las 30 horas semanales e iniciativas que esperan sponsor.'],
      ['Comité estratégico','La dirección del grupo fija las líneas de trabajo y los objetivos del departamento. Es el nivel estratégico; el método de esta página es el operativo.']
    ]
  },
  speech: [
    'Cómo trabaja el Lab.',
    'El Lab experimenta rápido y, sobre todo, experimenta. La idea central es esta: cada iniciativa tiene un brief desde el primer día, y lo que funciona se gradúa a proyecto, donde sigue las fases de producto que ya teníamos definidas.',
    'El recorrido completo tiene ocho etapas, en cuatro zonas.',
    'Primera zona: antes de empezar. Las iniciativas nacen de dos formas: del propio Lab, con la exploración, que es observar, entrevistar y escuchar los comentarios de pasillo; o de una petición de un manager o de un solicitante. En los dos casos se llevan al sponsor, que es quien tiene autoridad e interés real en el resultado, normalmente el director del área. Toda petición entra con su brief inicial. El sponsor revisa juntas las de su área y elige cuáles se hacen y en qué orden. El brief de las elegidas se completa con su esfuerzo y sus recursos, y el sponsor lo aprueba.',
    'Segunda zona, el corazón del Lab: la experimentación. Primero, el experimento: se valida la idea de la forma más sencilla posible, con herramientas que ya existen, como un prompt o un servicio de terceros, en unas dos semanas. Si funciona, pasamos a la prueba de concepto: llevarlo a un sistema propio, como pasar de una plataforma externa a nuestro propio RAG, en unas cuatro semanas, y estimar cuánto costaría operarlo.',
    'Tercera zona: el gate de paso a proyecto. Aquí el brief se completa con el business case, el Project Board, las tolerancias, el plan de fases y los criterios de calidad. Lo aprueba el sponsor, y Finanzas y la dirección general si se supera el umbral de coste o impacto.',
    'Cuarta zona: el proyecto. El MVP es el producto con las funcionalidades mínimas, construido con las fases de producto. El piloto es ponerlo en marcha con un grupo limitado de usuarios, con un criterio claro para pasar de ola. El orden no siempre es lineal: el plugin de DERS y DERCAS pasa de prueba de concepto a piloto con los consultores, y puede quedarse ahí. Y por último, el producto desplegado por olas, con Customer Success. Si en cualquier momento cambia el alcance o la tecnología, se vuelve al brief y se decide con el sponsor.',
    'Ahora, el brief. Se exige desde el principio porque marca dónde empieza cada fase, qué implica, quién la patrocina y cuántas horas necesita. En cada cierre de fase se repite el mismo ciclo: evaluar las horas previstas frente a las reales y si se cumplió el criterio de salida; registrar las lecciones aprendidas; decidir si se continúa, se pivota, se pausa o se descarta; y planificar la siguiente fase con su esfuerzo, sus recursos, su plazo y su criterio de salida. En el experimento el brief es corto; se completa del todo al pasar a proyecto.',
    'Las iniciativas entran por cuatro canales: de dirección, como HER; por petición de un área, como una migración; por comentarios de pasillo; o detectadas por el propio Lab. Y pueden ser de cinco tipos: migración, automatización, optimización, reinvención o innovación, que es crear algo que no existía, como HER.',
    'Varias lecciones aprendidas explican estas reglas. Sin un brief que estime el esfuerzo y sin registrar lo que lleva cada tarea, es imposible saber el coste-beneficio. Sin un stock de horas propio, los proyectos se atascan esperando a los managers. Y sin fronteras claras entre experimento, prueba de concepto, MVP, piloto y despliegue, configuramos recursos antes de tiempo y acabamos volviendo atrás, como al migrar infraestructura entre empresas o contratar servicios demasiado pronto. A estas se suman otras cuatro: un proveedor crítico necesita una alternativa validada en la prueba de concepto; lo que funciona en pequeño puede fallar al escalar, así que cada ola incluye pruebas de volumen; sin medir el punto de partida no se puede demostrar el beneficio; y los accesos se piden al aprobar el brief, porque suelen tardar más que el desarrollo.',
    'Las bases y condiciones del Lab, en resumen. Sin brief no hay trabajo. Toda iniciativa tiene un sponsor que puede comprometer horas de su equipo. El Lab trabaja con un stock de treinta horas semanales. Si el sponsor no responde a una aprobación en cinco días hábiles tras un recordatorio, se da por aprobada. Si su equipo no dedica las horas comprometidas, la iniciativa se pausa. Todas las iniciativas siguen las mismas fases, y ninguna fase es infinita. Si las horas reales se desvían más de un veinte por ciento, se decide con el sponsor antes de seguir. Y enseñar a la gente forma parte de entregar.',
    'Para priorizar, proponemos dos carriles con capacidad reservada: eficiencia, que se mide por beneficio frente a horas, e innovación, que se puntúa por encaje estratégico, tamaño de la oportunidad y reutilización, con un indicador de beneficio propio en cada brief. El límite lo marcan las horas: el Lab dispone de treinta horas semanales, repartidas entre las iniciativas abiertas según sus briefs, y una nueva solo se abre si sus horas caben.',
    'Fin del resumen.'
  ]
},

en: {
  lbl: 'How we work',
  h1: 'How the Lab works',
  lede: 'The Lab experiments fast and, above all, it experiments. Every initiative has a brief from day one: it states which phase starts, who sponsors it, how many hours it costs each side and when it ends. What works graduates to a project and follows the product phases.',
  player: {aria:'Listen to the summary', title:'Listen to this page', desc:'A spoken summary of about {m} minutes. You can keep reading while it plays.', play:'▶ Listen', pause:'❚❚ Pause', resume:'▶ Resume', stop:'Stop', part:'Part {i} of {n}', paused:'Paused · part {i} of {n}', end:'End of summary.', stopped:'Stopped.', nosupport:'This browser cannot read aloud.', err:'Could not play: '},
  zones: {pre:['Before starting','No project cost'], lab:['Lab · experimentation','Where most of the work happens'], gate:['Gate','Move to project'], prod:['Project · product cycle','Phases and documentation sheets']},
  zn: {pre:'Before starting', lab:'Lab · experimentation', gate:'Gate', prod:'Project · product cycle'},
  more:'See detail', viewing:'Viewing detail',
  dl: {imp:'What it involves', who:'Who', ef:'Effort', out:'Deliverable', exit:'Exit criterion', dec:'Decision'},
  brief: {b:'Brief', t:'Opened at requirements gathering and renewed at every phase close', tk:['v1 · experiment','v2 · PoC','full · project','per-phase review']},
  routeNote: 'Click any stage of the route to see what it involves, who takes part, the effort and its exit criterion. Timeframes are indicative and still to be validated.',
  S: [
    {k:'exp0',z:'pre',n:'Exploration',s:'Born in the Lab',ex:'Output: opportunities for a sponsor',imp:'The Lab spots opportunities on its own: observation, interviews, corridor conversations. Sitting with people to see how they work and why, before any request exists.',who:'Lab, with area managers as sponsors.',ef:'1 h per person interviewed, plus the Lab\'s synthesis.',out:'List of opportunities, each with a problem and a potential sponsor.',exit:'There is at least one opportunity to take to the sponsor.',dec:'Take it to the priorities meeting or archive it.'},
    {k:'opo',z:'pre',n:'Opportunity and brief',s:'Priority with the sponsor, and brief',ex:'Output: brief approved by the sponsor',imp:'It comes from exploration or from a request (from a manager or a requester) and always enters with its initial brief. The sponsor reviews the requests from their area together and chooses which go ahead and in what order. The brief of the chosen ones is completed with an executive summary, effort and resources (hours, licences, subscriptions) and the sponsor approves it.',who:'Sponsor, requester and Lab.',ef:'Initial brief, one priorities meeting and one approval meeting.',out:'Approved brief.',exit:'The sponsor approves the brief and the hours committed by the Lab and their team.',dec:'Start the experiment, postpone or reject.'},
    {k:'exp',z:'lab',n:'Experiment',s:'Validate the idea',ex:'Output: hypothesis confirmed',imp:'Validate the idea in the simplest possible way, with tools that already exist: a prompt, a mockup, a manual test or a third-party service. Example: testing voice check-ins with an external voice-agent platform before building anything of our own.',who:'Lab with the key user.',ef:'Indicative: up to 2 weeks.',out:'Evidence for or against the hypothesis.',exit:'The hypothesis is confirmed with the metric set in the brief.',dec:'Move to PoC, pivot or discard.'},
    {k:'poc',z:'lab',n:'PoC',s:'Bring it into our own system',ex:'Output: our own working solution',imp:'Take what was validated into our own, specific system, with real data and systems. Example: moving from the external platform to our own RAG; or the DERS/DERCAS plugin. The solution is diagrammed before it is built.',who:'Lab; the sponsor\'s team tests it.',ef:'Indicative: up to 4 weeks.',out:'Demonstrable in-house solution, measured technical criterion and estimated running cost.',exit:'Demo to the sponsor that meets the technical criterion.',dec:'Propose a project, go straight to pilot, iterate or discard.'},
    {k:'gate',z:'gate',n:'Project approval',s:'Full brief',ex:'Output: project approved',imp:'The brief is completed: detailed business case, Project Board and RACI, tolerances, plan for all phases and quality criteria.',who:'Sponsor. Finance and executive management if the cost or impact threshold is exceeded.',ef:'Preparing the full brief.',out:'Project approved with budget and phases.',exit:'Full brief approved.',dec:'Approve, postpone or reject.'},
    {k:'mvp',z:'prod',n:'MVP',s:'Product with the minimum',ex:'Output: V0 that passes acceptance',imp:'The product with the minimum set of features, built following the product phases with their documentation sheets. Nobody uses it yet. The PoC code may be rewritten.',who:'Lab with the Project Board.',ef:'According to the project plan.',out:'V0 version tested against the acceptance criteria.',exit:'Testing passed and quality criteria met.',dec:'Launch the pilot or fix.'},
    {k:'pil',z:'prod',n:'Pilot',s:'Go live with users',ex:'Output: wave-progression criterion',imp:'Put the MVP live, plus whatever the pilot needs, with a limited group of real users. Quality and adoption are measured. It does not always come after an MVP: the DERS/DERCAS plugin goes from PoC to pilot with the consultants and may stay there, in maintenance.',who:'Pilot users, Lab and sponsor.',ef:'Indicative: one wave of 4 to 6 weeks.',out:'Quality and usage metrics for the wave.',exit:'The wave-progression criterion is met. Example: fewer than 10% of conversations interrupted by the voice agent.',dec:'Next wave, keep as is, adjust or stop.'},
    {k:'prd',z:'prod',n:'Deployed product',s:'Rollout in waves · Customer Success',ex:'Output: periodic value review',imp:'Rollout to the remaining users in waves, with support, training, metrics and continuous improvement.',who:'Lab and product owner.',ef:'Recurring.',out:'V1.X versions, usage and value metrics.',exit:'Periodic value review.',dec:'Continue, improve, extend to another group company or retire.'}
  ],
  briefSec: {
    h:'The brief is required from the start and renewed at every phase close',
    p:'It is not a document you fill in once. It marks where each phase starts and lets us check at the end whether commitments were met. Every close follows the same cycle:',
    cycle:[['Evaluate','Planned versus actual hours for the Lab and the sponsor\'s team. Was the exit criterion met?'],['Learn','Lessons learned in the phase, recorded in the brief.'],['Decide','Continue, pivot, pause or discard. The decision goes in the minutes.'],['Plan the next one','What it involves, hours per person, resources (licences, consultants), maximum timeframe and exit criterion.']],
    refH:'Reference brief',
    refP:'The first brief written with this method, at experiment stage, covers the Finance area\'s monthly statements. It serves as an example for the next ones.'
  },
  entry: {
    h:'Where initiatives come from and what kind they are',
    chH:'Entry channels',
    ch:[['From management','An idea that comes from the top, like HER. It is not accepted straight away: it goes through the priorities meeting and the brief.'],['Request from an area','A department asks for something specific, such as a migration.'],['Corridor conversations','"Can you help me with this?" without a formal request. The Lab turns it into an opportunity with a potential sponsor.'],['Spotted by the Lab','It comes out of exploration or from observing processes. The Lab presents it as a proposal; without a sponsor it does not start.']],
    tyH:'Types of initiative',
    ty:[['Migration','The same work, in another tool.'],['Automation','The same process, without manual work.'],['Optimisation','Improving how work is done; it requires sitting down to understand the process. Examples: the DERS/DERCAS consulting pipeline, or Claude extracting tasks from email instead of copying them by hand.'],['Reinvention','Redesigning the process from scratch. Only with a sponsor who asks for it.']],
    inno:['Innovation','Creating a capability or a product that did not exist, with no previous process to improve. Example: HER, voice-based operational intelligence.']
  },
  lessons: {
    h:'Lessons learned',
    p:'What experience has taught us so far, and where these rules come from.',
    L:[
      ['No brief or traceability, no cost-benefit','Without a brief that estimates the effort and without recording what each task took, it is impossible to know the cost-benefit of an implementation.','In the method: brief from day one, hours logged per task, and planned versus actual reviewed at every close.'],
      ['Without its own hours, the Lab waits','Without a stock of hours assigned to the Lab to act proactively, projects get stuck waiting for managers to reply or for resources to be assigned.','In the method: 30 Lab hours a week, sponsor hours committed in writing, and silence counts as approval.'],
      ['Without clear boundaries, you go backwards','Without precise boundaries between experiment, PoC, MVP, pilot and rollout, setting up resources causes regressions and forces development back: the scorched-earth principle. Examples: migrating infrastructure between companies, contracting services or subscriptions too early.','In the method: every stage has an exit criterion, and no definitive infrastructure or subscriptions until the project is approved.'],
      ['A critical supplier with no alternative stalls the product','When a key piece fails, like a voice agent that cuts off, interrupts or does not answer, looking for alternatives with the pilot running costs far more.','In the method: the PoC also validates the main dependency and identifies an alternative.'],
      ['What works small fails at scale','Limits such as the number of results the RAG retrieves, concurrent calls, or summarising what more than 60 people report only show up as you grow.','In the method: the wave-progression criterion includes volume tests before adding users.'],
      ['No baseline, no demonstrable benefit','If you do not measure how a process works today before touching it, there is nothing to compare the result with afterwards.','In the method: the experiment records the baseline of the brief\'s metric before starting.'],
      ['Access takes longer than development','Permissions, environments and accounts block more than code does. Examples: an environment migration stalled waiting for access, or limited Teams permissions for people coming from outside.','In the method: the access needed is requested when the brief is approved, not when it is needed.']
    ]
  },
  rules: {
    h:'Lab terms and conditions',
    p:'The rules that are published and accepted when a brief is approved. Highlighted figures are proposals still to be validated.',
    R:[
      ['No brief, no work','Only exploration can be done without a brief. An experiment already needs one.'],
      ['Every initiative has a sponsor','Someone with authority, influence and a real interest in the outcome: usually management or the head of the area. They can delegate meetings, but approval is theirs. The requester asks; the sponsor decides. Without a sponsor, a proposal does not start.'],
      ['Brief on entry, sponsor sets priority','Every request enters with its initial brief. The sponsor reviews those from their area together and decides which go ahead and in what order; the brief of the chosen ones is completed and goes back to the sponsor for approval.'],
      ['Hours committed by both sides','The Lab works with a stock of 30 hours a week, agreed with management. The sponsor commits hours per person on their team (example: 5 h from one person, 3 h from another), agreed with their manager before starting.'],
      ['Silence counts as approval','If the sponsor does not answer an approval within {m:5 working days} after a reminder, it is considered approved and recorded. That way no project gets blocked.'],
      ['No dedication, it pauses','If the sponsor\'s team does not put in the committed hours, they are warned once. If nothing changes, the initiative is paused and the Lab reassigns its capacity until there is availability.'],
      ['Scope changes go back to the brief','A change of technology or approach (such as moving DERS/DERCAS from an app to a Claude Cowork plugin) is flagged and goes back to opportunity and brief. It is decided with the sponsor whether to continue or open another initiative reusing what was done.'],
      ['Same phases and criteria for everything','Like a factory: every initiative goes through the same stages. No phase is endless; each has a maximum timeframe and an exit criterion.'],
      ['Deviation is decided before continuing','If actual hours exceed the brief\'s tolerance ({m:20%}), work stops and it is decided with the sponsor.'],
      ['Every close leaves a trail','Phase evaluation and lessons learned in the brief; decisions in the minutes.'],
      ['Own projects with reserved hours','The Lab only starts its own projects with hours set aside for them within its stock.'],
      ['Teaching is part of delivering','The Lab trains people so they can use and make the most of what they are given.']
    ]
  },
  prio: {
    h:'Backlog prioritisation',
    L:[
      ['Capacity reserved per lane','{m:70%} of the hour stock for efficiency (migration, automation, optimisation, reinvention) and {m:30%} for innovation.'],
      ['Efficiency','measurable benefit (hours saved, errors avoided, cost reduced) versus total hours from the Lab and the sponsor\'s team.'],
      ['Innovation','scored from 1 to 5 on three axes. Strategic fit with management and the roadmap. Size of the opportunity: new capability, group companies it reaches, possible sale. Reuse across several companies.'],
      ['Benefit of an innovation','each brief defines its own indicator. Example for HER: percentage of check-ins completed and weekly queries from managers.'],
      ['Capacity limit','the Lab has 30 hours a week, split among open initiatives according to the hours committed in their briefs. A new initiative only opens if its hours fit in what is left.'],
      ['Review','{m:fortnightly} with Lab management.']
    ],
    toolsH:'Where everything lives',
    T:[
      ['Zoho Projects','Source of truth for planning: one department project and one task list per initiative, with dates, dependencies, acceptance criteria and comments. The timeline is fed from here.'],
      ['Confluence','Documentation: brief, phase sheets, minutes and lessons, following the naming conventions (Acta - YYYY-MM-DD - Topic). Kept up to date with every change.'],
      ['Jira','Tasks on a kanban board.'],
      ['GitLab','Issues and technical specifications.'],
      ['Diagrams','Lucid or Claude Design to diagram the solution before design and architecture.']
    ]
  },
  rhythm: {
    h:'Lab rhythm',
    R:[
      ['Fortnightly forum','One hour every 15 days with the team and interested people from the group. It opens with 15 minutes of Claude news (what is useful, what is not and what is dangerous), supported by Claude News, and closes with concrete applications for the group. Then everyone shares what they have tried.'],
      ['Priorities review','Every 15 days with Lab management: backlog, free capacity out of the 30 weekly hours, and initiatives waiting for a sponsor.'],
      ['Strategy committee','Group management sets the department\'s lines of work and objectives. That is the strategic level; the method on this page is the operational one.']
    ]
  },
  speech: [
    'How the Lab works.',
    'The Lab experiments fast and, above all, it experiments. The central idea is this: every initiative has a brief from day one, and what works graduates to a project, where it follows the product phases we had already defined.',
    'The full route has eight stages, in four zones.',
    'First zone: before starting. Initiatives are born in two ways: from the Lab itself, through exploration, which means observing, interviewing and listening to corridor conversations; or from a request by a manager or a requester. In both cases they are taken to the sponsor, the person with authority and a real interest in the outcome, usually the head of the area. Every request enters with its initial brief. The sponsor reviews those from their area together and chooses which go ahead and in what order. The brief of the chosen ones is completed with its effort and resources, and the sponsor approves it.',
    'Second zone, the heart of the Lab: experimentation. First, the experiment: the idea is validated in the simplest possible way, with tools that already exist, such as a prompt or a third-party service, in about two weeks. If it works, we move to the proof of concept: bringing it into our own system, such as moving from an external platform to our own RAG, in about four weeks, and estimating how much it would cost to run.',
    'Third zone: the gate into project. Here the brief is completed with the business case, the Project Board, tolerances, the phase plan and quality criteria. The sponsor approves it, along with Finance and executive management if the cost or impact threshold is exceeded.',
    'Fourth zone: the project. The MVP is the product with the minimum features, built with the product phases. The pilot means putting it live with a limited group of users, with a clear criterion to move to the next wave. The order is not always linear: the DERS and DERCAS plugin goes from proof of concept to pilot with the consultants, and may stay there. And finally, the product rolled out in waves, with Customer Success. If at any point the scope or technology changes, it goes back to the brief and is decided with the sponsor.',
    'Now, the brief. It is required from the start because it marks where each phase starts, what it involves, who sponsors it and how many hours it needs. At every phase close the same cycle repeats: evaluate planned versus actual hours and whether the exit criterion was met; record the lessons learned; decide whether to continue, pivot, pause or discard; and plan the next phase with its effort, resources, timeframe and exit criterion. In the experiment the brief is short; it is completed in full when moving to project.',
    'Initiatives come in through four channels: from management, like HER; from a request by an area, such as a migration; from corridor conversations; or spotted by the Lab itself. And they can be of five types: migration, automation, optimisation, reinvention or innovation, which means creating something that did not exist, like HER.',
    'Several lessons learned explain these rules. Without a brief that estimates the effort and without recording what each task takes, it is impossible to know the cost-benefit. Without its own stock of hours, projects get stuck waiting for managers. And without clear boundaries between experiment, proof of concept, MVP, pilot and rollout, we set up resources too early and end up going backwards, as when migrating infrastructure between companies or contracting services too soon. Four more add to these: a critical supplier needs an alternative validated in the proof of concept; what works small can fail at scale, so every wave includes volume tests; without measuring the starting point the benefit cannot be shown; and access is requested when the brief is approved, because it usually takes longer than development.',
    'The Lab\'s terms and conditions, in short. No brief, no work. Every initiative has a sponsor who can commit hours from their team. The Lab works with a stock of thirty hours a week. If the sponsor does not answer an approval within five working days after a reminder, it is considered approved. If their team does not put in the committed hours, the initiative is paused. All initiatives follow the same phases, and no phase is endless. If actual hours deviate by more than twenty percent, it is decided with the sponsor before continuing. And teaching people is part of delivering.',
    'To prioritise, we propose two lanes with reserved capacity: efficiency, measured as benefit versus hours, and innovation, scored on strategic fit, size of the opportunity and reuse, with its own benefit indicator in each brief. Hours set the limit: the Lab has thirty hours a week, split among open initiatives according to their briefs, and a new one only opens if its hours fit.',
    'End of summary.'
  ]
}
};

/* ── helpers ── */
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mk(s){return esc(s).replace(/\{m:([^}]+)\}/g,'<span class="lp-mark">$1</span>')}
function fmt(s,o){return s.replace('{i}',o.i).replace('{n}',o.n)}

var lang = 'es', sel = 'exp', D;
var page = document.getElementById('page');

function render(){
  D = C[lang];
  var P = D.player;
  var h = '';
  h += '<section class="lp-band bg-w"><div class="lp-wrap">';
  h += '<div class="sec-lbl"><span class="d"></span><span>'+esc(D.lbl)+'</span></div>';
  h += '<div class="lp-head"><div><h1 class="lp-h1">'+esc(D.h1)+'</h1><p class="lp-lede">'+esc(D.lede)+'</p></div>';
  var mins = Math.max(1, Math.round(D.speech.join(' ').split(/\s+/).length / 150));
  h += '<div class="lp-player" role="group" aria-label="'+esc(P.aria)+'">'+
       '<div class="lp-player-txt"><span class="lp-player-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></span>'+
       '<div><b>'+esc(P.title)+'</b><span>'+esc(P.desc.replace('{m}',mins))+'</span></div></div>'+
       '<div class="lp-player-ctl"><button class="main" id="ply" type="button">'+esc(P.play)+'</button><button id="stp" type="button">'+esc(P.stop)+'</button><span class="st" id="sts" aria-live="polite"></span></div></div></div>';
  h += '<div class="route" id="route">';
  ['pre','lab','gate','prod'].forEach(function(z){h += '<div class="zone z-'+z+'">'+esc(D.zones[z][0])+'<small>'+esc(D.zones[z][1])+'</small></div>'});
  D.S.forEach(function(s){h += '<button type="button" class="st-card '+s.z+'" data-k="'+s.k+'" id="s-'+s.k+'" aria-pressed="false"><b>'+esc(s.n)+'</b><span class="sub">'+esc(s.s)+'</span><span class="ex">'+esc(s.ex)+'</span><span class="more"></span></button>'});
  h += '<div class="brief-strip"><b>'+esc(D.brief.b)+'</b>'+esc(D.brief.t)+'<div class="tk">'+D.brief.tk.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div></div>';
  h += '</div><div class="lp-detail" id="detail" aria-live="polite"></div><p class="lp-note" id="route-note">'+esc(D.routeNote)+'</p>';
  h += '</div></section>';

  var B = D.briefSec;
  h += '<section class="lp-band bg-l"><div class="lp-wrap"><h2 class="lp-h2">'+esc(B.h)+'</h2><p class="lp-p">'+esc(B.p)+'</p><ol class="cycle">';
  B.cycle.forEach(function(c,i){h += '<li class="'+(i>1?'r':'')+'"><h3 class="lp-h3">'+esc(c[0])+'</h3><span>'+esc(c[1])+'</span></li>'});
  h += '</ol><div class="ref"><h3 class="lp-h3">'+esc(B.refH)+'</h3><p>'+esc(B.refP)+'</p></div></div></section>';

  var E = D.entry;
  h += '<section class="lp-band bg-w"><div class="lp-wrap"><h2 class="lp-h2">'+esc(E.h)+'</h2><div class="lp-two"><div><h3 class="lp-h3">'+esc(E.chH)+'</h3><div class="cards">';
  E.ch.forEach(function(c){h += '<div class="card"><h3 class="lp-h3">'+esc(c[0])+'</h3><p>'+esc(c[1])+'</p></div>'});
  h += '</div></div><div><h3 class="lp-h3">'+esc(E.tyH)+'</h3><div class="cards">';
  E.ty.forEach(function(c){h += '<div class="card"><h3 class="lp-h3">'+esc(c[0])+'</h3><p>'+esc(c[1])+'</p></div>'});
  h += '<div class="card hl"><h3 class="lp-h3">'+esc(E.inno[0])+'</h3><p>'+esc(E.inno[1])+'</p></div></div></div></div></div></section>';

  var L = D.lessons;
  h += '<section class="lp-band bg-w" style="padding-top:0"><div class="lp-wrap"><h2 class="lp-h2">'+esc(L.h)+'</h2><p class="lp-p">'+esc(L.p)+'</p><div class="lessons">';
  L.L.forEach(function(l){h += '<div class="lesson"><h3 class="lp-h3">'+esc(l[0])+'</h3><p>'+esc(l[1])+'</p><p class="fix">'+esc(l[2])+'</p></div>'});
  h += '</div></div></section>';

  var R = D.rules;
  h += '<section class="lp-band bg-l"><div class="lp-wrap"><h2 class="lp-h2">'+esc(R.h)+'</h2><p class="lp-p">'+esc(R.p)+'</p><ul class="rules">';
  R.R.forEach(function(r){h += '<li><b>'+esc(r[0])+'</b><span>'+mk(r[1])+'</span></li>'});
  h += '</ul></div></section>';

  var Pr = D.prio;
  h += '<section class="lp-band bg-w"><div class="lp-wrap lp-two"><div><h2 class="lp-h2">'+esc(Pr.h)+'</h2><ul class="open">';
  Pr.L.forEach(function(l){h += '<li><b>'+esc(l[0])+'</b>: '+mk(l[1])+'</li>'});
  h += '</ul></div><div><h2 class="lp-h2">'+esc(Pr.toolsH)+'</h2><div class="tools">';
  Pr.T.forEach(function(t){h += '<div><b>'+esc(t[0])+'</b>'+esc(t[1])+'</div>'});
  h += '</div></div></div></section>';

  var Ry = D.rhythm;
  h += '<section class="lp-band bg-l"><div class="lp-wrap"><h2 class="lp-h2">'+esc(Ry.h)+'</h2><div class="cards c3">';
  Ry.R.forEach(function(r){h += '<div class="card" style="background:var(--white)"><h3 class="lp-h3">'+esc(r[0])+'</h3><p>'+esc(r[1])+'</p></div>'});
  h += '</div></div></section>';

  page.innerHTML = h;
  document.getElementById('route').addEventListener('click',function(e){
    var b = e.target.closest('.st-card'); if(!b) return;
    sel = b.dataset.k; show();
    document.getElementById('detail').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
  show();
  initPlayer();
}

/* ── stage detail; on narrow screens it sits under the selected card ── */
var mq = window.matchMedia('(max-width:820px)');
function show(){
  var s = D.S.filter(function(x){return x.k===sel})[0];
  var det = document.getElementById('detail');
  det.innerHTML = '<div><span class="tag '+(s.z==='lab'?'lab':'')+'">'+esc(D.zn[s.z])+'</span><div class="dt-title">'+esc(s.n)+'</div><p class="lp-note" style="margin-top:0">'+esc(s.s)+'</p></div><dl>'+
    ['imp','who','ef','out','exit','dec'].map(function(k){return '<dt>'+esc(D.dl[k])+'</dt><dd>'+esc(s[k])+'</dd>'}).join('')+'</dl>';
  document.querySelectorAll('.st-card').forEach(function(b){
    var on = b.dataset.k===sel;
    b.setAttribute('aria-pressed',on);
    b.querySelector('.more').textContent = on?D.viewing:D.more;
  });
  place();
}
function place(){
  var det = document.getElementById('detail'), route = document.getElementById('route');
  if(!det) return;
  if(mq.matches) document.getElementById('s-'+sel).after(det);
  else if(det.parentNode===route) document.getElementById('route-note').before(det);
}
mq.addEventListener('change',place);

/* ── spoken summary (Web Speech API, voices filtered by language) ── */
var sy = window.speechSynthesis, idx=0, run=false, paused=false, voices=[], tok=0;
function stopSpeech(){run=false;paused=false;idx=0;tok++;try{sy&&sy.cancel()}catch(e){}}
function initPlayer(){
  var P = D.player, G = D.speech;
  var ply=document.getElementById('ply'), stp=document.getElementById('stp'), st=document.getElementById('sts');
  var re = lang==='en' ? /^en/i : /^es/i, pref = lang==='en' ? /en-(GB|US)/i : /es-ES/i, voice=null;
  // Pick the best voice for the language automatically (Google/enhanced voices first)
  function loadV(){
    if(!sy) return;
    voices = sy.getVoices().filter(function(v){return re.test(v.lang)});
    var best = voices.findIndex(function(v){return pref.test(v.lang)&&/(premium|enhanced|mejorada|natural|google)/i.test(v.name)});
    var any = voices.findIndex(function(v){return pref.test(v.lang)});
    voice = voices[best>=0?best:any>=0?any:0] || null;
  }
  if(!sy){ply.disabled=true;stp.disabled=true;st.textContent=P.nosupport;return}
  loadV(); sy.onvoiceschanged = loadV;
  function say(){
    if(!run) return;
    if(idx>=G.length){run=false;idx=0;ply.textContent=P.play;st.textContent=P.end;return}
    var t=++tok, u=new SpeechSynthesisUtterance(G[idx]), v=voice;
    if(v){u.voice=v;u.lang=v.lang}else u.lang = lang==='en'?'en-GB':'es-ES';
    u.onend=function(){if(t===tok&&run&&!paused){idx++;say()}};
    u.onerror=function(e){if(e.error!=='interrupted'&&e.error!=='canceled'){run=false;ply.textContent=P.play;st.textContent=P.err+e.error}};
    st.textContent=fmt(P.part,{i:idx+1,n:G.length}); sy.speak(u);
  }
  ply.addEventListener('click',function(){
    try{
      if(!run){run=true;paused=false;tok++;sy.cancel();say();ply.textContent=P.pause}
      else if(!paused){paused=true;sy.pause();ply.textContent=P.resume;st.textContent=fmt(P.paused,{i:idx+1,n:G.length})}
      else{paused=false;sy.resume();ply.textContent=P.pause;if(!sy.speaking)say()}
    }catch(e){st.textContent=P.nosupport}
  });
  stp.addEventListener('click',function(){stopSpeech();ply.textContent=P.play;st.textContent=P.stopped});
}

/* ── hook into the site-wide language switch (i18n.js) ── */
var baseSetLang = window.setLang;
window.setLang = function(l){
  baseSetLang(l);
  if(!C[l]) return;
  if(l!==lang || !D){ stopSpeech(); lang=l; render(); }
};
})();
