import {t as jsxRuntime} from './jsx-runtime-rUtgpg-a.js';
import {O as getReact,i as withRoute} from './components-BPw7i0Mu.js';
import {o as gsap} from './gsap-0lxUgJa2.js';
import {t as Footer} from './Footer-BCcEDLg4.js';
import {products, oferta, whatsapp, email, relay} from './educalab-catalog.js?v=c3c80b15fb8e';
const {jsx:h,jsxs:hs}=jsxRuntime();
const R=getReact();
const CONTACT='/contacto';
const guides=[
 {title:'Enseñar con inteligencia artificial',tag:'Práctica docente',image:'/brand/idea-ensenar-ia.webp',text:'La tecnología aporta cuando parte de una intención pedagógica clara. Antes de elegir una herramienta, defina qué necesita aprender el grupo y qué recursos pueden acompañarlo.',sections:[['Empiece por el objetivo','Formule qué quiere que sus estudiantes comprendan y puedan hacer. Esa intención guía los contenidos, las actividades y los materiales.'],['Prepare y revise','Use las herramientas para organizar la propuesta. Verifique la información, revise las instrucciones y ajuste la complejidad.'],['Acompañe el proceso','Observe la participación, recupere las preguntas y ajuste los siguientes pasos. El criterio docente orienta cada decisión.']]},
 {title:'Ideas que se convierten en materiales',tag:'Creatividad',image:'/brand/idea-materiales.webp',text:'Un buen material ayuda a comprender una idea. Puede empezar con un apunte, una pregunta o un tema y construir una propuesta visual.',sections:[['Ordene lo importante','Elija el mensaje principal y separe el contenido en partes claras.'],['Dé forma visual','LUMA permite explorar la presentación del contenido. Cuide la legibilidad, la jerarquía y la relación entre imágenes y texto.'],['Adapte antes de compartir','Revise los ejemplos, el ritmo y el lenguaje con su grupo en mente.']]},
 {title:'Tecnología con propósito educativo',tag:'Innovación',image:'/brand/idea-tecnologia.webp',text:'Innovar empieza por una necesidad. EducaLabCR junta formación y herramientas para enseñar, crear y organizar el trabajo.',sections:[['Identifique la necesidad','Qué parte del trabajo hay que organizar: el registro del aula, una tesis, una presentación, la atención, las tareas o la preparación para una prueba.'],['Recorra el ecosistema','Sigma Docente, TEKU, LUMA, Relay, la práctica de idoneidad docente y taskOs responden a propósitos distintos.'],['Avance con acompañamiento','La formación se prepara a la medida. Escríbanos y cuéntenos para quién es el curso.']]}
];
const teacherKit=[
 {title:'Registre el aula con Sigma',tag:'Gestión docente',image:'/brand/sigma.webp',text:'Asistencia, reportes de notas y materiales con Lápiz. Hay una demostración pública.',href:'/docentes',action:'Conocer Sigma Docente'},
 {title:'Escriba e investigue con TEKU',tag:'Piloto',image:null,mark:'TE',text:'Piloto para proyectos y tesis, con tutor socrático y editor con fuentes.',href:'/teku',action:'Conocer TEKU'},
 {title:'Prepare presentaciones con LUMA',tag:'Creación visual',image:'/brand/luma.webp',text:'Presentaciones que se convierten en clases guiadas, con voz, subtítulos y cursor sincronizado.',href:'/luma',action:'Conocer LUMA'},
 {title:'Practique la idoneidad docente',tag:'MEP',image:null,mark:'ID',text:'Simulador de las pruebas de idoneidad del MEP, con casos pedagógicos y tutoría de inteligencia artificial.',href:'/idoneidad',action:'Abrir la ficha'},
 {title:'Pida una capacitación a la medida',tag:'Formación docente',image:'/brand/idea-ensenar-ia.webp',text:'EducaLabCR arma cursos y talleres según el docente o la institución. No hay un catálogo cerrado.',href:'/oferta-asincronica',action:'Ver la formación'}
];
const pages={
 productos:{eyebrow:'Ecosistema EducaLabCR',title:'Seis productos. Un propósito.',lead:'Registro docente, investigación, presentaciones, agentes, práctica de idoneidad y tareas. Los seis tienen una entrada pública.',products:true},
 asesoria:{eyebrow:'Conversemos sobre su proyecto',title:'La solución empieza por la necesidad.',lead:'Cuéntenos qué quiere mejorar. Puede revisar los productos, la formación docente o escribir por WhatsApp.',cards:[{title:'Para docentes',text:'Gestión del aula, materiales, investigación y preparación para la idoneidad.',items:['Sigma Docente y su demostración','TEKU, el piloto de tesis','LUMA y la práctica de idoneidad','Oferta formativa'],button:'Ver los productos',href:'/productos'},{title:'Para instituciones y equipos',text:'Tecnología, agentes y organización del trabajo, según el contexto.',items:['Relay para la atención con agentes','taskOs para las tareas del equipo','Formación a la medida para el personal','Sigma para la gestión académica'],button:'Escribir por WhatsApp',href:whatsapp.href}]},
 herramientas:{eyebrow:'Herramientas con propósito',title:'Encuentre el siguiente paso.',lead:'Cada producto responde a una necesidad distinta y tiene una entrada pública.',products:true},
 ecosistema:{eyebrow:'Tecnología, formación e innovación',title:'Un ecosistema conectado.',lead:'EducaLabCR reúne plataformas para la docencia, la investigación, las presentaciones, la atención y la organización del trabajo, junto con formación a la medida.',products:true,steps:[['01','Nombre la necesidad','Registrar el aula, escribir una tesis, preparar una presentación, atender conversaciones, practicar una prueba u organizar tareas.'],['02','Abra el producto','Sigma, TEKU, LUMA, Relay, la práctica de idoneidad y taskOs tienen dirección pública.'],['03','Escríbanos si hace falta','WhatsApp +506 7014 7031 o info@educalabcr.com. La formación se arma a la medida.']]},
 novedades:{eyebrow:'Estado del ecosistema',title:'Lo que está en línea hoy.',lead:'Los seis productos tienen entrada pública. Relay concentra la atención con agentes de inteligencia artificial. Los planes de uso que siguen en borrador no se publican aquí.',products:true},
 guias:{eyebrow:'Ideas para la práctica',title:'Aprender. Crear. Transformar.',lead:'Orientaciones para conectar los objetivos de aprendizaje con las herramientas del ecosistema.',guides:true},
 informacion:{eyebrow:'EducaLabCR',title:'Información de este sitio.',lead:'Este sitio presenta el ecosistema de EducaLabCR. No sustituye la aplicación de cada producto.',paragraphs:[['Sobre el contenido','Las animaciones ilustran formas de trabajo. Las fichas describen lo que está en los repositorios y en las entradas públicas comprobadas el 13 de noviembre de 2026. Los precios de Sigma son los de su demostración. No se publican testimonios ni cupos de planes que no están en la versión publicada.'],['Acceso','Sigma Docente, TEKU, LUMA, Relay, la práctica de idoneidad docente y taskOs enlazan a direcciones que respondieron.'],['Formación','EducaLabCR prepara cursos a la medida para docentes e instituciones. No hay un catálogo cerrado en este sitio.'],['Consultas','WhatsApp +506 7014 7031 y el correo info@educalabcr.com.']]},
 privacidad:{eyebrow:'Información para visitantes',title:'Su información merece claridad.',lead:'Puede leer este sitio sin llenar un formulario aquí. El contacto abre WhatsApp o su correo.',paragraphs:[['Consultas','WhatsApp abre una conversación con el número publicado. El correo info@educalabcr.com abre su aplicación de correo. Lo que escriba se gestiona en ese servicio.'],['Servicios externos','Las demostraciones y paneles de Sigma, TEKU, LUMA, Relay, la práctica de idoneidad y taskOs tienen sus propias condiciones.'],['Este sitio','No pide una cuenta. Algunas demostraciones visuales pueden guardar una preferencia en el navegador. La analítica del sitio de referencia quedó desactivada en esta adaptación.']]},
 contacto:{eyebrow:'EducaLabCR · Costa Rica',title:'Escríbanos.',lead:'Para cursos a la medida, productos, asesoría o un convenio, use el correo o WhatsApp.'},
 oferta:{eyebrow:'Formación docente',title:'Cursos a la medida.',lead:oferta.lead}
};
function arrow(){return h('svg',{'aria-hidden':true,width:18,height:18,viewBox:'0 0 24 24',fill:'none',children:h('path',{d:'M5 12h14m-6-6 6 6-6 6',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'})});}
function button(label,href=CONTACT,external=false){return h('a',{href,className:'brand-button',target:external?'_blank':undefined,rel:external?'noopener noreferrer':undefined,children:hs(R.Fragment,{children:[label,arrow()]})});}
function visual(p){
 if(p.image)return h('a',{href:p.path,className:'brand-product-image',children:h('img',{src:p.image,alt:p.name+' · '+p.kicker,loading:'lazy'})});
 return h('a',{href:p.path,className:'brand-product-image brand-product-mark',style:{background:p.color},children:h('span',{children:p.mark})});
}
function productCards(){return h('div',{className:'brand-product-grid',children:products.map(p=>hs('article',{className:'brand-product-card','data-brand-reveal':true,children:[visual(p),h('p',{className:'brand-eyebrow',children:p.status}),h('h2',{children:p.name}),h('p',{className:'brand-kicker',children:p.kicker}),h('p',{children:p.home}),button('Ver la ficha',p.path)]},p.name))});}
function guideCards(){return h('div',{className:'brand-product-grid',children:guides.map((g,i)=>hs('a',{className:'brand-guide',href:'/guias/'+['ensenar-con-ia','ideas-en-materiales','tecnologia-educativa'][i],'data-brand-reveal':true,children:[h('img',{src:g.image,alt:g.title,loading:'lazy'}),h('p',{className:'brand-eyebrow',children:g.tag}),h('h2',{children:g.title}),h('p',{children:g.text}),h('span',{className:'brand-read',children:'Leer la guía'})]},g.title))});}
function kitVisual(item){
 if(item.image)return h('a',{href:item.href,className:'brand-product-image',children:h('img',{src:item.image,alt:item.title,loading:'lazy'})});
 return h('a',{href:item.href,className:'brand-product-image brand-product-mark',children:h('span',{children:item.mark})});
}
function tekuFigure(src,alt,caption,height=707,featured=false){return h('figure',{className:'teku-figure'+(featured?' teku-hero-figure':''),children:[h('img',{src,alt,width:1280,height,loading:featured?'eager':'lazy',decoding:'async'}),h('figcaption',{children:caption})]});}
function tekuPage(p){
 const pilot=p.links.find(link=>link.external)||p.links[0];
 return hs(R.Fragment,{children:[
  hs('header',{className:'teku-hero','data-brand-reveal':true,children:[
   hs('div',{className:'teku-hero-copy',children:[
    h('p',{className:'brand-eyebrow',children:'Piloto público · Investigación académica'}),
    h('h1',{children:'Tu investigación avanza paso a paso.'}),
    h('p',{className:'teku-lead',children:'TEKU te acompaña desde la idea inicial hasta la organización de capítulos, fuentes y decisiones. Vos revisás cada propuesta y elegís qué forma parte de tu trabajo.'}),
    hs('div',{className:'teku-actions',children:[button('Abrir el piloto de TEKU',pilot.href,true),h('a',{href:'#recorrido',className:'teku-scroll-link',children:['Ver el recorrido',arrow()]})]}),
    h('p',{className:'teku-hero-note',children:'Para personas que preparan una investigación, un proyecto académico o una tesis.'})
   ]}),
   tekuFigure('/brand/teku-overview.webp','Inicio de TEKU con una investigación de demostración y accesos al recorrido, la biblioteca y el editor.','Vista real del sistema con datos ficticios de demostración.',707,true)
  ]}),
  hs('section',{className:'teku-intro','data-brand-reveal':true,children:[
   h('p',{className:'brand-eyebrow',children:'Cómo te acompaña'}),
   h('h2',{children:'Un espacio para ordenar ideas, fuentes y decisiones.'}),
   h('p',{children:'TEKU organiza la investigación en un recorrido visible. El tutor propone preguntas y opciones; la lectura de las fuentes y las decisiones finales siguen en tus manos.'})
  ]}),
  hs('section',{className:'teku-feature',id:'recorrido','data-brand-reveal':true,children:[
   tekuFigure('/brand/teku-recorrido.webp','Recorrido guiado de TEKU con doce etapas y cinco hitos confirmados en un proyecto ficticio.','Vista real del recorrido guiado en una investigación de demostración.',707),
   hs('div',{className:'teku-feature-copy',children:[
    h('p',{className:'teku-feature-index',children:'01 · RECORRIDO GUIADO'}),
    h('h2',{children:'Doce etapas para dar forma a tu investigación.'}),
    h('p',{children:'Avanzá desde el contexto y la pregunta hasta el marco metodológico y la revisión integral. TEKU muestra qué etapas confirmaste y cuáles requieren trabajo.'}),
    h('p',{className:'teku-feature-note',children:'Cada avance depende de tu revisión y confirmación.'})
   ]})
  ]}),
  hs('section',{className:'teku-feature teku-feature-reverse',id:'tutor','data-brand-reveal':true,children:[
   tekuFigure('/brand/teku-tutor.webp','Conversación de TEKU con el tutor y un borrador de investigación de demostración.','Vista real del tutor y el borrador con contenido ficticio.',662),
   hs('div',{className:'teku-feature-copy',children:[
    h('p',{className:'teku-feature-index',children:'02 · TUTOR DE INVESTIGACIÓN'}),
    h('h2',{children:'Conversá, revisá y decidí qué guardar.'}),
    h('p',{children:'El tutor te ayuda a precisar lo que querés comprender y puede cuestionar una idea o sugerir cómo empezar. Revisá sus propuestas antes de incorporarlas a tu investigación.'}),
    h('p',{className:'teku-feature-note',children:'El tutor propone; vos decidís.'})
   ]})
  ]}),
  hs('section',{className:'teku-feature',id:'fuentes','data-brand-reveal':true,children:[
   tekuFigure('/brand/teku-biblioteca.webp','Biblioteca de TEKU con una búsqueda de referencias en Crossref.','Vista real de búsqueda bibliográfica en el piloto.',707),
   hs('div',{className:'teku-feature-copy',children:[
    h('p',{className:'teku-feature-index',children:'03 · BIBLIOTECA'}),
    h('h2',{children:'Encontrá referencias y revisá su respaldo.'}),
    h('p',{children:'Buscá referencias en Crossref y OpenAlex y conservá las que decidas usar. Los metadatos ayudan a encontrar publicaciones; el texto completo y el respaldo de cada afirmación se revisan por separado.'}),
    h('p',{className:'teku-feature-note',children:'Una referencia encontrada no demuestra por sí sola lo que afirma tu texto.'})
   ]})
  ]}),
  hs('section',{className:'teku-feature teku-feature-reverse',id:'tesis','data-brand-reveal':true,children:[
   tekuFigure('/brand/teku-editor.webp','Editor de capítulos de TEKU con estado de guardado, versiones y panel de fuentes.','Vista real del editor en una investigación de demostración.',632),
   hs('div',{className:'teku-feature-copy',children:[
    h('p',{className:'teku-feature-index',children:'04 · EDITOR DE TESIS'}),
    h('h2',{children:'Escribí por capítulos y conservá tus versiones.'}),
    h('p',{children:'Organizá el manuscrito por capítulos. El editor muestra el estado de guardado y permite volver a versiones anteriores; los cambios también se guardan automáticamente.'}),
    h('p',{className:'teku-feature-note',children:'La propuesta de escritura asistida está marcada como prototipo y requiere tu revisión antes de incorporarse.'})
   ]})
  ]}),
  hs('section',{className:'teku-cta','data-brand-reveal':true,children:[
   h('p',{className:'teku-feature-index',children:'PILOTO PÚBLICO'}),
   h('h2',{children:'Empezá con una pregunta.'}),
   h('p',{children:'Explorá el espacio de investigación de TEKU y conocé el recorrido desde el sistema.'}),
   hs('div',{className:'teku-actions',children:[button('Abrir el piloto de TEKU',pilot.href,true),h('a',{href:'/productos',className:'teku-scroll-link',children:'Ver todos los productos'})]})
  ]}),
  h('p',{className:'brand-back-row',children:h('a',{href:'/productos',className:'brand-back',children:'← Volver a productos'})})
 ]});
}
function productDetail(p){
 if(p.slug==='teku')return tekuPage(p);
 return hs(R.Fragment,{children:[hs('header',{className:'brand-page-intro','data-brand-reveal':true,children:[h('p',{className:'brand-eyebrow',children:p.status+' · '+p.kicker}),h('h1',{children:p.name}),h('p',{children:p.summary})]}),hs('div',{className:'sigma-actions brand-detail-actions','data-brand-reveal':true,children:p.links.map(link=>button(link.label,link.href,link.external))}),hs('section',{className:'brand-reading',children:[hs('section',{'data-brand-reveal':true,children:[h('h2',{children:'Para quién es'}),h('p',{children:p.audience})]}),hs('section',{'data-brand-reveal':true,children:[h('h2',{children:'Qué incluye'}),h('div',{className:'brand-point-list',children:p.points.map(([title,text])=>hs('article',{children:[h('h3',{children:title}),h('p',{children:text})]},title))})]})]}),h('p',{className:'brand-back-row',children:h('a',{href:'/productos',className:'brand-back',children:'← Volver a productos'})})]});
}
function contactPage(){
 return hs(R.Fragment,{children:[hs('header',{className:'brand-page-intro','data-brand-reveal':true,children:[h('p',{className:'brand-eyebrow',children:pages.contacto.eyebrow}),h('h1',{children:pages.contacto.title}),h('p',{children:pages.contacto.lead})]}),h('div',{className:'brand-options',children:[hs('article',{className:'brand-option','data-brand-reveal':true,children:[h('p',{className:'brand-eyebrow',children:'Correo'}),h('h2',{children:email.label}),h('p',{children:'Escríbanos a este correo para cursos, productos o un convenio.'}),button('Escribir un correo',email.href)]}),hs('article',{className:'brand-option','data-brand-reveal':true,children:[h('p',{className:'brand-eyebrow',children:'WhatsApp'}),h('h2',{children:whatsapp.label}),h('p',{children:'El mismo número que ya publica el sitio. Se abre una conversación de WhatsApp.'}),button('Abrir WhatsApp',whatsapp.href,true)]})]}),hs('section',{className:'brand-contact-panel','data-brand-reveal':true,children:[h('h2',{children:'También puede revisar los productos antes de escribir.'}),button('Ver los productos','/productos')]})]});
}
function ofertaPage(){
 return hs(R.Fragment,{children:[hs('header',{className:'brand-page-intro','data-brand-reveal':true,children:[h('p',{className:'brand-eyebrow',children:pages.oferta.eyebrow}),h('h1',{children:pages.oferta.title}),h('p',{children:pages.oferta.lead})]}),h('div',{className:'brand-options',children:[hs('article',{className:'brand-option','data-brand-reveal':true,children:[h('h2',{children:'Para docentes'}),h('p',{children:'Un curso sobre su materia, su nivel o la herramienta que quiere incorporar al aula.'})]}),hs('article',{className:'brand-option','data-brand-reveal':true,children:[h('h2',{children:'Para instituciones'}),h('p',{children:'Una capacitación para el equipo, con el alcance y el ritmo que la institución defina.'})]})]}),hs('section',{className:'brand-contact-panel','data-brand-reveal':true,children:[h('img',{src:'/brand/educalab-mark.svg',alt:'',width:76,height:76}),h('h2',{children:'Cuéntenos para quién es la capacitación.'}),hs('div',{className:'sigma-actions',children:[button('Escribir a info@educalabcr.com',email.href),button('Abrir WhatsApp',whatsapp.href,true)]})]})]});
}
function relayPage(){
 const steps=[['01','Elige un caso concreto','Identifica las consultas que se repiten y qué información necesita el agente para orientar a cada persona.'],['02','Configura el contexto','Define instrucciones y agrega documentos o páginas web como fuente de conocimiento del agente.'],['03','Conecta y revisa','Integra el canal que usa tu equipo, revisa las respuestas y define cuándo una persona debe continuar.']];
 const uses=[['Consultas frecuentes','Ofrece orientación inicial con información que tu organización revisa y mantiene.','/brand/relay-consultas-frecuentes.webp','Consultas frecuentes organizadas en una respuesta clara.'],['Atención educativa','Ayuda a familias, estudiantes o personal a encontrar el siguiente paso según el contexto del centro.','/brand/relay-atencion-educativa.webp','Una docente acompaña a una familia y un estudiante.'],['Conversaciones comerciales','Responde preguntas sobre servicios y facilita que el equipo dé seguimiento.','/brand/relay-consultas-comerciales.webp','Un comercio orienta a una persona sobre sus productos y servicios.'],['Continuidad del equipo','Permite que una persona tome una conversación cuando requiere criterio, seguimiento o una respuesta particular.','/brand/relay-continuidad-equipo.webp','Un equipo retoma una conversación con su contexto.']];
 const problems=[['Respuestas repetidas','Relay puede orientar consultas frecuentes con base en documentos y páginas que la organización agrega y revisa.'],['Información dispersa','Los agentes, sus conversaciones y el conocimiento del negocio se gestionan desde un panel. Los canales disponibles dependen de la configuración.'],['Conversaciones sin continuidad','El equipo puede revisar las conversaciones y continuar cuando hace falta criterio, seguimiento o una respuesta particular.'],['Consultas comerciales','Los agentes pueden consultar el catálogo y preparar presupuestos; una persona autorizada registra y verifica los pagos.']];
 const roadmap=[['Por validar','Integraciones y atención humana','Validar recorridos completos con canales reales, automatizaciones y toma humana antes de confirmar la disponibilidad de cada combinación.'],['En diseño','Administración de organizaciones','Diseñar herramientas de administración con accesos separados, trazabilidad y controles por empresa.'],['En evaluación','Uso y planes','Explorar vistas de consumo, capacidades y avisos por organización. Los planes comerciales todavía no están activos.']];
 const questions=[['¿Qué es Relay?','Es una plataforma para configurar agentes de inteligencia artificial, añadir conocimiento de una organización y atender conversaciones desde un panel.'],['¿Relay reemplaza a las personas?','No. El equipo define las pautas, revisa las respuestas y puede continuar conversaciones que necesitan atención humana.'],['¿Puedo conectarlo a WhatsApp?','El repositorio documenta una integración mediante Evolution API. La disponibilidad depende de que ese canal esté configurado para la instalación.']];
 return hs(R.Fragment,{children:[
  hs('section',{className:'relay-hero',children:[hs('div',{className:'relay-hero-copy',children:[h('a',{className:'relay-breadcrumb',href:'/productos',children:['Productos ',h('span',{'aria-hidden':true,children:'/' }),' Relay']}),h('p',{className:'relay-eyebrow',children:[h('span',{className:'relay-status-dot','aria-hidden':true}), ' Agentes de IA y comunicación']}),h('h1',{children:'Cada conversación puede encontrar su próximo paso.'}),h('p',{className:'relay-lead',children:'Relay ayuda a organizar la atención con agentes de inteligencia artificial y herramientas para que el equipo acompañe las conversaciones que necesitan criterio humano.'}),hs('div',{className:'relay-actions',children:[h('a',{className:'relay-button relay-button-primary',href:'/contacto',children:['Hablemos de Relay ',h('span',{'aria-hidden':true,children:'↗'})]}),h('a',{className:'relay-text-link',href:'#como-funciona',children:'Conocer el recorrido ↓'})]}),h('p',{className:'relay-note',children:'Una propuesta que se adapta al proceso y a los canales de tu organización.'})]}),h('div',{className:'relay-visual',children:[h('img',{className:'relay-illustration',src:'/brand/educalab-relay-card.svg',alt:'Ilustración de una consulta, una respuesta de Relay y la continuidad de un equipo.'})]})]}),
  hs('nav',{className:'relay-local-nav','aria-label':'Navegación de Relay',children:[h('a',{href:'#que-resuelve',children:'Qué resuelve'}),h('a',{href:'#como-funciona',children:'Cómo funciona'}),h('a',{href:'#hoja-de-ruta',children:'Hoja de ruta'}),h('a',{href:'#preguntas',children:'Preguntas'})]}),
  hs('section',{className:'relay-section relay-problems',id:'que-resuelve',children:[hs('div',{className:'relay-section-heading',children:[h('p',{className:'relay-eyebrow',children:'Una atención con más continuidad'}),h('h2',{children:'Menos repetición. Más contexto para cada conversación.'}),h('p',{className:'relay-section-lead',children:'Relay ayuda a responder consultas con información del negocio y a mantener al equipo cerca cuando la conversación necesita atención humana.'})]}),h('div',{className:'relay-problem-grid',children:problems.map(([title,text],i)=>hs('article',{children:[h('span',{children:String(i+1).padStart(2,'0')}),h('h3',{children:title}),h('p',{children:text})]},title))})]}),
  hs('section',{className:'relay-section relay-intro',id:'como-funciona',children:[hs('div',{className:'relay-section-heading',children:[h('p',{className:'relay-eyebrow',children:'Atención con continuidad'}),h('h2',{children:'La tecnología acompaña. El equipo mantiene el vínculo.'})]}),h('p',{className:'relay-section-lead',children:'Configura agentes con el conocimiento de tu organización. La automatización ayuda con las primeras consultas; las personas deciden cómo acompañar cada situación.'})]}),
  hs('section',{className:'relay-section relay-flow', 'aria-label':'Cómo puede ayudar Relay',children:steps.map(([n,title,text],i)=>hs('article',{className:'relay-flow-card'+(i===1?' relay-flow-featured':''),children:[h('span',{className:'relay-step',children:n}),h('span',{className:'relay-flow-icon','aria-hidden':true,children:['↘','✳','↗'][i]}),h('h3',{children:title}),h('p',{children:text})]},n))}),
  hs('section',{className:'relay-band',id:'casos',children:[hs('div',{className:'relay-band-copy',children:[h('p',{className:'relay-eyebrow',children:'Distintas conversaciones'}),h('h2',{children:'Empieza por lo que hoy necesita tu equipo.'}),h('p',{children:'Puedes explorar Relay desde una necesidad concreta y ampliar el recorrido a medida que el proceso evoluciona.'})]}),h('div',{className:'relay-use-list',children:uses.map(([title,text,image,alt],i)=>hs('article',{children:[h('img',{className:'relay-use-image',src:image,alt,loading:'lazy',decoding:'async',width:768,height:576}),h('span',{children:String(i+1).padStart(2,'0')}),hs('div',{children:[h('h3',{children:title}),h('p',{children:text})]})]},title))})]}),
  hs('section',{className:'relay-section relay-roadmap',id:'hoja-de-ruta',children:[hs('div',{className:'relay-roadmap-heading',children:[h('p',{className:'relay-eyebrow',children:'Lo que viene'}),h('h2',{children:'Una hoja de ruta para crecer con cada equipo.'}),h('p',{children:'Estas son líneas de evolución proyectadas, sin fechas comprometidas. Su alcance y prioridad pueden cambiar a medida que validamos las necesidades de quienes usan Relay.'})]}),h('div',{className:'relay-roadmap-grid',children:roadmap.map(([status,title,text],i)=>hs('article',{children:[h('span',{className:'relay-roadmap-status',children:String(i+1).padStart(2,'0')+' · '+status}),h('h3',{children:title}),h('p',{children:text})]},title))})]}),
  hs('section',{className:'relay-section relay-start',id:'pasos',children:[h('p',{className:'relay-eyebrow',children:'Un buen comienzo es concreto'}),h('h2',{children:'Dale a Relay un desafío real de tu operación.'}),h('div',{className:'relay-start-grid',children:steps.map(([n,title,text])=>hs('article',{children:[h('span',{children:n}),h('h3',{children:title}),h('p',{children:text})]},n))})]}),
  hs('section',{className:'relay-section relay-faq',id:'preguntas',children:[hs('div',{children:[h('p',{className:'relay-eyebrow',children:'Preguntas frecuentes'}),h('h2',{children:'Antes de empezar.'})]}),h('div',{className:'relay-faq-list',children:questions.map(([question,answer])=>hs('details',{children:[h('summary',{children:question}),h('p',{children:answer})]},question))})]}),
  hs('section',{className:'relay-cta',id:'contacto',children:[hs('div',{children:[h('p',{className:'relay-eyebrow',children:'El siguiente paso empieza conversando'}),h('h2',{children:'¿Qué conversación quieres mejorar?'}),h('p',{children:'Cuéntanos cómo trabaja tu equipo y exploremos si Relay se ajusta a esa necesidad.'})]}),hs('div',{className:'relay-actions',children:[h('a',{className:'relay-button relay-button-light',href:'/contacto',children:'Conversar con EducaLabCR ↗'}),h('a',{className:'relay-text-link',href:'https://relay.educalabagentes.tech/',target:'_blank',rel:'noreferrer',children:'Abrir el panel de Relay'})]})]})
 ]});
}
export function page(kind,slug){return withRoute(function BrandedPage({params={}}){
 const root=R.useRef(null);
 const active=slug||params.slug;
 R.useEffect(()=>{if(!root.current)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;const ctx=gsap.context(()=>gsap.fromTo('[data-brand-reveal]',{y:24,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',stagger:.075,clearProps:'transform,opacity'}),root.current);return()=>ctx.revert();},[kind,active]);
 if(kind==='articulo'){
  if(params.slug==='maletin-de-profe')return hs(R.Fragment,{children:[hs('main',{ref:root,className:'brand-page',children:[h('a',{href:'/guias',className:'brand-back',children:'← Volver a recursos'}),hs('header',{'data-brand-reveal':true,className:'brand-page-intro',children:[h('p',{className:'brand-eyebrow',children:'Recursos para la práctica docente'}),h('h1',{children:'Maletín de profe'}),h('p',{children:'Herramientas, ideas y formación para la planificación y el trabajo en el aula.'})]}),h('div',{className:'brand-product-grid',children:teacherKit.map(item=>hs('article',{className:'brand-product-card','data-brand-reveal':true,children:[kitVisual(item),h('p',{className:'brand-eyebrow',children:item.tag}),h('h2',{children:item.title}),h('p',{children:item.text}),button(item.action,item.href)]},item.title))}),hs('section',{className:'brand-contact-panel','data-brand-reveal':true,children:[h('img',{src:'/brand/educalab-mark.svg',alt:'',width:76,height:76}),h('h2',{children:'¿Busca algo para su contexto?'}),button('Escribir por WhatsApp',whatsapp.href,true)]})]}),h(Footer,{})]});
  const id=params.slug==='ideas-en-materiales'?1:params.slug==='tecnologia-educativa'?2:0;const g=guides[id];
  return hs(R.Fragment,{children:[hs('main',{ref:root,className:'brand-page',children:[h('a',{href:'/guias',className:'brand-back',children:'← Volver a las guías'}),hs('header',{'data-brand-reveal':true,className:'brand-page-intro',children:[h('p',{className:'brand-eyebrow',children:g.tag}),h('h1',{children:g.title}),h('p',{children:g.text})]}),h('img',{className:'brand-article-cover',src:g.image,alt:g.title}),h('div',{className:'brand-reading',children:g.sections.map(([title,text])=>hs('section',{'data-brand-reveal':true,children:[h('h2',{children:title}),h('p',{children:text})]},title))}),button('Conocer los productos','/productos')]}),h(Footer,{})]});
 }
 if(kind==='producto' && active==='relay'){
  return hs(R.Fragment,{children:[hs('main',{ref:root,className:'brand-page relay-page',children:relayPage()}),h(Footer,{})]});
 }
 if(kind==='producto'){
  const p=products.find(item=>item.slug===active);
  return hs(R.Fragment,{children:[hs('main',{ref:root,className:'brand-page',children:p?productDetail(p):hs('header',{className:'brand-page-intro',children:[h('h1',{children:'Producto no encontrado'}),button('Ver productos','/productos')]})}),h(Footer,{})]});
 }
 if(kind==='contacto')return hs(R.Fragment,{children:[hs('main',{ref:root,className:'brand-page',children:contactPage()}),h(Footer,{})]});
 if(kind==='oferta')return hs(R.Fragment,{children:[hs('main',{ref:root,className:'brand-page',children:ofertaPage()}),h(Footer,{})]});
 const data=pages[kind]||pages.ecosistema;
 return hs(R.Fragment,{children:[hs('main',{ref:root,className:'brand-page',children:[hs('header',{className:'brand-page-intro','data-brand-reveal':true,children:[h('p',{className:'brand-eyebrow',children:data.eyebrow}),h('h1',{children:data.title}),h('p',{children:data.lead})]}),data.products&&productCards(),data.guides&&guideCards(),data.cards&&h('div',{className:'brand-options',children:data.cards.map(c=>hs('article',{className:'brand-option','data-brand-reveal':true,children:[h('h2',{children:c.title}),h('p',{children:c.text}),h('ul',{children:c.items.map(x=>h('li',{children:x},x))}),button(c.button,c.href||CONTACT)]},c.title))}),data.steps&&h('div',{className:'brand-steps',children:data.steps.map(([n,title,text])=>hs('article',{'data-brand-reveal':true,children:[h('span',{className:'brand-step-number',children:n}),h('h2',{children:title}),h('p',{children:text})]},n))}),data.paragraphs&&h('div',{className:'brand-reading',children:data.paragraphs.map(([title,text])=>hs('section',{'data-brand-reveal':true,children:[h('h2',{children:title}),h('p',{children:text})]},title))}),kind!=='informacion'&&kind!=='privacidad'&&hs('section',{className:'brand-contact-panel','data-brand-reveal':true,children:[h('img',{src:'/brand/educalab-mark.svg',alt:'',width:76,height:76}),h('h2',{children:'Si no encuentra el acceso, escríbanos.'}),button('Ir al contacto',CONTACT)]})]}),h(Footer,{})]});
});}
const META={
 productos:['Productos · EducaLabCR','Sigma Docente, TEKU, LUMA, Relay, práctica de idoneidad docente y taskOs.'],
 contacto:['Contacto · EducaLabCR','Escriba a info@educalabcr.com o por WhatsApp al +506 7014 7031.'],
 oferta:['Formación a la medida · EducaLabCR','EducaLabCR prepara cursos y capacitaciones a la medida para docentes e instituciones.'],
 asesoria:['Asesoría · EducaLabCR','Conversemos sobre productos y formación para su institución o su aula.'],
 herramientas:['Herramientas · EducaLabCR','Elija el producto de EducaLabCR según la necesidad.'],
 ecosistema:['Ecosistema · EducaLabCR','Tecnología, formación e innovación de EducaLabCR.'],
 novedades:['Novedades · EducaLabCR','Qué productos de EducaLabCR tienen dirección pública y cuáles se consultan.'],
 guias:['Guías · EducaLabCR','Ideas para enseñar con tecnología y los productos de EducaLabCR.'],
 informacion:['Información · EducaLabCR','Cómo está armado el sitio de EducaLabCR y cómo se accede a cada producto.'],
 privacidad:['Privacidad · EducaLabCR','Qué ocurre con la información cuando visita el sitio de EducaLabCR.']
};
export function metaFor(kind,slug,args={}){
 if(kind==='articulo')return meta(args);
 if(kind==='producto'){
  const p=products.find(item=>item.slug===slug);
  if(p)return [{title:p.name+' · EducaLabCR'},{name:'description',content:p.summary}];
 }
 if(META[kind])return [{title:META[kind][0]},{name:'description',content:META[kind][1]}];
 return meta(args);
}
export function meta({params={}}={}){
 if(params.slug==='maletin-de-profe')return [{title:'Maletín de profe · EducaLabCR'},{name:'description',content:'Herramientas, ideas y formación de EducaLabCR para el trabajo en el aula.'}];
 const slug=['ensenar-con-ia','ideas-en-materiales','tecnologia-educativa'].indexOf(params.slug);
 if(slug>=0)return [{title:guides[slug].title+' · EducaLabCR'},{name:'description',content:guides[slug].text}];
 return [{title:'EducaLabCR · Tecnología, formación e innovación'},{name:'description',content:'Sigma Docente, TEKU, LUMA, Relay, práctica de idoneidad docente y taskOs.'}];
}
