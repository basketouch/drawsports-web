const review=!['drawsports.app','www.drawsports.app'].includes(location.hostname)
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],modal=$('#modal'),device=$('#device'),seek=$('#seek'),play=$('#play'),nav=$('#nav')
let en=document.documentElement.lang==='en',sport=Math.max(0,Math.min(5,parseInt(new URLSearchParams(location.search).get('sport'))||0)),rate=1,timer,enabled=[true,true,true]
const L=(a,b)=>en?b:a,btn=(text,id,second=false)=>'<button class="btn '+(second?'btn-secondary':'btn-primary')+'" data-act="'+id+'">'+text+'</button>'
const paths=['M2 14Q14 15 15 2M6 4Q6 18 20 18M2 9Q14 8 15 22M8 21Q8 10 21 9','M12 7l5 4-2 6H9l-2-6zM12 7V2M7 11 2 9m15 2 5-2M9 17l-3 3m9-3 3 3','M10 2Q6 10 12 13T22 12M12 13Q18 7 19 5M12 13 5 19M2 14Q7 13 9 10','M3 9Q14 3 21 14M3 16Q13 11 17 3M7 3Q6 15 15 22','M2 12h20M12 2v20M3 8h5v8H3m18-8h-5v8h5','M6 12h12m-6-6v12']
function render(){
$('#phaseMark')?.remove();
$('#clubNav')?.remove();
if($('.strip'))$('#jump').after($('.strip'));
document.documentElement.lang=en?'en':'es';document.title=L('DrawSports 5.0 · Videoanálisis para iPad','DrawSports 5.0 · Video analysis for iPad');
let notify=L('Avísame','Notify me'),labels=L(['Producto','Deportes','Academy','Planes','Preguntas'],['Product','Sports','Academy','Plans','FAQ'])

all('.lang-switch a').forEach(a=>a.classList.toggle('is-active',a.lang===document.documentElement.lang))
let links=all('#nav > a');links[0].textContent=L('Planes PRO','PRO Plans');links[1].textContent=L('Acceder','Sign in');links[1].href='https://panel.drawsports.app/'+(en?'en':'es');links[2].textContent=L('Soporte','Support')
$('#copy').innerHTML='<span class="eyebrow">'+L('Próximamente · DrawSports 5.0','Coming soon · DrawSports 5.0')+'</span><div class="logo-container"><img src="/imagenes/interactive/50f7a29c0dfaa4e2.png" alt="DrawSports"></div><h1>'+L('Del vídeo a la pista.','From film to court.')+'</h1><p class="subtitle">'+L('Analiza la jugada, dibuja la corrección y enséñasela a tu equipo. Todo desde tu iPad.','Break down the play, draw the adjustment and show your team. All on your iPad.')+'</p><div class="hero-buttons">'+btn(L('Avísame cuando salga','Notify me at launch'),'notify')+btn('▷ '+L('Ver demo','Watch demo'),'demo',true)+'</div>'
$('#clip').textContent=L('Bloqueo directo','Pick and roll')+'　·　01'
let names=L(['Baloncesto','Fútbol','Voleibol','Balonmano','Fútbol sala','Más deportes'],['Basketball','Football','Volleyball','Handball','Futsal','More sports'])
$('#sports').innerHTML=names.map((n,i)=>'<button class="'+(sport===i?'active':'')+'" data-act="s'+i+'"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="'+paths[i]+'"/></svg>'+n+'</button>').join('')
let steps=L([['Analiza','Encuentra el bloqueo directo por su etiqueta. Para el vídeo cuando el defensor empieza a quedarse atrás.','Marcar al base'],['Dibuja','Traza el camino del base y la continuación del pívot. ¿Quién protege el aro?','Ver los recorridos'],['Proyecta','Señala al defensor que puede frenar la continuación. Deja que tu equipo proponga la siguiente rotación.','Mostrar la ayuda']],[['Analyze','Find the pick and roll by its tag. Pause as the defender falls behind.','Highlight the guard'],['Draw','Trace the ball handler and the roller. Who protects the rim?','Show the routes'],['Present','Point out the defender who can stop the roll. Ask your team to call the next rotation.','Show the help']])
let plans=L([['Entrenador','Una licencia individual para tu iPad. Apple gestiona la suscripción.','Ver app actual ↗'],['Club o equipo','Gestiona 3 o 5 licencias desde el panel. Para otros tamaños, consulta con el equipo.','Consultar licencias'],['Mac + iPad','Combina CutSports Pro y DrawSports o amplía tu licencia actual de CutSports.','Comparar opciones']],[['Coach','One iPad license. Apple manages your subscription.','View current app ↗'],['Club or team','Manage 3 or 5 licenses in one dashboard. Ask us about larger teams.','Explore licenses'],['Mac + iPad','Bundle CutSports Pro and DrawSports or extend your existing CutSports license.','Compare options']])
let faq=L([['¿Puedo empezar sin importar un partido?','La versión 5.0 incorpora ejemplos interactivos para practicar cómo crear un clip y dibujar una flecha.'],['¿Qué cambia respecto a la 4.1?','Podrás buscar clips por notas y etiquetas, editar la curva de las flechas y organizar páginas de pizarra.'],['¿Cómo lo enseño al equipo?','Prepara una lista de clips y conecta el iPad a una pantalla compatible. Controla las pausas desde el iPad.'],['¿Cuándo estará disponible?','Todavía no hay fecha confirmada. La versión actual sigue disponible en la App Store.']],[['Can I start without game film?','Version 5.0 includes interactive examples for creating a clip and drawing an arrow.'],['What changes from 4.1?','Search clips by notes and tags, adjust curved arrows and organize whiteboard pages.'],['How do I present to my team?','Build a playlist and connect your iPad to a compatible display. Control playback from your iPad.'],['When will it be available?','The release date is still open. Find the current version on the App Store.']])
let cards=(a,p)=>'<div class="grid">'+a.map(([h,d,c],i)=>'<div class="feature-card"><strong>0'+(i+1)+'</strong><h3>'+h+'</h3><p>'+d+'</p><button class="marker" data-act="'+p+i+'">'+c+' →</button></div>').join('')+'</div>'
let title=(a,b)=>'<div class="eyebrow">'+a+'</div><h2>'+b+'</h2>'
$('#rest').innerHTML='<section id="producto" class="founder-copy block wrap">'+title('DrawSports 5.0',L('Una jugada, tres pasos.','One play, three steps.'))+cards(steps,'step')+'</section><section id="deportes" class="blue"><div class="founder-copy block wrap two"><div>'+title(labels[1],names[sport])+'<p>'+L('Elige tu perfil deportivo para adaptar las pistas y los botones de análisis.','Choose your sport to tailor your court and tagging tools.')+'</p></div><div><h3>'+L(['¿Quién ayuda en la continuación?','¿Quién cubre la espalda del lateral?','¿Dónde queda el hueco del bloqueo?','¿Quién sale a frenar al lateral?','¿Quién cubre el segundo palo?','¿Qué necesitas para tu deporte?'],['Who stops the roll?','Who covers the fullback?','Where is the gap in the block?','Who steps out to the backcourt player?','Who covers the far post?','What does your sport need?'])[sport]+'</h3><p>'+L('Prepara una pregunta, marca el instante de decisión y dibuja la respuesta sobre el vídeo.','Ask a question, mark the decision point and draw the answer on the video.')+'</p><br>'+btn(L('Elegir deporte','Choose sport'),'sports',true)+'</div></div></section><section class="dark" id="academy"><div class="founder-copy block wrap two"><div>'+title('DrawSports Academy',L('La pizarra de<br>Jorge Lorenzo.','Jorge Lorenzo’s<br>whiteboard.'))+'</div><div><p>'+L('Antes de seguir el balón, fíjate en el defensor más cercano al aro. ¿Cuándo tiene que salir?','Before following the ball, look at the defender closest to the rim. When should he step out?')+'</p><br>'+btn('▷　'+L('Explorar la lección','Explore the lesson'),'lesson')+'</div></div></section><section class="founder-copy block wrap" id="planes">'+title(labels[3],L('¿Cómo vas a usar DrawSports?','How will you use DrawSports?'))+cards(plans,'plan')+'</section><section id="faq" class="blue"><div class="founder-copy block wrap two"><div>'+title('FAQ',L('Preguntas frecuentes','Common questions'))+btn(notify+'　→','notify')+'</div><div>'+faq.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</div></div></section>'

;[...all('.palette button'),play,seek,$('#rate'),$('#expand'),$('#exit')].forEach((e,i)=>e.title=L(['Recorrido','Foco','Continuación','Restablecer','Reproducir / Pausar','Tiempo','Velocidad','Ampliar','Cerrar'],['Route','Spotlight','Roll','Reset','Play / Pause','Time','Speed','Expand','Close'])[i])

enhance();sales();compact();launch();commercial();proposal();sales92();refine95();finalReview()
}
function frame(){
let mode=+seek.value<10?0:+seek.value<32?1:2
let buttons=all('#demoNote .tabs button')
if(buttons[mode]&&buttons[mode].getAttribute('aria-pressed')!=='true'){
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===mode))
 $('#cue').textContent=L(['¿Quién frena al pívot cuando continúa hacia el aro?','Fíjate en el base. ¿Qué opciones le deja el bloqueo?','El base sale del bloqueo. ¿Quién protege el aro?'],['Who stops the roll to the rim?','Watch the guard. What options does the screen create?','The guard clears the screen. Who protects the rim?'])[mode]
}

let t=+seek.value;$('#time').textContent='00:'+String(Math.floor(t/10)).padStart(2,'0')
;['ring','one','two','three'].forEach((id,i)=>$('#'+id).style.opacity=enabled[[1,0,2,2][i]]?Math.min(1,Math.max(0,(t-[0,22,44,86][i])/10)):0)
all('.palette button').forEach((b,i)=>b.classList.toggle('on',!!enabled[i]))
}
function stop(){clearInterval(timer);timer=null;play.textContent='▶'}
function run(){endComparison();stop();enabled.fill(true);if(+seek.value>=120)seek.value=0;play.textContent='Ⅱ';timer=setInterval(()=>{seek.value=+seek.value+1;frame();if(+seek.value>=120)stop()},100/rate)}
play.onclick=()=>timer?stop():run();seek.oninput=frame
$('#rate').onclick=e=>{rate=rate===1?.5:rate===.5?2:1;e.target.textContent=rate+'×';if(timer)run()}
all('.palette button').forEach((b,i)=>b.onclick=()=>{if(i===3){enabled.fill(true);seek.value=80;stop()}else{enabled[i]=!enabled[i];if(enabled[i])seek.value=Math.max(+seek.value,[35,12,60][i])}frame()})
function closeDemo(){stop();device.classList.remove('big');if(device.parentElement===document.body)$('#demoNote').before(device)}
$('#exit').onclick=closeDemo;$('#expand').onclick=()=>device.classList.contains('big')?closeDemo():zoom()
function zoom(){if($('#pitch').hidden)document.body.append(device);endComparison();device.classList.add('big');$('#exit').focus({preventScroll:true})}
document.onkeydown=e=>{if(e.key==='Escape'){nav.classList.remove('open');if(device.classList.contains('big'))closeDemo()}}
function popup(html){$('#inside').innerHTML=html;modal.showModal()}
function act(a){endComparison();
if(modal.open)modal.close();modal.classList.remove('viewer')
if(a==='plan1'){clubOpen();return}
if(a==='requestClub'){requestClub();return}if(a==='sendLesson'){lead('academy');return}
if(/^class[0-4]$/.test(a)){lesson95(+a.slice(-1));return}
if(a==='notify'){
 if(available){location.hash='planes';return}
 lead('waitlist')

}else if(a==='demo'||a.startsWith('step')){stop();enabled.fill(true);seek.value=a==='demo'?0:[18,78,105][+a.slice(-1)];frame();zoom();if(a==='demo')run()}
else if(a==='sports')popup('<h3>'+L('Deportes','Sports')+'</h3>'+all('#sports button').map((b,i)=>btn(b.textContent,'s'+i,true)).join(''))
else if(/^s\d/.test(a)){let u=new URL(location.href);u.searchParams.set('sport',a[1]);u.hash='deportes';location.href=u.href}
else if(a==='lesson')popup('<h3>'+L('Lee la ayuda','Read the help')+'</h3><p>'+L('Observa al defensor de la zona. Si sale al balón demasiado pronto, el pívot tiene libre la continuación. Vuelve a la imagen y señala el espacio que hay que proteger.','Watch the paint defender. If he steps up too early, the roller has a clear path. Go back and identify the space to protect.')+'</p>'+btn(L('Ver la ayuda','See the help'),'step2'))
else if(a==='plan0')window.open('https://apps.apple.com/'+(en?'':'es/')+'app/drawsports/id6756434573','_blank','noopener')
else if(a==='plan1'||a==='plan2')popup('<h3>'+L('Planes disponibles hoy','Current plans')+'</h3><p>'+(a==='plan1'?L('Elige 3 o 5 licencias para el cuerpo técnico. Si necesitas más, escribe a help@basketouch.com.','Choose 3 or 5 staff licenses. For larger teams contact help@basketouch.com.'):L('Si ya usas CutSports Pro, elige la ampliación con tu mismo correo. Si empiezas ahora, consulta el pack Mac + iPad.','Existing CutSports Pro users can add DrawSports with the same email. New users can choose the Mac + iPad bundle.'))+'</p><a class="btn" target="_blank" rel="noopener" href="https://drawsports.app/pro/planes/'+(en?'en/#plans':'#planes')+'">'+L('Ver precios actuales','View current pricing')+' ↗</a>')
else moreActions(a)
}
document.addEventListener('click',e=>{let a=e.target.closest('[data-act]')?.dataset.act;if(a&&a!=='submit')act(a)})
const media={"app-store-badge-en.svg": "/imagenes/interactive/a26fc5b38380272c.svg", "app-store-badge-es.svg": "/imagenes/interactive/a26fc5b38380272c.svg", "origen1.jpg": "/imagenes/interactive/b047cc5181b5b03e.jpeg", "imagen1.png": "/imagenes/interactive/3b4cf426e4c284ce.png", "imagen3.png": "/imagenes/interactive/2663772bf3c5b6a9.png", "imagen2.png": "/imagenes/interactive/1c40ae54f54f1b63.png", "jorge-scariolo.jpg": "/imagenes/interactive/6728194a721fae80.jpeg", "jjoo-tokyo-paris.png": "/imagenes/interactive/3e402062f61a7c01.png", "campeon-del-mundo-2019.png": "/imagenes/interactive/595550fb23c040f3.png", "jorge-lorenzo.jpg": "/imagenes/interactive/4dc9d741a3f88792.jpeg", "origen2.jpg": "/imagenes/interactive/fbd1374d0ca335b3.jpeg"};
const assets=[null,media["imagen1.png"],media["imagen2.png"],media["imagen3.png"]];
const base=[{"badge": "<a\n              href=\"https://apps.apple.com/es/app/drawsports/id6756434573\"\n              class=\"app-store-badge\"\n              target=\"_blank\"\n              rel=\"noopener noreferrer\"\n            >\n              <img src=\"imagenes/app-store-badge-es.svg\" alt=\"Descargar en App Store\" height=\"40\" />\n            </a>", "founder": "<section class=\"founder\" aria-labelledby=\"founder-heading\">\n        <div class=\"founder-inner container-wide\">\n          <div class=\"founder-media\">\n            <div class=\"founder-carousel\" data-founder-carousel>\n              <div class=\"founder-frame\">\n                <figure\n                  class=\"founder-slide is-active\"\n                  data-founder-slide\n                  data-caption=\"Con Sergio Scariolo · Eurobasket 2022 🥇\"\n                >\n                  <picture>\n                    \n                    <img\n                      src=\"imagenes/founder/jorge-scariolo.jpg\"\n                      alt=\"Jorge Lorenzo con Sergio Scariolo — Eurobasket 2022\"\n                      width=\"600\"\n                      height=\"601\"\n                    />\n                  </picture>\n                </figure>\n                <figure\n                  class=\"founder-slide\"\n                  data-founder-slide\n                  data-caption=\"Campeón Eurobasket 2022 🥇\"\n                  hidden\n                >\n                  <picture>\n                    \n                    <img\n                      src=\"imagenes/founder/jorge-lorenzo.jpg\"\n                      alt=\"Jorge Lorenzo con la copa del Eurobasket 2022\"\n                      width=\"600\"\n                      height=\"714\"\n                    />\n                  </picture>\n                </figure>\n                <figure\n                  class=\"founder-slide\"\n                  data-founder-slide\n                  data-caption=\"Campeón del Mundo 2019 🥇\"\n                  hidden\n                >\n                  <img\n                    src=\"imagenes/founder/campeon-del-mundo-2019.png\"\n                    alt=\"Jorge Lorenzo con el trofeo del Mundial 2019\"\n                    width=\"784\"\n                    height=\"786\"\n                  />\n                </figure>\n                <figure\n                  class=\"founder-slide\"\n                  data-founder-slide\n                  data-caption=\"Participación en JJOO de Tokyo 2021 y París 2024\"\n                  hidden\n                >\n                  <img\n                    src=\"imagenes/founder/jjoo-tokyo-paris.png\"\n                    alt=\"Jorge Lorenzo en los aros olímpicos\"\n                    width=\"784\"\n                    height=\"786\"\n                  />\n                </figure>\n              </div>\n              <p class=\"founder-name\">Jorge Lorenzo</p>\n              <p class=\"founder-caption\" data-founder-caption>\n                Con Sergio Scariolo · Eurobasket 2022 🥇\n              </p>\n              <div class=\"founder-dots\" data-founder-dots role=\"tablist\" aria-label=\"Fotos\">\n                <button type=\"button\" class=\"is-active\" aria-label=\"Foto 1\"></button>\n                <button type=\"button\" aria-label=\"Foto 2\"></button>\n                <button type=\"button\" aria-label=\"Foto 3\"></button>\n                <button type=\"button\" aria-label=\"Foto 4\"></button>\n              </div>\n            </div>\n          </div>\n\n          <div class=\"founder-copy\">\n            <p class=\"founder-eyebrow\">El entrenador detrás de DrawSports</p>\n            <h2 id=\"founder-heading\">Hola, soy Jorge Lorenzo.</h2>\n            <p class=\"founder-bio\">\n              He estado en muchas pistas. Algunas eran de baloncesto, otras de esas que no se ven.\n              Desde los 16 años soy entrenador. He trabajado con todas las categorías —desde alevines\n              hasta la élite mundial— y el baloncesto me ha llevado a lugares que nunca imaginé.\n            </p>\n            <p class=\"founder-bio founder-bio-secondary\">\n              Construí DrawSports porque necesitaba una pizarra táctica en el iPad a la altura del\n              trabajo en pista. Si tú también lo has sentido, esto es para ti.\n            </p>\n            <div class=\"founder-timeline\" aria-label=\"Trayectoria\">\n              <article class=\"founder-badge is-gold\">\n                <span aria-hidden=\"true\">🥇</span>\n                <strong>2019</strong>\n                <span>Mundial</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2021</strong>\n                <span>JJOO Tokio</span>\n              </article>\n              <article class=\"founder-badge is-gold\">\n                <span aria-hidden=\"true\">🥇</span>\n                <strong>2022</strong>\n                <span>Eurobasket</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2023</strong>\n                <span>Mundial</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2024</strong>\n                <span>JJOO París</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2025</strong>\n                <span>Eurobasket</span>\n              </article>\n            </div>\n            <div class=\"community-link founder-community\">\n              <a\n                href=\"https://www.skool.com/jorge-lorenzo-coach/about\"\n                target=\"_blank\"\n                rel=\"noopener noreferrer\"\n              >\n                <span>💡</span> Únete a mi comunidad de entrenadores y llevemos tu análisis al\n                siguiente nivel\n              </a>\n            </div>\n          </div>\n        </div>\n      </section>", "origin": "<section class=\"origen-section\">\n        <h2 class=\"origen-title\">Nacida de la máxima exigencia.</h2>\n        <div class=\"origen-gallery\">\n          <img\n            src=\"imagenes/origen1.jpg\"\n            alt=\"Jorge Lorenzo en el banquillo - Selección Española\"\n            class=\"origen-photo\"\n          />\n          <img\n            src=\"imagenes/origen2.jpg\"\n            alt=\"Jorge Lorenzo en competición de élite\"\n            class=\"origen-photo\"\n          />\n        </div>\n      </section>", "video": "<div class=\"video-container\">\n          <iframe\n            src=\"https://player.mediadelivery.net/embed/768108/7b2cc016-3c38-459c-a8ea-4a455ce6f819?autoplay=false&amp;loop=false&amp;muted=false&amp;preload=true&amp;responsive=true\"\n            loading=\"lazy\"\n            allow=\"accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen\"\n            allowfullscreen\n            referrerpolicy=\"strict-origin-when-cross-origin\"\n            title=\"DrawSports - Presentación\"\n          ></iframe>\n        </div>", "footer": "\n      <div class=\"container\">\n        <p>&copy; 2026 DrawSports · Basketouch Solutions Spain SL</p>\n        <div class=\"legal-links\">\n          <a href=\"https://basketouch.com/privacy-policy\" target=\"_blank\" rel=\"noopener noreferrer\"\n            >Privacidad</a\n          >\n          <a href=\"https://drawsports.app/legal/cookies/\">Cookies</a>\n          <a href=\"#\" data-cookie-settings>Preferencias de cookies</a>\n          <a href=\"mailto:help@basketouch.com\">Soporte</a>\n          <a href=\"https://jorgelorenzo.coach/whatsapp\" target=\"_blank\" rel=\"noopener noreferrer\"\n            >Novedades por WhatsApp</a\n          >\n          <a href=\"https://bio.jorgelorenzo.coach/\" target=\"_blank\" rel=\"noopener noreferrer\"\n            >Sobre mí</a\n          >\n        </div>\n      </div>\n    "}, {"badge": "<a\n              href=\"https://apps.apple.com/app/drawsports/id6756434573\"\n              class=\"app-store-badge\"\n              target=\"_blank\"\n              rel=\"noopener noreferrer\"\n            >\n              <img src=\"imagenes/app-store-badge-en.svg\" alt=\"Download on App Store\" height=\"40\" />\n            </a>", "founder": "<section class=\"founder\" aria-labelledby=\"founder-heading\">\n        <div class=\"founder-inner container-wide\">\n          <div class=\"founder-media\">\n            <div class=\"founder-carousel\" data-founder-carousel>\n              <div class=\"founder-frame\">\n                <figure\n                  class=\"founder-slide is-active\"\n                  data-founder-slide\n                  data-caption=\"With Sergio Scariolo · Eurobasket 2022 champions 🥇\"\n                >\n                  <picture>\n                    \n                    <img\n                      src=\"imagenes/founder/jorge-scariolo.jpg\"\n                      alt=\"Jorge Lorenzo with Sergio Scariolo — Eurobasket 2022\"\n                      width=\"600\"\n                      height=\"601\"\n                    />\n                  </picture>\n                </figure>\n                <figure\n                  class=\"founder-slide\"\n                  data-founder-slide\n                  data-caption=\"Eurobasket 2022 Champion 🥇\"\n                  hidden\n                >\n                  <picture>\n                    \n                    <img\n                      src=\"imagenes/founder/jorge-lorenzo.jpg\"\n                      alt=\"Jorge Lorenzo with the Eurobasket 2022 trophy\"\n                      width=\"600\"\n                      height=\"714\"\n                    />\n                  </picture>\n                </figure>\n                <figure\n                  class=\"founder-slide\"\n                  data-founder-slide\n                  data-caption=\"2019 World Champion 🥇\"\n                  hidden\n                >\n                  <img\n                    src=\"imagenes/founder/campeon-del-mundo-2019.png\"\n                    alt=\"Jorge Lorenzo with the 2019 World Cup trophy\"\n                    width=\"784\"\n                    height=\"786\"\n                  />\n                </figure>\n                <figure\n                  class=\"founder-slide\"\n                  data-founder-slide\n                  data-caption=\"Competed at the Tokyo 2021 and Paris 2024 Olympics\"\n                  hidden\n                >\n                  <img\n                    src=\"imagenes/founder/jjoo-tokyo-paris.png\"\n                    alt=\"Jorge Lorenzo at the Olympic rings\"\n                    width=\"784\"\n                    height=\"786\"\n                  />\n                </figure>\n              </div>\n              <p class=\"founder-name\">Jorge Lorenzo</p>\n              <p class=\"founder-caption\" data-founder-caption>\n                With Sergio Scariolo · Eurobasket 2022 champions 🥇\n              </p>\n              <div class=\"founder-dots\" data-founder-dots role=\"tablist\" aria-label=\"Photos\">\n                <button type=\"button\" class=\"is-active\" aria-label=\"Photo 1\"></button>\n                <button type=\"button\" aria-label=\"Photo 2\"></button>\n                <button type=\"button\" aria-label=\"Photo 3\"></button>\n                <button type=\"button\" aria-label=\"Photo 4\"></button>\n              </div>\n            </div>\n          </div>\n\n          <div class=\"founder-copy\">\n            <p class=\"founder-eyebrow\">The coach behind DrawSports</p>\n            <h2 id=\"founder-heading\">Hi, I'm Jorge Lorenzo.</h2>\n            <p class=\"founder-bio\">\n              I've been on a lot of courts. Some were basketball courts, others were the kind you\n              can't see. I've been coaching since I was 16. I've worked at every level — from youth\n              teams to the world elite — and basketball has taken me places I never imagined.\n            </p>\n            <p class=\"founder-bio founder-bio-secondary\">\n              I built DrawSports because I needed a tactical whiteboard on iPad that matches the\n              work on the court. If you've felt that too, this is for you.\n            </p>\n            <div class=\"founder-timeline\" aria-label=\"Career highlights\">\n              <article class=\"founder-badge is-gold\">\n                <span aria-hidden=\"true\">🥇</span>\n                <strong>2019</strong>\n                <span>World Cup</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2021</strong>\n                <span>Tokyo Olympics</span>\n              </article>\n              <article class=\"founder-badge is-gold\">\n                <span aria-hidden=\"true\">🥇</span>\n                <strong>2022</strong>\n                <span>Eurobasket</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2023</strong>\n                <span>World Cup</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2024</strong>\n                <span>Paris Olympics</span>\n              </article>\n              <article class=\"founder-badge\">\n                <span aria-hidden=\"true\">🏀</span>\n                <strong>2025</strong>\n                <span>Eurobasket</span>\n              </article>\n            </div>\n            <div class=\"community-link founder-community\">\n              <a\n                href=\"https://www.skool.com/jorge-lorenzo-coach/about\"\n                target=\"_blank\"\n                rel=\"noopener noreferrer\"\n              >\n                <span>💡</span> Join my coaches community and let's take your analysis to the next\n                level\n              </a>\n            </div>\n          </div>\n        </div>\n      </section>", "origin": "<section class=\"origen-section\">\n        <h2 class=\"origen-title\">Built for the highest level of competition.</h2>\n        <div class=\"origen-gallery\">\n          <img\n            src=\"imagenes/origen1.jpg\"\n            alt=\"Jorge Lorenzo on the bench - Spanish National Team\"\n            class=\"origen-photo\"\n          />\n          <img\n            src=\"imagenes/origen2.jpg\"\n            alt=\"Jorge Lorenzo in elite competition\"\n            class=\"origen-photo\"\n          />\n        </div>\n      </section>", "video": "<div class=\"video-container\">\n          <iframe\n            src=\"https://player.mediadelivery.net/embed/768108/7b2cc016-3c38-459c-a8ea-4a455ce6f819?autoplay=false&amp;loop=false&amp;muted=false&amp;preload=true&amp;responsive=true\"\n            loading=\"lazy\"\n            allow=\"accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen\"\n            allowfullscreen\n            referrerpolicy=\"strict-origin-when-cross-origin\"\n            title=\"DrawSports - Presentation\"\n          ></iframe>\n        </div>", "footer": "\n      <div class=\"container\">\n        <p>&copy; 2026 DrawSports · Basketouch Solutions Spain SL</p>\n        <div class=\"legal-links\">\n          <a href=\"https://basketouch.com/privacy-policy\" target=\"_blank\" rel=\"noopener noreferrer\"\n            >Privacy Policy</a\n          >\n          <a href=\"https://drawsports.app/en/legal/cookies/\">Cookies</a>\n          <a href=\"#\" data-cookie-settings>Cookie preferences</a>\n          <a href=\"mailto:help@basketouch.com\">Support</a>\n          <a href=\"https://jorgelorenzo.coach/whatsapp\" target=\"_blank\" rel=\"noopener noreferrer\"\n            >News on WhatsApp</a\n          >\n          <a href=\"https://bio.jorgelorenzo.coach/\" target=\"_blank\" rel=\"noopener noreferrer\"\n            >About me</a\n          >\n        </div>\n      </div>\n    "}];
for(let variant of base)for(let key in variant)variant[key]=variant[key].replace(/src="imagenes\/(?:founder\/)?([^"]+)"/g,(m,f)=>'src="'+media[f]+'"')
let galleryTab=0,slide=0,stats=false,externalVideo=false
const tr=(a,b)=>en?b:a
const priceHref=()=>en?'https://drawsports.app/pro/planes/en/#plans':'https://drawsports.app/pro/planes/#planes'
const panelHref=()=>en?'https://panel.drawsports.app/en':'https://panel.drawsports.app/es'
const link=(href,label,cl='linkline')=>'<a class="'+cl+'" target="_blank" rel="noopener noreferrer" href="'+href+'">'+label+'</a>'
const blockTitle=(label,title)=>'<div class="section-intro founder-copy"><span class="eyebrow">'+label+'</span><h2>'+title+'</h2></div>'
function photo(index){
 const slides=all('[data-founder-slide]');slide=(index+slides.length)%slides.length
 slides.forEach((s,i)=>{s.classList.toggle('is-active',i===slide);s.hidden=i!==slide;let d=all('[data-founder-dots] button')[i];d.classList.toggle('is-active',i===slide);d.setAttribute('aria-pressed',i===slide)})
 $('[data-founder-caption]').textContent=slides[slide].dataset.caption
 $('#counter').textContent=(slide+1)+' / '+slides.length
}
function moduleData(){
return L([
['Clips',2,'Encuentra las posesiones que se repiten','Marca cada bloqueo directo mientras ves el partido. En la 5.0 podrás localizar los clips por notas, etiquetas o categorías y llevarlos a la misma lista.','Localiza tres bloqueos directos. ¿Cuántas veces llega tarde la ayuda?'],
['Freeze Frame',1,'Haz visible la segunda ayuda','Congela la acción justo antes del pase. En la 5.0 podrás ajustar la curva de la flecha en tres puntos para mostrar cómo llegar a la esquina.','Pausa antes de la continuación. Dibuja primero la ayuda y después la recuperación.'],
['Pizarra',3,'Pasa de la imagen al entrenamiento','Recrea la situación sin vídeo. Con la 5.0 podrás encadenar flechas del mismo estilo y ordenar cada variante en una página de la libreta.','Prepara dos páginas. En una, el pase va al pívot. En la otra, el balón acaba en la esquina.']
],[
['Clips',2,'Find the plays that keep happening','Tag each pick and roll as you watch. In 5.0, search by notes, tags or categories and add those possessions to one playlist.','Find three pick and rolls. How often was the help late?'],
['Freeze Frame',1,'Show the next rotation','Freeze the play just before the pass. In 5.0, adjust a curved arrow at three points to show the recovery to the corner.','Pause before the roll. Draw the help first, then the recovery.'],
['Whiteboard',3,'Take the play to practice','Recreate the situation without film. With 5.0 you can draw matching arrows in sequence and organize variations on separate pages.','Prepare two pages. On one, the pass goes to the roller. On the other, the ball ends up in the corner.']
])}
function gallery(i){
 galleryTab=i;let entries=moduleData(),[label,img,heading,description,lesson]=entries[i]
 all('.tabs button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
 $('#module').innerHTML='<div class="module-media"><button data-act="image" aria-label="'+L('Ampliar captura','Enlarge image')+'"><img src="'+assets[img]+'" alt="'+label+'"></button><small>'+L('Referencia de la versión actual · Ampliar ↗','Current version reference · Enlarge ↗')+'</small></div><div class="module-copy"><h3>'+heading+'</h3><p>'+description+'</p><b>'+L('Pruébalo en tu próxima sesión','Try it in your next session')+'</b><p>'+lesson+'</p>'+btn(L('Ver ejemplo táctico','See the play'),'step'+[0,1,2][i],true)+'</div>'
}
const available=true
function countLocal(key){
 if(key==='page_planes')window.dispatchEvent(new Event('drawsports:pricing'))
}
function finalReview(){
 const origin='https://drawsports.app/',page=origin+(en?'en/':'')
 const title=L('DrawSports 5.0 | Videoanálisis y pizarra táctica para iPad','DrawSports 5.0 | Video analysis and tactical whiteboard for iPad')
 document.title=title
 const desc=L('Analiza partidos, sigue jugadores y comparte tus correcciones desde el iPad. Descubre DrawSports 5.0 y sus siete herramientas para entrenadores.','Analyze game film, track players and share feedback from your iPad. Explore seven coaching tools in DrawSports 5.0.')
 $('meta[name=description]').content=desc
 $('meta[property="og:title"]').content=title
 $('meta[property="og:locale"]').content=en?'en_GB':'es_ES'
 $('meta[property="og:url"]').content=page
 $('link[rel=canonical]').href=page
 $('link[hreflang=es]').href=origin
 $('meta[property="og:description"]').content=desc
 $('.lang-switch').setAttribute('aria-label',L('Idioma','Language'))
 all('.lang-switch a').forEach(a=>{let u=new URL(location.href);u.pathname=a.lang==='en'?'/en/':'/';u.searchParams.delete('lang');u.searchParams.delete('vista');a.href=u.href;a.setAttribute('aria-label',a.lang==='es'?'Español':'English');if(a.lang===document.documentElement.lang)a.setAttribute('aria-current','page')})
 $('#copy .subtitle').textContent=L('Prepara una sesión de vídeo en tu iPad. Sigue al jugador, dibuja la corrección y enseña a tu equipo qué hacer en la próxima jugada.','Build a film session on your iPad. Track the player, draw the adjustment and show your team what to do on the next play.')
 $('#movie').setAttribute('aria-label',L('Ver la demostración completa de 45 segundos en español','Watch the full 45-second demo in English'))
 $('#copy .terms50').innerHTML=(available?'':'<strong>'+L('7 días gratis al lanzamiento. ','7 days free at launch. ')+'</strong>')+L('Plan individual para usuarios elegibles. Después, 99,99 €/año en España, IVA incluido. Renovación automática salvo cancelación. ','Eligible annual subscribers only. Then the annual price in your App Store. Renews automatically unless cancelled. ')+'<a href="#planes">'+L('Ver planes','See plans')+'</a>'
 $('#novedades .section-intro p').textContent=L('Del primer clip al vídeo que recibe tu equipo, sin cambiar de aplicación. Elige una herramienta para verla en acción.','Go from raw footage to a clip your team can use, all in one app. Choose a tool to see it in action.')
 const first=document.createElement('section')
 first.className='founder-copy wrap';first.id='firstF'
 const steps=L([['Elige una jugada','Importa tu partido o empieza con un ejemplo de la app. Recorta la posesión que quieres enseñar.','Ver videoanálisis',2],['Señala la decisión','Pausa justo antes del pase. Marca al defensor que sale a la ayuda y dibuja el espacio que deja libre.','Ver seguimiento',1],['Llévala al entrenamiento','Proyecta el clip al equipo o graba tu explicación y envíasela al jugador.','Ver exportación',6]],[['Choose a play','Import your game or start with an in-app example. Clip the possession you want to teach.','See video analysis',2],['Highlight the decision','Pause just before the pass. Track the help defender and mark the space they leave open.','See player tracking',1],['Take it to practice','Show the clip to the team or record your feedback and send it to the player.','See video export',6]])
 first.innerHTML='<span class="eyebrow">'+L('Para empezar','Getting started')+'</span><h2>'+L('Tu primer análisis en tres pasos','Your first breakdown in three steps')+'</h2><div class="stepsF">'+steps.map(([h,p,b],i)=>'<article><h3>0'+(i+1)+' · '+h+'</h3><p>'+p+'</p><button>'+b+' ↗</button></article>').join('')+'</div><div class="academyF"><p><b>DrawSports Academy · '+L('Clase gratuita','Free lesson')+'</b><br>'+L('¿Quién cubre la esquina cuando llega la ayuda? Resuelve una jugada paso a paso, sin registrarte.','Who covers the corner when help arrives? Work through a play step by step, no sign-up required.')+'</p>'+btn(L('Empezar la clase','Start the lesson'),'class0',true)+'</div>'
 $('#novedades').after(first)
 first.querySelectorAll('article button').forEach((b,i)=>b.onclick=()=>{countLocal('first_step_'+(i+1));all('#novedades .tabs button')[steps[i][3]].click();$('#module').scrollIntoView({block:'center'});$('#module .module-copy button').focus({preventScroll:true})})
 $('#jorge h2').textContent=L('De la élite a tu pista.','From elite competition to your court.')
 $('#jorge .founder-bio').textContent=L('Entreno desde los 16 años. He trabajado con equipos de formación y en la élite internacional.','I’ve coached since I was 16, from youth teams to international competition.')
 $('#jorge .founder-bio-secondary').textContent=L('Creé DrawSports porque necesitaba una pizarra táctica en el iPad a la altura del trabajo en pista. Hoy puedes pasar del vídeo a la pizarra y volver a la jugada en la misma app.','I built DrawSports because I needed an iPad whiteboard that could keep up with practice. Today you can move from film to the board and back to the play in the same app.')
 const included=L(['Videoanálisis','Seguimiento','Edición y dibujo','Pizarra táctica','Proyección','Grabación de voz','Exportación'],['Video analysis','Player tracking','Drawing and editing','Whiteboard','Projection','Voice recording','Export'])
 $('#planes .includes').outerHTML='<ul class="benefitsF">'+included.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
 const clubCard=$('#planes [data-act="plan1"]').closest('article')
 clubCard.querySelector('h3').insertAdjacentHTML('afterend','<div class="rate"><b>'+L('Desde 285 € al año','From €285 a year')+'</b><span>'+L('3 o 5 licencias · Gestión centralizada','3 or 5 licences · Centralized management')+'</span></div>')
 clubCard.querySelector('p').textContent=L('Prepara sesiones con el cuerpo técnico y coordina las correcciones entre categorías. El administrador gestiona los accesos desde el panel.','Prepare sessions with your staff and coordinate feedback across age groups. Your administrator manages access from one dashboard.')
 const faq=all('#faq details')
 faq[4].querySelector('p').textContent=L('Puedes importar, analizar, dibujar y exportar desde el iPad. El pack con CutSports es opcional para quienes también trabajan en Mac.','You can import, analyze, draw and export on iPad. The CutSports bundle is optional for coaches who also work on Mac.')
 faq[0].querySelector('p').textContent=L('Sí. Abre un ejemplo en DrawSports 5.0 para practicar. También puedes hacer la clase gratuita de esta página sin dejar tu correo.','Yes. Open an example in DrawSports 5.0 to practice, or try the free lesson on this page without entering an email.')
 faq[0].insertAdjacentHTML('beforeend',btn(L('Probar la clase','Try the lesson'),'class0',true))
 faq[3].querySelector('p').textContent=L('La App Store te indica si puedes probar el plan individual gratis durante 7 días. Después se cobran 99,99 € al año en España, IVA incluido. El plan se renueva automáticamente salvo cancelación. La prueba individual no se aplica a los planes para clubes.','The App Store shows whether you qualify for the individual 7-day trial and the local annual price that follows. The subscription renews automatically unless cancelled. The individual trial does not apply to club plans.')
 $('#clubes h2').textContent=L('Una misma forma de enseñar la jugada en todo el club.','One approach to teaching the game across your club.')
 $('#clubes .subtitle').textContent=L('Elige el tamaño de tu cuerpo técnico. Cada entrenador prepara su sesión en el iPad y el administrador gestiona las invitaciones y los accesos.','Choose your staff size. Each coach prepares sessions on iPad while the administrator manages invitations and access.')
 const prices=L(['285 €/año','450 €/año','A medida'],['€285/year','€450/year','Custom quote'])
 const detail=L(['95 € por licencia al año. Ideal para un entrenador y dos ayudantes.','90 € por licencia al año. Para repartir el análisis entre cinco entrenadores.','Cuéntanos cuántos entrenadores necesitan acceso y cómo se organizan los equipos.'],['€95 per licence per year. For a head coach and two assistants.','€90 per licence per year. Share analysis duties across five coaches.','Tell us how many coaches need access and how your teams work together.'])
 const opts=all('#clubes .choice')
 const set=i=>{$('#clubDetail').textContent=detail[i];$('#clubes [data-act=requestClub]').textContent=(i===2?L('Solicitar propuesta','Request a quote'):L('Solicitar demo','Request demo'))+' · '+opts[i].querySelector('h3').textContent}
 opts.forEach((b,i)=>{b.querySelector('h3').insertAdjacentHTML('afterend','<b>'+prices[i]+'</b>');b.addEventListener('click',()=>{set(i);countLocal('club_plan_'+['3','5','6plus'][i])})})
 $('#clubDetail').setAttribute('aria-live','polite');set(0)
 $('#clubes .grid').insertAdjacentHTML('afterend','<p class="taxF">'+L('Suscripción anual. Precios con IVA incluido en España.','Annual subscription. Prices include VAT in Spain. Check local taxes at checkout.')+'</p>')
 $('#clubes .wrap').insertAdjacentHTML('beforeend','<section class="exampleF"><span class="eyebrow">'+L('Ejemplo de uso','Sample workflow')+'</span><h2>'+L('Una semana de trabajo con el bloqueo directo','A week of coaching pick-and-roll defense')+'</h2><div class="stepsF">'+L([['Lunes · Dirección','Elegid una norma para defender el bloqueo y qué debe observar cada entrenador.'],['Miércoles · Entrenadores','Seleccionad dos posesiones por equipo y señalad cuándo debe llegar la ayuda.'],['Viernes · Pista','Proyectad los clips, pedid a los jugadores que expliquen la rotación y practicadla.']],[['Monday · Director','Agree on a coverage and what each coach should look for.'],['Wednesday · Coaches','Select two possessions per team and mark when help should arrive.'],['Friday · Practice','Show the clips, ask players to explain the rotation and rehearse it on court.']]).map(([a,b])=>'<article><h3>'+a+'</h3><p>'+b+'</p></article>').join('')+'</div><button class="btn btn-secondary">'+L('Ver demo de la app · 45 s','Watch the app demo · 45s')+'</button></section>')
 $('#clubes .exampleF button').onclick=()=>{countLocal('club_demo_video');$('#movie').click();$('#video92').innerHTML=btn(L('Pedir demo para el club','Request a club demo'),'requestClub')}
 $('#academy h2').textContent=L('¿Quién cubre la esquina?','Who covers the corner?')
 $('#academy .two p').textContent=L('Una clase gratuita en cinco pasos. Puedes abrirla aquí sin registrarte o pedirla por correo.','A free five-step lesson. Open it here without signing up or request it by email.')
 $('#academy [data-act=sendLesson]').textContent=L('Recibir por email','Email me the lesson')
 all('#rest img').forEach(x=>{x.decoding='async';if(!x.closest('#module'))x.loading='lazy'})
 $('#modal').setAttribute('aria-label',L('DrawSports · Vista de detalle','DrawSports · Detail view'))
 $('#modal .close').setAttribute('aria-label',L('Cerrar','Close'))
 all('#faq summary').forEach((b,i)=>b.addEventListener('click',()=>{if(!b.parentNode.open)countLocal('faq_'+(i+1))}))
}

function refine95(){
 window.cleanup95?.()
 const hero=$('#movie'), shell=document.createElement('div')
 shell.className='film95';hero.before(shell);shell.append(hero)
 const v=document.createElement('video')
 v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='none';v.poster='/media/cover.jpg';v.setAttribute('aria-hidden','true')
 hero.prepend(v)
 const control=document.createElement('button');control.id='motion95';shell.append(control)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),linkInfo=navigator.connection
 const light=()=>reduce.matches||linkInfo?.saveData||/2g|3g/.test(linkInfo?.effectiveType||'')
 let paused=light(),seen=true
 const label=()=>{control.textContent=v.paused?'▶':'Ⅱ';control.title=v.paused?L('Reproducir avance sin sonido','Play muted preview'):L('Pausar avance','Pause preview');control.setAttribute('aria-label',control.title)}
 const update=()=>{
 if(!seen||paused||document.hidden||modal.open||device.classList.contains('big')){v.pause();label();return}
 if(!v.getAttribute('src'))v.src='/media/Portada-94.mp4'
 v.play().catch(()=>{label()})
 }
 v.onplay=label;v.onpause=label;v.onerror=()=>{v.hidden=true;control.hidden=true}
 control.onclick=()=>{paused=!v.paused;countLocal(paused?'preview_pause':'preview_resume');update()}
 const pref=()=>{paused=light();update()}
 reduce.addEventListener('change',pref);linkInfo?.addEventListener('change',pref)
 const watch=new IntersectionObserver(entries=>{for(let x of entries){if(x.target===shell){seen=x.isIntersecting;update()}else if(x.isIntersecting){countLocal('view_'+x.target.id);watch.unobserve(x.target)}}},{threshold:.2})
 const observer=new MutationObserver(update)
 observer.observe(modal,{attributes:true,attributeFilter:['open']});observer.observe(device,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',update)
 window.cleanup95=()=>{watch.disconnect();observer.disconnect();v.pause();shell.remove();document.removeEventListener('visibilitychange',update);reduce.removeEventListener('change',pref);linkInfo?.removeEventListener('change',pref)}
 label();watch.observe(shell);update()
 $('#copy .subtitle').textContent=L('Analiza partidos, sigue jugadores y presenta tus correcciones al equipo. Todo en una sola app para iPad.','Analyze games, track players and present your feedback to the team. All in one iPad app.')
 const term=L('Plan anual individual para usuarios elegibles. Después, 99,99 €/año en España, IVA incluido.','For eligible individual annual subscribers. Then the annual price shown in your App Store.')
 $('#copy .terms50').innerHTML=(available?'':'<strong>'+L('7 días gratis al lanzamiento. ','7 days free at launch. ')+'</strong>')+term+' '+L('Renovación automática. ','Auto-renews. ')+'<a href="#planes">'+L('Ver planes','See plans')+'</a>'
 $('#jump').innerHTML=['novedades','opiniones','planes','faq'].map((id,i)=>'<a href="#'+id+'">'+L(['Funciones','Opiniones','Precios','Preguntas'],['Features','Reviews','Pricing','FAQ'])[i]+'</a>').join('')
 const group=$('.compact-details')
 function fold(name,node){const f=document.createElement('details');f.className='fold';f.innerHTML='<summary>'+name+'</summary>';f.append(node);group.prepend(f);return f}
 $('#needs92 .section-intro').remove()
 fold(L('Encuentra la herramienta para tu próxima sesión','Find the right tool for your session'),$('#needs92'))
 const academy=fold(L('DrawSports Academy · Clase gratuita','DrawSports Academy · Free lesson'),$('#academy'))
 if(location.hash==='#academy'||location.hash==='#clase')academy.open=true
 $('#story').append($('#jorge .founder-community'))
 $('#novedades .eyebrow').textContent=L('Del análisis a la pista','From film to court')
 $('#novedades h2').textContent=L('Un partido. Siete herramientas. Un solo iPad.','One game. Seven tools. One iPad.')
 $('#novedades h2').insertAdjacentHTML('afterend','<p>'+L('Encuentra la jugada, señala la decisión y comparte el vídeo con tu voz y tus dibujos sin cambiar de aplicación.','Find the play, highlight the decision and share the clip with your voice and drawings without switching apps.')+'</p>')
 const names=L(['Pausa','Seguimiento','Análisis','Proyección','Pizarra','Voz','Exportación'],['Freeze frame','Tracking','Analysis','Projection','Whiteboard','Voice','Export'])
 const module95=$('#module'),buttons=all('#novedades .tabs button')
 function move95(delta){
 const i=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')
 buttons[(i+delta+7)%7].click()
 }
 let touch=null
 module95.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
 module95.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.7)move95(dx<0?1:-1)},{passive:true})
 function arrows95(){
 let label=$('#module small')
 label.setAttribute('aria-live','polite')
 for(let n of [-1,1]){
 let b=document.createElement('button');b.type='button';b.className='step95';b.textContent=n===-1?'←':'→';b.setAttribute('aria-label',n===-1?L('Función anterior','Previous feature'):L('Función siguiente','Next feature'));b.onclick=()=>{move95(n);all('.step95')[n===-1?0:1].focus({preventScroll:true})}
 if(n===-1)label.prepend(b);else label.append(b)
 }
 }
 buttons.forEach(b=>b.addEventListener('click',arrows95));arrows95()
 const card=$('#planes .individual')
 $('#planes h2').textContent=L('¿Entrenas por tu cuenta o en un club?','Coaching on your own or with a club?')
 card.querySelector('h3').textContent=L('Entrenador individual','Individual coach')
 card.querySelector('.rate').innerHTML=en?'<b>7 days free'+(available?'':' at launch')+'</b><span>Then your local annual price</span>':'<b>99,99 € al año</b><span>Equivale a 8,33 €/mes · IVA incluido en España</span>'
 card.querySelector('p').textContent=L('7 días gratis '+(available?'':'al lanzamiento ')+'para usuarios elegibles. Un cobro anual al terminar la prueba. Renovación automática salvo cancelación.','Eligible subscribers only. Apple shows your price before you confirm. Billed annually after the trial. Renews automatically unless cancelled.')
 card.querySelector('.includes').innerHTML='<summary>'+L('Las 7 herramientas incluidas','All 7 tools included')+'</summary><ul>'+names.map(n=>'<li>'+n+'</li>').join('')+'</ul>'
 const club=$('#planes [data-act=plan1]')
 club.textContent=L('Ver licencias y pedir una demo →','Explore licences and request a demo →')
 $('#sticky-cta').removeAttribute('role')
 if(!available){$('#sticky-cta').onclick=e=>{e.preventDefault();act('notify')}}
 const faq=$('#faq details:last-child')
 faq.insertAdjacentHTML('beforebegin','<details><summary>'+L('¿Puedo cancelar antes del primer cobro?','Can I cancel before my first payment?')+'</summary><p>'+L('Sí. En tu iPad, abre Ajustes → tu nombre → Suscripciones → DrawSports. Revisa la fecha de renovación que indica Apple y cancela con antelación.','Yes. On iPad, open Settings → your name → Subscriptions → DrawSports. Check the renewal date shown by Apple and cancel in advance.')+'</p></details>')
 for(const id of ['novedades','planes','opiniones'])watch.observe($('#'+id))
}

function sales92(){
 const action=available?L('Prueba 7 días gratis','Start your 7-day free trial'):L('Avísame del lanzamiento','Notify me at launch')
 const offer=L('7 días gratis al lanzamiento','7 days free at launch')
 const terms=L('Plan individual para usuarios elegibles. Después, 99,99 €/año en España, IVA incluido. Renovación automática salvo cancelación.','Eligible annual subscribers only. Then the annual price shown in your local App Store. Renews automatically unless cancelled.')
 const main=$('#copy .hero-buttons .btn')
 const cta=spot=>{let b=main.cloneNode(true);b.dataset.spot=spot;return b}
 main.dataset.spot='hero'
 $('#copy .subtitle').textContent=L('Convierte el partido en una sesión de vídeo para tu equipo. Sigue a un jugador, dibuja la corrección y compártela desde tu iPad.','Turn game film into a session your team can learn from. Track a player, draw the adjustment and share it from your iPad.')
 $('#copy .terms50').innerHTML=(available?'':'<strong>'+offer+'</strong> · ')+terms
 $('#copy .existing')?.remove()
 $('#movie span').textContent=L('▶　Ver en acción · 45 s','▶　See it in action · 45s')
 const short=$('#copy .btn-secondary')
 short.textContent=L('▷ Resumen de 15 s','▷ 15s highlights')
 short.className='short92'
 const jump=$('#jump')
 jump.insertAdjacentHTML('afterbegin','<a href="#needs92">'+L('Tu sesión','Your session')+'</a>')
 const needs=document.createElement('section')
 needs.id='needs92';needs.className='wrap block founder-copy'
 needs.innerHTML='<div class="section-intro"><span class="eyebrow">'+L('Tu próxima sesión','Your next session')+'</span><h2>'+L('Menos tiempo preparando vídeo. Más tiempo entrenando.','Less time preparing film. More time coaching.')+'</h2></div><div class="choices"></div>'
 $('#novedades').before(needs)
 const problems=L([['¿Dónde estaba esa jugada?','Buscar por etiqueta',2],['¿Qué pase no vimos?','Congelar la imagen',0],['¿Quién llega a la ayuda?','Seguir al defensor',1],['¿Cómo lo explico al grupo?','Proyectar desde el iPad',3],['¿Cómo corrijo a un jugador a distancia?','Grabar mi voz',5]],[['Where was that play?','Find it by tag',2],['Which pass did we miss?','Freeze the frame',0],['Who rotates to help?','Track the defender',1],['How do I show the team?','Present from iPad',3],['How do I coach between sessions?','Record feedback',5]])
 problems.forEach(([q,t,i])=>{let b=document.createElement('button');b.innerHTML='<b>'+q+'</b><span>'+t+'</span>';b.onclick=()=>{countLocal('need_'+i);$('#novedades .tabs').children[i].click();$('#novedades').scrollIntoView()};needs.lastChild.append(b)})
 $('#novedades h2').textContent=L('De la jugada a la corrección.','From game film to feedback.')
 const path=document.createElement('div')
 path.className='path92';short.remove();path.append(cta('features'));$('#module').after(path)
 const details=$('.compact-details')
 $('#academy').after(details)
 const demo=document.createElement('details');demo.className='fold';demo.id='mini92'
 demo.innerHTML='<summary>'+L('Prueba el iPad interactivo · Jugada ilustrativa de 12 s','Try the interactive iPad · 12s sample play')+'</summary>'
 demo.append($('#mini50'));details.prepend(demo)
 $('#demoNote').replaceChildren()
 const founder=$('#jorge')
 $('#opiniones').before(founder)
 $('#story summary').textContent=L('Los orígenes de DrawSports','How DrawSports began')
 $('#copy .byline').onclick=null
 $('#jorge .founder-eyebrow').textContent=L('Jorge Lorenzo · Campeón del Mundo y del EuroBasket','Jorge Lorenzo · World Cup and EuroBasket champion')
 $('#jorge .founder-bio').textContent=L('Soy entrenador desde los 16 años. He trabajado con equipos de formación y en la élite internacional.','I’ve coached since I was 16, from youth teams to international competition.')
 const social=document.createElement('div');social.className='path92 wrap';social.append(cta('reviews'));$('#opiniones .wrap').append(social)
 const card=$('#planes .individual')
 card.querySelector('p').textContent=(available?L('7 días gratis','7 days free'):offer)+L(' para usuarios elegibles. IVA incluido en España. Renovación automática salvo cancelación.',' for eligible subscribers. Your local price applies. Renews automatically unless cancelled.')
 if(en)card.querySelector('.rate').innerHTML='<b>Annual plan</b><span>See your local price on the App Store.</span>'
 else card.querySelector('.rate span').textContent='Equivale a 8,33 € al mes. Pago anual.'
 const badge=card.querySelector('.app-store-badge')
 if(available)badge.replaceWith(cta('pricing'))
 else{badge.before(cta('pricing'));badge.className='linkline';badge.textContent=L('Versión actual en App Store ↗','Current version on the App Store ↗')}
 const club=$('#planes [data-act="plan1"]')
 club.closest('article').querySelector('p').textContent=L('Coordina a tus entrenadores, comparte criterios de análisis y gestiona 3 o 5 licencias desde un solo panel.','Bring your coaches together around a common approach to film and manage 3 or 5 licences in one dashboard.')
 club.textContent=L('Ver opciones para mi club →','Explore club plans →')
 $('#faq .btn')?.remove()
 const last=$('.final .hero-buttons')
 last.replaceChildren(cta('final'));last.insertAdjacentHTML('afterend','<small>'+(available?'':offer+'. ')+terms+'</small>')
 $('.final .app-store-badge')?.remove()
 $('#sticky-cta').textContent=action;$('#sticky-cta').dataset.spot='sticky'
 if(available){$('#sticky-cta').href=main.href;$('#sticky-cta').target='_blank';$('#sticky-cta').rel='noopener';$('#sticky-cta').onclick=null}
 if(available)all('#faq p').forEach(p=>p.textContent=p.textContent.replace('Podrás','Puedes').replace('You’ll be able to','You can'))
 all('#novedades .tabs button').forEach((b,i)=>b.addEventListener('click',()=>countLocal('feature_'+(i+1))))
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-spot]')
 if(b)countLocal('cta_'+b.dataset.spot)
 if(e.target.closest('#module [data-screenshot]'))countLocal('zoom_'+$('#module img').src.split('/').pop())
 if(e.target.closest('#mini50 [data-act=demo]'))countLocal('interactive_ipad')
},true)
document.addEventListener('play',e=>{
 if(e.target.tagName!=='VIDEO'||e.target.id==='loop95'||e.target.closest('#movie')||e.target.dataset.tracked)return
 const name=e.target.currentSrc.split('/').pop().split('.')[0]
 e.target.dataset.tracked='1';countLocal('play_'+name)
 e.target.onended=()=>countLocal('completed_'+name)
},true)

function proposal(){
 requestAnimationFrame(updateSticky);updateStickyLater();function updateStickyLater(){setTimeout(updateSticky,100)}
 const clips=['B-Redes-Impact-V1','01-Edits-V3','02-Video-Analysis-V2','03-Video-Projection-V2','04-Tactical-Whiteboard-V1',L('A-Principal-ES','A-Principal-V6'),'05-Video-Export-V1']
 const names=L(['Pausa','Seguimiento','Análisis','Proyección','Pizarra','Voz','Exportación'],['Freeze frame','Tracking','Analysis','Projection','Whiteboard','Voice','Export'])
 const heads=L(['Convierte un instante en una explicación','Haz visible lo que ocurre lejos del balón','Encuentra las jugadas que necesitas','Convierte el vestuario en una sala de vídeo','Dibuja la solución','Tu explicación, incluso cuando no estás','Lleva la corrección hasta el jugador'],['Pause before the pass','Reveal the action away from the ball','Find the plays that matter','Turn the locker room into a film room','Draw the solution','Coach beyond practice with your voice','Share the adjustment'])
 const desc=L(['Pregunta a tu equipo quién queda libre. Dibuja la línea de pase y deja correr el vídeo para comprobar la respuesta.','Destaca al jugador que abandona la esquina. Sigue su recorrido mientras el balón cambia de lado.','Etiqueta los bloqueos directos y compara cómo responde tu defensa en distintas posesiones.','Controla la reproducción desde el iPad. Para la jugada en el momento en que tu equipo tiene que decidir.','Pasa del vídeo a la pizarra y muestra dónde debe colocarse cada jugador cuando llega la segunda ayuda.','Graba tu explicación sobre la jugada para que cada jugador pueda repasarla antes del entrenamiento.','Añade el logo del club y exporta el vídeo con las correcciones que quieres que recuerden.'],['Ask who is open. Draw the passing lane, then play the clip to reveal the answer.','Highlight the player leaving the corner. Follow their path as the ball moves across the floor.','Tag pick-and-rolls and compare your coverage across possessions.','Control playback from your iPad. Stop at the moment your team has to make a decision.','Move from film to the board and show where to go when the second defender helps.','Record your explanation over the play so players can revisit it before practice.','Add your club logo and export the clip with the adjustments you want players to remember.'])
 const movie=i=>{stop();popup('<div class="wide50"><p>'+(i===5?L('DrawSports 5.0 en acción','DrawSports 5.0 in action'):i===0?L('Resumen','Overview'):heads[i])+L(i===5?' · Vídeo en español':' · Vídeo en inglés',' · English')+'</p><video controls autoplay playsinline src="/media/'+clips[i]+'.mp4?v=7"></video><div class="path92" id="video92"></div></div>');let b=$('#copy .hero-buttons .btn').cloneNode(true);b.dataset.spot='video';b.onclick=()=>modal.close();$('#video92').append(b)}
 const img=i=>'/media/'+(en?'EN':'ES')+'0'+(i+1)+'.jpg'
 $('#movie')?.remove()
 device.insertAdjacentHTML('beforebegin','<button id="movie"><img src="/media/cover.jpg" alt="DrawSports 5.0"><span>▶　'+L('Ver demo','Watch demo')+' · 45 s</span></button>')
 $('#movie').onclick=()=>movie(5)
 $('#demoNote').innerHTML='<button data-act="demo">'+L('Probar la jugada interactiva · 12 s','Try the interactive play · 12s')+' ↗</button>'
 $('#copy .subtitle').textContent=L('Analiza el partido, sigue a un jugador y dibuja la corrección sobre el vídeo. Todo desde tu iPad.','Break down game film, track a player and draw the adjustment on the video. All on your iPad.')
 const demo=$('#copy [data-act=demo]')
 demo.removeAttribute('data-act');demo.textContent=L('▷ Ver en 15 s','▷ Watch in 15s');demo.onclick=()=>movie(0)
 const cta=L('Prueba 7 días gratis','Start your 7-day free trial')
 const terms=L('Para usuarios elegibles del plan individual. Después, 99,99 €/año en España, IVA incluido. Renovación automática salvo cancelación.','Eligible individual annual subscribers only. Then the local annual price shown by Apple. Renews automatically unless cancelled.')
 const offer=available?L('7 días gratis','7 days free'):L('7 días gratis al lanzamiento','7 days free at launch')
 $('#copy .hero-buttons').insertAdjacentHTML('afterend','<p class="terms50"><strong>'+offer+'</strong> · '+terms+'</p>')
 if(available){$('#copy .hero-buttons a').textContent=cta;$('#sticky-cta').textContent=cta;$('.final a').textContent=cta}
 $('.individual p').textContent=offer+'. '+terms
 const faq=all('#faq details')
 faq[3].querySelector('summary').textContent=L('¿Cómo funcionan los 7 días gratis?','How does the 7-day free trial work?')
 faq[3].querySelector('p').textContent=terms+L(' Consulta la oferta en la App Store y gestiona la cancelación en Ajustes → tu nombre → Suscripciones.','Check your offer in the App Store and manage cancellation in Settings → your name → Subscriptions.')
 faq.at(-1).querySelector('summary').textContent=L('¿Conservo mi licencia Lifetime?','Can I keep my Lifetime licence?')
 faq.at(-1).querySelector('p').textContent=L('Sí. Las licencias Lifetime adquiridas se mantienen. Esta modalidad ya no está disponible para nuevas compras.','Yes. Existing Lifetime licences remain valid. Lifetime is closed to new purchases.')
 $('#novedades h2').textContent=L('Del primer clip al vídeo que recibe tu equipo.','From the first clip to the film your team receives.')
 const tabs=$('#novedades .tabs')
 tabs.innerHTML=names.map(n=>'<button>'+n+'</button>').join('')
 const demos=[
  ['01-Freeze',19],['02-Tracking',17],['03-Analysis',17.8],
  ['04-Projection',20],['05-Whiteboard',20],
  ['06-Voice',19.2],['07-Export',19]
 ]
 let releaseDemo=()=>{}
 function show(i){
  releaseDemo()
  const [file,duration]=demos[i],src='/media/tools/'+file+'-'+L('ES','EN')+'.mp4'
  Array.from(tabs.children).forEach((b,k)=>{b.setAttribute('aria-pressed',k===i);b.onclick=()=>show(k)})
  const seconds=L(String(duration).replace('.',',')+' s',duration+'s')
  $('#module').innerHTML='<div class="module-media"><button type="button" style="position:relative;cursor:pointer" aria-haspopup="dialog" aria-label="'+L('Ver vídeo · ','Watch video · ')+heads[i]+'"><img src="'+img(i)+'" alt="'+heads[i]+'" style="aspect-ratio:4/3;object-fit:contain"><video muted playsinline preload="none" aria-hidden="true" data-tracked="1" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#08090d;pointer-events:none;opacity:0;border-radius:10px"></video></button><small>0'+(i+1)+' / 07 <button type="button" data-screenshot aria-haspopup="dialog" style="width:auto;display:inline-block;font:inherit;color:inherit;min-height:24px;padding:0 4px">'+L('Ampliar captura','Enlarge screenshot')+' ↗</button></small></div><div class="module-copy"><h3>'+heads[i]+'</h3><p>'+desc[i]+'</p><button class="btn btn-primary">▷ '+L('Ver vídeo · ','Watch video · ')+seconds+'</button></div>'
  const frame=$('#module .module-media button'),clip=frame.querySelector('video')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let paused=reduced
  function control(right){
   const b=document.createElement('button')
   b.type='button'
   b.style.cssText='position:absolute;right:'+right+'px;bottom:67px;display:grid;place-items:center;cursor:pointer;background:#0b0c11dc;color:white;border:1px solid #ffffff60;border-radius:50%;width:38px;height:38px;font-size:16px'
   frame.parentElement.append(b)
   return b
  }
  const pause=control(24),sound=control(70)
  function update(){
   pause.textContent=clip.ended?'↻':clip.paused?'▶':'Ⅱ'
   pause.title=clip.ended?L('Repetir','Replay'):clip.paused?L('Reproducir','Play'):L('Pausar','Pause')
   pause.setAttribute('aria-label',pause.title)
   if(!sound)return
   sound.title=clip.muted?L('Activar sonido','Unmute'):L('Silenciar','Mute')
   sound.setAttribute('aria-label',sound.title)
   sound.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="'+(clip.muted?'M16 10l5 5m0-5-5 5':'M16 8q4 4 0 8M19 5q7 7 0 14')+'"/></svg>'
  }
  function run(){
   if(!clip.hasAttribute('src'))clip.src=src
   clip.play().catch(update)
  }
  clip.muted=true
  clip.onplaying=()=>{clip.style.opacity=1;update()}
  clip.onpause=clip.onended=update
  pause.onclick=()=>{paused=!clip.paused;if(paused)clip.pause();else run()}
  if(sound)sound.onclick=()=>{
   clip.muted=!clip.muted
   if(!clip.muted){paused=false;clip.currentTime=0;run()}
   update()
  }
  update()
  const observer=new IntersectionObserver(([entry])=>{
   if(!clip.isConnected)return
   if(entry.intersectionRatio<.45){clip.pause();clip.muted=true;update()}
   else if(!paused&&!clip.ended&&!modal.open)run()
  },{threshold:[0,.45]})
  observer.observe(frame)
  releaseDemo=()=>{observer.disconnect();clip.pause();clip.removeAttribute('src');clip.load()}
  $('#module [data-screenshot]').onclick=()=>{clip.pause();popup('<div class="wide50"><img src="'+img(i)+'" alt="'+heads[i]+'"></div>')}
  frame.onclick=$('#module .module-copy button').onclick=()=>{
   clip.pause();stop()
   popup('<div class="wide50"><p>'+heads[i]+'</p><video controls autoplay playsinline src="'+src+'"></video><div class="path92" id="video92"></div></div>')
   const b=$('#copy .hero-buttons .btn').cloneNode(true)
   b.dataset.spot='video';b.onclick=()=>modal.close();$('#video92').append(b)
  }
 }
 show(0)
 $('#module').insertAdjacentHTML('afterend','<div id="mini50"><b>'+L('Explora una jugada ilustrativa','Explore a sample play')+'</b>'+btn(L('Abrir iPad interactivo','Open interactive iPad'),'demo',true)+'<button id="compareNow"></button></div>')
 $('#compareNow').onclick=()=>{zoom();startComparison()}
 endComparison()
 all('[data-act=video]').forEach(b=>{b.removeAttribute('data-act');b.textContent=L('▷ Ver demo de DrawSports 5.0','▷ Watch the DrawSports 5.0 demo');b.onclick=()=>movie(5)})
 all('.disclaimer').filter(x=>/validaci|validation|being validated|still being/i.test(x.textContent)).forEach(x=>x.textContent=L('Ejemplo ilustrativo sobre una imagen fija','Illustration using a still frame'))
}

function commercial(){
 const badge=$('#copy .app-store-badge'),store=badge.href
 const copy=$('#copy')
 copy.querySelector('.subtitle').textContent=available?L('Analiza partidos, sigue jugadores y explica cada detalle desde tu iPad, sin depender de un ordenador.','Analyze games, track players and teach every detail from your iPad. No computer needed.'):L('Prepara clips, dibuja el ajuste y enséñalo al equipo desde tu iPad. Conoce el seguimiento que llega en la 5.0.','Clip a play, draw the adjustment and present it on iPad. Preview player tracking in 5.0.')
 copy.querySelector('[data-act="demo"]').textContent=L('▷ Ver la jugada','▷ Watch the play')
 const rate=$('#planes .rate')
 if(!en)rate.innerHTML='<b>99,99 € al año</b><span>Equivale a 8,33 €/mes. Un solo cobro anual.</span>'
 const card=$('#planes .individual')
 card.querySelector('p').textContent=L('Referencia del plan anual en España, IVA incluido. Apple muestra las condiciones vigentes de tu país.','VAT included in Spain. Check your local price and subscription terms in the App Store.')
 card.querySelector('.app-store-badge').insertAdjacentHTML('beforebegin','<details class="includes"><summary>'+L('¿Qué puedo hacer?','What can I do?')+'</summary><ul>'+L(['Importar partidos y organizar clips.','Congelar la imagen y dibujar la corrección.','Diseñar jugadas en la pizarra.','Proyectar la sesión y exportar el vídeo.'],['Import games and organize clips.','Freeze a frame and draw the adjustment.','Sketch plays on the whiteboard.','Present and export your clips.']).map(x=>'<li>'+x+'</li>').join('')+'</ul></details>')
 all('.signature .storeReviews').forEach(a=>{a.className='reviewTarget';a.setAttribute('aria-label',a.textContent+' · '+a.parentElement.querySelector('b').textContent)})
 const disclaimer=$('#opiniones .disclaimer')
 disclaimer.querySelector('a').classList.add('reviewLink')
 const faq=$('#faq details:last-child')
 faq.querySelector('summary').textContent=L('¿Qué puedo utilizar hoy?','What can I use today?')
 faq.querySelector('p').textContent=L('La versión de la App Store ya permite preparar clips, dibujar y proyectar. Comprueba en la tienda qué versión puedes descargar y las condiciones de tu licencia.','The current App Store version supports clips, drawing and presentation. Check the store for the version and license terms available to you.')
 if(available){
 copy.querySelector('.eyebrow').textContent=L('Nueva versión · DrawSports 5.0','New release · DrawSports 5.0')
 copy.querySelector('.existing').remove()
 all('[data-act=notify]').forEach(b=>b.outerHTML=link(store,L('Ver en App Store ↗','View on App Store ↗'),'btn'))
 $('#sticky-cta').textContent=L('Ver en App Store ↗','View on App Store ↗')
 $('#sticky-cta').onclick=()=>window.open(store,'_blank','noopener')
 $('#sticky-cta').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#sticky-cta').click()}}
 $('.final h2').textContent=L('Prepara tu próxima sesión en el iPad.','Prepare your next session on iPad.')
 $('.final .app-store-badge').remove()
 $('#faq details:nth-last-child(2) p').textContent=L('Consulta la ficha de Apple para confirmar el precio anual y las modalidades de tu mercado.','See your local App Store listing for available plans and prices.')
 $('#faq details').querySelector('p').textContent=L('En la 5.0 puedes practicar con ejemplos antes de importar tu partido.','In 5.0 you can practice with examples before importing your own game.')
 all('#rest details p,#rest .module-copy p').forEach(p=>{if(!p.children.length)p.textContent=p.textContent.replaceAll('podrás','puedes').replaceAll('reunirá','reúne').replaceAll('will bring','brings')})
 }
 $('#clubes h2').textContent=L('Mejora cómo entrena tu club.','Give every coach a shared approach.')
 $('#clubes .subtitle').textContent=L('Acordad qué corregir, preparad los clips y llevad el mismo criterio a cada equipo. Gestiona las licencias desde un único panel.','Agree on coaching cues, prepare clips and bring a consistent approach to every team. Manage licenses in one dashboard.')
 $('#clubes .clubAction').insertAdjacentHTML('afterend','<details class="clubAgenda"><summary>'+L('¿Qué veremos en la demostración?','What will we cover?')+'</summary><ol>'+L(['Coordinación · Elegimos una acción que trabaje todo el club.','Entrenadores · Mostramos cómo preparar y proyectar la corrección en el iPad.','Dirección · Revisamos altas, accesos y licencias según el tamaño del cuerpo técnico.'],['Choose a play to teach across teams.','Prepare and present the adjustment on iPad.','Review access, administration and license options.']).map(t=>'<li>'+t+'</li>').join('')+'</ol></details>')
}

function launch(){
 const copy=$('#copy'),note=$('#demoNote')
 copy.querySelector('.subtitle').textContent=L('Analiza el partido, sigue a un jugador y dibuja la corrección en tu iPad.','Break down the game, track a player and draw the adjustment on the film. All on your iPad.')
 copy.querySelector('[data-act=notify]').textContent=L('Avísame del lanzamiento','Notify me at launch')
 copy.querySelector('[data-act=demo]').innerHTML='▷ '+L('Ver demo','Watch demo')
 copy.querySelector('.byline img').outerHTML='<span class="portrait">'+copy.querySelector('.byline img').outerHTML+'</span>'
 let comparison=$('#split')
 if(!comparison){
  $('.court').insertAdjacentHTML('beforeend','<div id="split" hidden><div class="divider"><b>‹ ›</b></div><input id="wipe" type="range" min="0" max="100" step="1" value="50"></div>')
  comparison=$('#split')
  $('#wipe').oninput=wipeView
  $('#wipe').onpointerdown=e=>e.stopPropagation()
  device.addEventListener('click',e=>{if(e.target.closest('.palette,.playbar'))endComparison()},true)
 }
 endComparison()
 $('#wipe').setAttribute('aria-label',L('Porcentaje de imagen original','Original image percentage'))
 let toggle=document.createElement('button')
 toggle.id='compareNow'
 note.replaceChildren(toggle)
 toggle.onclick=()=>comparison.hidden?startComparison():endComparison()
 note.insertAdjacentHTML('beforeend','<small>'+L('Ejemplo ilustrativo · 12 s','Illustrative example · 12 sec')+'</small>')
 endComparison()
 let proof=document.createElement('a')
 proof.id='earlyReview';const reviewURL='https://apps.apple.com/es/app/drawsports/id6756434573?l=en-GB'
 proof.href=reviewURL;proof.target='_blank';proof.rel='noopener noreferrer'
 const reviewLabel=L('Ver reseñas en la App Store ↗','Read reviews on the App Store ↗')
 proof.title=reviewLabel
 all('.review .signature').forEach(sig=>sig.insertAdjacentHTML('beforeend',link(reviewURL,reviewLabel,'storeReviews')))
 $('#opiniones .disclaimer').innerHTML=L('Opiniones personales sobre versiones anteriores de DrawSports. Traducción del inglés. ','Personal opinions about earlier versions of DrawSports. ') +link(reviewURL,reviewLabel)

 proof.innerHTML='<span class="stars" aria-label="5 / 5">★★★★★</span><span>“'+L('Ahora trabajo mucho más rápido con los partidos.','Now it’s much faster to work with games.')+'”</span><b>Javier Lombardía · '+L('Infantil A, Real Madrid','Real Madrid, Infantil A')+'</b><span class="linkline">'+reviewLabel+'</span>'
 $('#earlyReview')?.remove()
 $('#jump').after(proof)
 $('#jump').innerHTML=['novedades','opiniones','planes','academy','faq'].map((id,i)=>'<a href="#'+id+'">'+L(['Funciones','Opiniones','Licencias','Academy','Preguntas'],['Features','Reviews','Plans','Academy','FAQ'])[i]+'</a>').join('')
 $('#clubNav')?.remove()
 let clubNav=document.createElement('a')
 clubNav.id='clubNav';clubNav.href='#clubes';clubNav.textContent=L('Clubes','Clubs')
 $('#nav > a').after(clubNav)
 clubNav.onclick=e=>{e.preventDefault();if($('.site-header.is-nav-open'))$('.nav-toggle').click();clubOpen()}
 $('#planes .individual .rate').innerHTML=L('<b>99,99 € al año</b><span>Menos de 2 € por semana · Pago anual</span>','<b>Individual subscription</b><span>See local pricing on the App Store.</span>')
 $('#planes .individual p').textContent=L('Plan anual actual en España. Consulta en Apple los precios de tu país.','Analyze, draw and present on iPad. Apple manages your subscription.')
 let club=$('#planes [data-act="plan1"]')
 club.textContent=L('Ver la solución para clubes →','Explore team licenses →')
 club.parentElement.querySelector('p').textContent=L('Prepara una sesión con tu cuerpo técnico y gestiona las licencias desde un único panel.','Prepare a session with your staff and manage licenses in one dashboard.')
 club.parentElement.querySelector('.linkline').remove()
 $('#academy h2').textContent=L('Tu primer análisis en cinco pasos','Your first breakdown in five steps')
 $('#academy .two p').textContent=L('Clase gratuita. Decide cuándo parar el vídeo, señala la ayuda y prepara una pregunta para tu equipo.','Free lesson. Choose when to pause, highlight the help and prepare a question for your team.')
 $('#academy [data-act="class0"]').textContent=L('Empezar la clase','Start the lesson')
 $('#faq details:last-child').insertAdjacentHTML('beforebegin','<details><summary>'+L('¿Necesito un ordenador?','Do I need a computer?')+'</summary><p>'+L('Puedes importar, analizar, dibujar y exportar desde el iPad. El pack con CutSports es opcional para quienes también trabajan en Mac.','Import, analyze, draw and export on your iPad. The CutSports bundle is optional for coaches who also work on Mac.')+'</p></details>')
 $('#novedades h2').textContent=L('Una jugada. Tres formas de enseñarla.','One play. Three ways to teach it.')
 $('#novedades .eyebrow').textContent=L('Del vídeo a la pista','From film to court')
 $('#story summary').textContent=L('Conoce a Jorge Lorenzo, creador de DrawSports','Meet Jorge Lorenzo, creator of DrawSports')
 $('#story').before($('#sportsPanel'))
 $('#sticky-cta').textContent=L('Avísame del lanzamiento','Notify me at launch')
 $('#sticky-cta').removeAttribute('href')
 $('#sticky-cta').setAttribute('role','button');$('#sticky-cta').tabIndex=0
 $('#sticky-cta').onclick=()=>act('notify')
 $('#sticky-cta').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act('notify')}}
 if(!$('#clubes')){$('main').insertAdjacentHTML('afterend','<section id="clubes" hidden></section>')}
 clubPage()

}
function wipeView(){
 let x=+$('#wipe').value
 $('#split').style.setProperty('--pos',x+'%')
 $('.court>svg').style.clipPath='inset(0 0 0 '+x+'%)'
 $('#wipe').setAttribute('aria-valuetext',x+'% '+L('original','original')+', '+(100-x)+'% '+L('con dibujos','annotated'))
}
function startComparison(){
 stop();enabled.fill(true);seek.value=105;frame()
 $('#split').hidden=false;$('#wipe').value=43;wipeView()
 $('#compareNow').textContent=L('Cerrar comparador','Close comparison')
 $('#compareNow').setAttribute('aria-pressed','true')
 if($('#demoNote small'))$('#demoNote small').textContent=L('Desliza la línea · Original a la izquierda','Drag the line · Original on the left')
 $('#wipe').focus({preventScroll:true})
}
function endComparison(){
 if(!$('#split'))return
 $('#split').hidden=true;$('.court>svg').style.clipPath=''
 if($('#compareNow')){
 $('#compareNow').textContent=L('↔  Comparar antes y después','↔  Compare before and after')
 $('#compareNow').setAttribute('aria-pressed','false')
 if($('#demoNote small'))$('#demoNote small').textContent=L('Ejemplo ilustrativo · 12 s','Illustrative example · 12 sec')
 }
}
function clubPage(){
 let t=L(['Una misma herramienta para todo tu cuerpo técnico.','Revisa una posesión con tus ayudantes y lleva la misma corrección al entrenamiento.','3 licencias','Para un entrenador y dos ayudantes.','5 licencias','Para un cuerpo técnico más amplio.','Más de 5','Prepara una consulta a medida para tu club.'],['One tool for your entire coaching staff.','Review a possession with your assistants and take the same adjustment to practice.','3 licenses','For a coach and two assistants.','5 licenses','For a larger coaching staff.','More than 5','Prepare a tailored request for your club.'])
 $('#clubes').innerHTML='<div class="wrap block founder-copy"><button id="backClub">← DrawSports</button>'+blockTitle(L('Clubes y equipos','Clubs and teams'),t[0])+'<p class="subtitle">'+t[1]+'</p><div class="grid">'+[2,4,6].map((n,i)=>'<button class="feature-card choice" aria-pressed="'+(i===0)+'"><h3>'+t[n]+'</h3><span>'+t[n+1]+'</span></button>').join('')+'</div><div class="clubAction"><p id="clubDetail" aria-live="polite"></p>'+btn(L('Solicitar una demostración','Request a demo'),'requestClub')+' '+link(priceHref(),L('Consultar precios ↗','View pricing ↗'),'btn btn-secondary')+'</div></div>'
 let options=all('.choice')
 options.forEach((b,i)=>b.onclick=()=>{
 options.forEach(c=>c.setAttribute('aria-pressed',c===b))
 $('#clubDetail').textContent=i===2?L('Indica cuántos entrenadores necesitan acceso.','Tell us how many coaches need access.'):L('El administrador invita a los entrenadores y gestiona los accesos desde el panel.','The administrator invites coaches and manages access from the dashboard.')
 })
 options[0].click();$('#backClub').onclick=clubClose
}
function clubOpen(change=true){
 stop();endComparison();$('main').hidden=true;$('#clubes').hidden=false;$('#sticky-cta').hidden=true
 if(change&&location.hash!=='#clubes')history.pushState(null,'','#clubes')
 window.scrollTo({top:0,behavior:'instant'})
}
function clubClose(){
 history.replaceState(null,'','#planes');routeClub();$('#planes').scrollIntoView()
}
function routeClub(){
 if(location.hash==='#clubes')return clubOpen(false)
 $('main').hidden=false;$('#clubes').hidden=true;updateSticky()
 if(location.hash==='#planes')$('#planes').scrollIntoView()
}

function requestClub(){
 lead('club')





}
function lesson95(n){
 const lessons=L([
 ['Prepara el vídeo','Abre un partido en tu iPad y elige una posesión que termine en un tiro liberado. ¿Qué quieres que vea tu equipo?',2],
 ['Recorta la jugada','Retrocede hasta dos segundos antes del bloqueo. Marca el clip y etiquétalo como «Bloqueo directo» para encontrarlo al preparar la sesión.',2],
 ['Detén el pase','Congela la acción justo antes del pase. Dibuja el camino del base y la continuación del pívot. Evita cubrir las posiciones de los defensores.',1],
 ['Identifica la ayuda','En esta defensa, el jugador de la esquina del lado débil frena al pívot. El alero de ese lado debe bajar a cubrir el tiro. ¿A quién destacarías para explicar la segunda rotación?',0],
 ['Proyecta y pregunta','Enseña primero el clip sin dibujos. Pregunta «¿Quién cubre la esquina?». Repite con las flechas y pide al alero que explique cuándo empieza su rotación.',3]
 ],[
 ['Prepare your film','Open a game on your iPad. Find a possession ending in an open shot. What should the team notice?',2],
 ['Clip the play','Start two seconds before the screen. Tag your clip “Pick and roll” so you can find it for the team session.',2],
 ['Pause before the pass','Freeze the frame before the pass. Draw the guard’s route and the roll without covering the defenders.',1],
 ['Identify the help','In this coverage, the weak-side corner defender stops the roll. The wing on that side drops to cover the shot. Who would you highlight to teach the second rotation?',0],
 ['Present and ask','Play the clip without annotations. Ask “Who covers the corner?” Replay with arrows and ask the wing to explain when to rotate.',3]
 ])
 const [heading,body,img]=lessons[n]
 let question=n===3?'<div class="answers"><button type="button">'+L('El base','The guard')+'</button><button type="button">'+L('El alero del lado débil','The weak-side wing')+'</button></div><p id="feedback" aria-live="polite"></p>':''
 popup('<small>DrawSports Academy · '+(n+1)+' / 5</small><progress max="5" value="'+(n+1)+'"></progress><h3>'+heading+'</h3>'+(img?'<img class="lessonShot" src="'+assets[img]+'" alt=""><small>'+L('Captura de referencia','Reference screenshot')+'</small>':'')+'<p>'+body+'</p>'+question+(n<4?btn(L('Siguiente →','Next →'),'class'+(n+1)):btn(L('Ver la jugada','Watch the play'),'demo'))+(n?btn(L('Atrás','Back'),'class'+(n-1),true):''))
 if(n===4){$('#inside').insertAdjacentHTML('beforeend',btn(L('Recibir la clase por email','Email me the lesson'),'sendLesson',true));let next=$('#copy .hero-buttons .btn').cloneNode(true);next.dataset.spot='academy';$('#inside').append(next)}
 if(n===4)$('#inside').insertAdjacentHTML('beforeend','<p>'+link('https://drawsports.app/videos/corner-'+(en?'en':'es')+'.html',L('Ver ejemplo · La ayuda que abre el pase ↗','Watch · How the help opens up the pass ↗'))+'</p>')

 modal.scrollTop=0
 all('.answers button').forEach((b,i)=>b.onclick=()=>{
 all('.answers button').forEach(c=>c.setAttribute('aria-pressed',c===b))
 $('#feedback').textContent=i?L('Exacto. Al bajar el alero se protege el tiro de la esquina.','Exactly. The wing drops to cover the corner shot.'):L('Mira el lado débil. El alero debe cubrir al tirador cuando llega la primera ayuda.','Look at the weak side. The wing covers the shooter when the first help arrives.')
 })
}

function compact(){
 const el=(tag,cls,html='')=>{let node=document.createElement(tag);node.className=cls;node.innerHTML=html;return node}
 const fold=(title,...nodes)=>{let item=el('details','fold','<summary>'+title+'</summary>');item.append(...nodes);return item}
 let copy=$('#copy'),note=$('#demoNote')
 copy.querySelector('h1').innerHTML=L('Que tu equipo vea<br>lo que tú ves.','Help your team see<br>what you see.')
 copy.querySelector('.subtitle').textContent=L('Detén la jugada, dibuja la corrección y muéstrala al equipo desde tu iPad.','Pause the play, draw the adjustment and show your team on your iPad.')
 copy.querySelector('.logo-container').remove()
 copy.querySelector('.hero-buttons').innerHTML=btn(L('Avísame','Notify me'),'notify')+btn('▷ '+L('Ver jugada','Watch play'),'demo',true)
 copy.querySelector('.existing').firstChild.textContent=L('Versión actual','Current version')
 let by=copy.querySelector('.byline')
 by.querySelector('span').innerHTML=L('Creada por <b>Jorge Lorenzo</b> · <span class="titles">Campeón del Mundo y del EuroBasket</span>','Created by <b>Jorge Lorenzo</b> · <span class="titles">World Cup and EuroBasket champion</span>')
 by.onclick=e=>{e.preventDefault();$('#story').open=true;$('#story').scrollIntoView()}
 let tracker=$('#seguimiento')
 let compare=tracker.querySelector('.tabs')
 let hint=tracker.querySelector('#cue')
 note.replaceChildren(compare,hint)
 note.insertAdjacentHTML('beforeend','<small>'+L('Ejemplo ilustrativo · 12 s','Illustrative play · 12 sec')+'</small>')
 compare.querySelectorAll('button').forEach((b,i)=>b.onclick=e=>{e.stopPropagation();setMode(i)})
 function setMode(i){
   stop();enabled.fill(i!==0);seek.value=[0,15,105][i];frame()
   compare.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
   hint.textContent=L(['¿Quién frena al pívot cuando continúa hacia el aro?','Fíjate en el base. ¿Qué opciones le deja el bloqueo?','El base sale del bloqueo. ¿Quién protege el aro?'],['Who stops the roll to the rim?','Watch the guard. What options does the screen create?','The guard clears the screen. Who protects the rim?'])[i]
 }
 setMode(2)
 device.onpointerdown=()=>{if(+seek.value>=120||!enabled.some(Boolean))enabled.fill(true)}
 device.onkeydown=()=>{if(!enabled.some(Boolean))enabled.fill(true)}
 hint.dataset.language=en?'en':'es'
 $('#copy [data-act="demo"]').onclick=()=>setMode(2)
 $('#copy [data-act="notify"]').setAttribute('aria-label',L('Avísame cuando salga DrawSports 5.0','Notify me when DrawSports 5.0 launches'))

 let steps=$('#producto')
 let product=$('#novedades')
 let more=$('#functions')
 let sportRow=$('.strip'),sportBody=$('#deportes')
 let story=$('#jorge'),origin=$('.origen-section')
 let reviews=$('#opiniones'),academy=$('#academy'),plans=$('#planes'),faq=$('#faq'),end=$('.final')
 let history=fold(L('La historia de Jorge Lorenzo','Jorge Lorenzo’s story'),story,origin)
 history.id='story'
 const details=el('section','wrap compact-details')
 let oldVideo=el('div','videoLine',btn('▷ '+L('Ver vídeo de la versión actual','Watch current version video'),'video',true))
 let companion=fold(L('Cómo preparar una jugada en tres pasos','Prepare a play in three steps'),steps,oldVideo)
 let tracking=fold(L('Seguimiento de jugadores en la 5.0','Player tracking in 5.0'),tracker)
 tracker.querySelector('h2').textContent=L('Sigue la ayuda defensiva','Reveal the action away from the ball')
 tracker.querySelector('.eyebrow').remove()
 let modeBack=el('div','tabs',compare.innerHTML)
 tracker.firstElementChild.append(modeBack,el('p','',''))
 tracker.querySelector('p:last-child').id='trackCue'
 let sports=fold(L('¿Y si entreno otro deporte?','What if I coach another sport?'),sportRow,sportBody)
 sports.id='sportsPanel'
 if(restoreSports){sports.open=true;restoreSports=false}
 let full=fold(L('Ver todas las funciones','Explore all features'),more)
 details.append(tracking,companion,full,sports,history)
 product.querySelector('h2').textContent=L('Del vídeo a la pista.','From film to court.')
 product.querySelector('.eyebrow').textContent=L('Así se trabaja en el iPad','Your iPad workflow')
 $('#jump').innerHTML=['novedades','opiniones','planes','academy','faq'].map((id,i)=>'<a href="#'+id+'">'+L(['Funciones','Opiniones','Planes','Academy','Preguntas'],['Features','Reviews','Plans','Academy','FAQ'])[i]+'</a>').join('')
 const snippets=L(['Ahora trabajo mucho más rápido con los partidos. La posibilidad de dibujar sobre el vídeo mientras lo ves es muy útil.','Etiqueta, organiza, dibuja y comparte en un mismo lugar de forma rápida, intuitiva y profesional.','Facilita explicar visualmente conceptos tácticos y técnicos a los jugadores. Solo necesitas un iPad.'],["Now it's much faster to work with games. The ability to draw on the video while watching it is extremely useful.",'Tag, organize, draw, and share in one place—fast, intuitive, and professional.','It makes teaching tactical and technical concepts visually to your players simple—just an iPad needed.'])
 all('.review').forEach((card,i)=>{
   let quote=card.querySelector('blockquote'),fullText=quote.textContent
   quote.textContent='“'+snippets[i]+'”'
   let button=el('button','readQuote',L('Leer más','Read more'))
   button.setAttribute('aria-expanded','false')
   button.onclick=()=>{let open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',!open);button.textContent=open?L('Leer más','Read more'):L('Leer menos','Read less');quote.textContent=open?'“'+snippets[i]+'”':fullText}
   quote.after(button)
 })
 const carousel=el('div','reviewNav','<button>←</button><span></span><button>→</button>')
 reviews.querySelector('.grid').after(carousel)
 let showReview=i=>{let k=(i+3)%3;all('.review').forEach((card,j)=>card.classList.toggle('selected',j===k));carousel.querySelector('span').textContent=(k+1)+' / 3';carousel.firstChild.onclick=()=>showReview(k-1);carousel.lastChild.onclick=()=>showReview(k+1)}
 carousel.firstChild.title=L('Anterior','Previous');carousel.lastChild.title=L('Siguiente','Next');showReview(0)
 let x0=0;reviews.ontouchstart=e=>x0=e.touches[0].clientX;reviews.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>60)(dx<0?carousel.lastChild:carousel.firstChild).click()}
 plans.querySelector('h2').textContent=L('Elige tu licencia','Choose your license')
 let choices=el('div','planTabs tabs')
 plans.querySelector('.grid').before(choices)
 function choose(n){[...plans.querySelectorAll('.feature-card')].forEach((c,i)=>c.classList.toggle('selected',i===n));[...choices.children].forEach((c,i)=>c.setAttribute('aria-pressed',i===n))}
 L(['Individual','Clubes','Mac + iPad'],['Individual','Teams','Mac + iPad']).forEach((v,i)=>{let b=el('button','',v);choices.append(b);b.onclick=()=>choose(i)})
 choose(0)
 academy.querySelector('figure').remove()
 academy.querySelector('p').textContent=L('Clase gratuita en cinco pasos. Prepara un clip, señala la ayuda y explica la rotación.','Free five-step lesson. Clip a play, highlight the help and explain the rotation.')
 academy.querySelector('h2').textContent=L('Tu primera sesión en iPad','Your first iPad session')
 faq.querySelector('h2').textContent=L('Preguntas frecuentes','Common questions')
 end.querySelector('h2').textContent=L('¿Quieres saber cuándo llega la 5.0?','Want to know when 5.0 arrives?')
 end.querySelector('p').remove()
 end.querySelector('.eyebrow').remove()
 $('#rest').replaceChildren(product,details,reviews,plans,academy,faq,end)
 $('#sticky-cta').textContent=L('Ver licencias','View licenses')
 $('#sticky-cta').onclick=()=>choose(0)
 updateSticky()
}
let restoreSports=false

function sales(){
 const opinions=[
 ['Javier Lombardía (JLombi)',L('Entrenador del Infantil A · Real Madrid','Infantil A coach · Real Madrid'),L('Intuitiva y potente','Intuitive and Powerful'),L('Un programa intuitivo y fácil de usar. Ahora trabajo mucho más rápido con los partidos. La posibilidad de dibujar sobre el vídeo mientras lo ves es muy útil. El precio es razonable para todas las funciones y posibilidades que ofrece. Una aplicación de gran calidad.',"Intuitive and easy-to-use program. Now it's much faster to work with games. The ability to draw on the video while watching it is extremely useful. The price is reasonable for all the features and capabilities it offers. High-quality app.")],
 ['Joan Rubio',L('Entrenador analista · Uni Girona','Analytical Coach · Uni Girona'),L('Todo en un mismo lugar','All in One Place'),L('Una aplicación excelente para estudiar el juego a cualquier nivel. Pensada para el trabajo diario de un entrenador que utiliza el vídeo para enseñar. Etiqueta, organiza, dibuja y comparte en un mismo lugar de forma rápida, intuitiva y profesional.',"An excellent app for studying the game at any level. Built for a coach's daily workflow who uses video as a coaching tool. Tag, organize, draw, and share in one place—fast, intuitive, and professional.")],
 ['José Antonio López Hervella',L('Entrenador de baloncesto · Madrid','Basketball coach · Madrid'),L('Perfecta para el día a día','Perfect for Daily Coaching'),L('DrawSports es una herramienta sencilla e intuitiva para cortar clips de vídeo y hacer anotaciones. También tiene una pizarra. Facilita explicar visualmente conceptos tácticos y técnicos a los jugadores. Solo necesitas un iPad.','DrawSports is an easy and intuitive tool for cutting video clips and annotating them, plus it has a whiteboard function. It makes teaching tactical and technical concepts visually to your players simple—just an iPad needed.')]
 ]
 $('#copy h1').innerHTML=L('Menos tiempo preparando vídeos.<br>Más tiempo entrenando.','Less time preparing film.<br>More time coaching.')
 $('#copy .subtitle').textContent=L('Recorta una jugada, dibuja el ajuste y enséñaselo al equipo. Desde el iPad, en la sala de vídeo o a pie de pista.','Clip a play, draw the adjustment and show your team. Use your iPad in the film room or right on the sidelines.')
 $('#copy .existing').insertAdjacentHTML('afterend','<a class="byline" href="#jorge"><img alt="" src="'+media['jorge-lorenzo.jpg']+'"><span>'+L('Creada por Jorge Lorenzo · Campeón del Mundo y del EuroBasket','Created by Jorge Lorenzo · World Cup and EuroBasket champion')+'</span> ↓</a>')
 $('#copy .eyebrow').textContent=L('DrawSports 5.0 · Próximamente','DrawSports 5.0 · Coming soon')
 $('#jump a[href="#jorge"]').insertAdjacentHTML('beforebegin','<a href="#opiniones">'+L('Opiniones','Reviews')+'</a>')
 $('#producto h2').textContent=L('Del vídeo a la pista en tres pasos.','From film to court in three steps.')
 $('#producto').insertAdjacentHTML('beforebegin','<section class="track wrap block founder-copy" id="seguimiento"><div><span class="eyebrow">'+L('Novedad 5.0 · Seguimiento','New in 5.0 · Tracking')+'</span><h2>'+L('¿A quién estás mirando?','Who are you watching?')+'</h2><p>'+L('El balón atrae todas las miradas. Selecciona al defensor de la zona para que tus jugadores vean cuándo debe salir a la ayuda. Si el seguimiento se pierde en un cruce, podrás corregir el recorrido.','The ball draws every eye. Select the defender in the paint so your team can see when to help. If a crossing disrupts tracking, you can adjust the path.')+'</p><div class="tabs">'+L(['Original','Foco','Corrección'],['Original','Highlight','Adjustment']).map((v,i)=>'<button data-act="compare'+i+'">'+v+'</button>').join('')+'</div><p id="cue" aria-live="polite"></p></div><div><div class="still" role="img" aria-label="'+L('Defensor junto al aro','Defender near the rim')+'"><svg viewBox="0 0 480 300"><ellipse cx="399" cy="172" rx="45" ry="17" stroke="#fff139" stroke-width="3" fill="none"/><g stroke="white" fill="none" stroke-width="3" stroke-linecap="round"><path d="M383 177Q348 174 320 144" stroke-dasharray="6 6"/><path d="M319 157L317 140L334 143"/></g></svg></div><small class="disclaimer">'+L('Ejemplo sobre imagen fija · Seguimiento en validación','Still image example · Tracking under validation')+'</small></div></section>')
 $('.still').style.backgroundImage=getComputedStyle($('.court')).backgroundImage
 compareView(2)
 $('.strip').insertAdjacentHTML('beforebegin','<section class="reviews" id="opiniones"><div class="wrap block">'+blockTitle(L('Experiencias con DrawSports','DrawSports reviews'),L('Lo que dicen los entrenadores','What coaches say'))+'<div class="grid">'+opinions.map(([name,job,title,quote])=>'<article class="feature-card review"><div class="stars" aria-label="5 / 5">★★★★★</div><h3>'+title+'</h3><blockquote>“'+quote+'”</blockquote><div class="signature"><b>'+name+'</b><small>'+job+'</small></div></article>').join('')+'</div><p class="disclaimer">'+L('Opiniones personales sobre versiones anteriores de DrawSports. Traducción del inglés. ','Personal reviews of earlier versions of DrawSports. ')+link('https://apps.apple.com/es/app/drawsports/id6756434573?l=en-GB',L('Ver reseñas en la App Store ↗','Read reviews on the App Store ↗'))+'</p></div></section>')
 $('#founder-heading').textContent=L('Creada por un entrenador. Pensada para entrenadores.','Built by a coach. Made for coaches.')
 $('.founder-eyebrow').textContent='Jorge Lorenzo'
 let price=L('<b>99,99 € al año</b><span>Equivale a 8,33 €/mes. Cobro anual.</span>','<b>Check your local price</b><span>Apple displays the price for your region.</span>')
 $('#planes .grid').innerHTML='<article class="feature-card individual"><strong>'+L('iPad · 1 licencia','iPad · 1 license')+'</strong><h3>'+L('Entrenador individual','Individual coach')+'</h3><div class="rate">'+price+'</div><p>'+L('Referencia del plan anual actual en España. Confirma la oferta en la App Store.','See available subscriptions and terms on the App Store.')+'</p>'+base[en?1:0].badge+'</article><article class="feature-card"><strong>'+L('Cuerpo técnico','Coaching staff')+'</strong><h3>'+L('Clubes y equipos','Clubs and teams')+'</h3><p>'+L('Gestiona 3 o 5 licencias desde un panel. Para otro número de entrenadores, solicita una propuesta.','Manage 3 or 5 licenses in one dashboard. Request a quote for a different team size.')+'</p><button class="marker" data-act="plan1">'+L('Ver opciones del club →','Explore team plans →')+'</button>'+link('mailto:help@basketouch.com?subject=DrawSports%20Club',L('Consultar al equipo','Contact the team'))+'</article><article class="feature-card"><strong>Mac + iPad</strong><h3>CutSports + DrawSports</h3><p>'+L('Prepara el partido en Mac y lleva la corrección al iPad. Si ya tienes CutSports Pro, puedes ampliar tu licencia.','Prepare on your Mac and take the adjustment courtside on iPad. Already using CutSports Pro? Extend your license.')+'</p>'+link('https://cutsports.app/pricing/',L('Ver el pack ↗','View bundle ↗'),'marker')+link(priceHref(),L('Ya tengo CutSports Pro ↗','I have CutSports Pro ↗'))+'</article>'
 $('#academy h2').textContent=L('Tu primera sesión de vídeo en el iPad','Your first iPad film session')
 $('#academy [data-act="lesson"]').outerHTML=btn(L('Clase gratuita · Empezar','Free lesson · Start'),'class0')+' '+btn(L('Recibir la clase','Email me the lesson'),'sendLesson',true)
 $('#faq details:last-child').insertAdjacentHTML('beforebegin','<details><summary>'+L('¿Qué incluye el precio que aparece aquí?','Which version can I download today?')+'</summary><p>'+L('Es una referencia para el plan anual individual disponible en España. Apple muestra las opciones de compra de tu país. Las condiciones de la 5.0 están pendientes de confirmación.','The App Store link opens the currently available version. Pricing and availability for 5.0 have yet to be confirmed.')+'</p></details>')
 $('#deportes h3').insertAdjacentHTML('afterend','<p class="sportCue">'+L(['Detén el bloqueo y traza la rotación desde el lado débil.','Pausa el cambio de orientación y marca la cobertura del central.','Señala la zona libre que queda detrás del doble bloqueo.','Dibuja el desplazamiento del segundo defensor antes del lanzamiento.','Sigue el pase al segundo palo y señala quién llega al cierre.','En hockey, marca el espacio libre detrás del primer defensor.'],['Pause the screen and draw the weak-side rotation.','Freeze the switch of play and mark the center back’s cover.','Highlight the open area behind the double block.','Draw the second defender’s movement before the shot.','Follow the far-post pass and point out who covers.','In hockey, highlight the space behind the first defender.'])[sport]+'</p>')
 $('#deportes .sportCue + p').remove()
}
function compareView(n){
 all('.track button').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 $('.still ellipse').style.display=n?'':'none'
 $('.still g').style.display=n===2?'':'none'
 ($('#trackCue')||$('#cue')).textContent=L(['¿Qué ocurre lejos del balón?','Observa al defensor que protege el aro.','Si el pívot continúa, da un paso hacia la línea de pase.'],['What happens off the ball?','Watch the defender protecting the rim.','If the screener rolls, step into the passing lane.'])[n]
}
function teach(n){
 const lessons=L([['Elige una posesión','Busca un bloqueo directo y corta el clip dos segundos antes del contacto. Así el equipo verá de dónde llega la ayuda.'],['Detén la imagen','Antes del pase al pívot, pregunta quién va a proteger el aro. Dibuja la primera ayuda y deja que tus jugadores encuentren al tirador libre.'],['Enséñalo al equipo','Proyecta el clip sin marcas. Deja que un jugador señale al defensor que baja a la esquina. Repite con las flechas y compara.']],[['Pick a possession','Find a pick and roll. Start the clip two seconds before contact so everyone sees where help comes from.'],['Freeze the play','Before the pocket pass, ask who protects the rim. Draw the first help and ask the team to spot the open shooter.'],['Present to your team','Project the unmarked clip. Ask a player to point out who rotates to the corner. Replay with arrows and compare.']])
 popup('<small>Academy · '+(n+1)+' / 3</small><h3>'+lessons[n][0]+'</h3><img class="lessonShot" alt="" src="'+assets[[2,1,3][n]]+'"><p>'+lessons[n][1]+'</p>'+(n<2?btn(L('Siguiente →','Next →'),'class'+(n+1)):btn(L('Ver la jugada','View play'),'demo'))+(n?btn(L('Atrás','Back'),'class'+(n-1),true):''))
}
function salesAction(a){
 if(a.startsWith('compare'))compareView(+a.slice(-1))
 if(a.startsWith('class'))teach(+a.slice(-1))
 if(a==='sendLesson'){
 lead('academy')

 }
}

function enhance(){
 const orig=base[en?1:0]
 const data=L([
 ['Importación y cortes','Abre el vídeo desde iCloud, Drive o una unidad USB. Marca la acción y conserva los segundos previos para entender cómo se genera la ventaja.'],
 ['Seguimiento en la 5.0','Selecciona al jugador con el Pencil y revisa el recorrido a velocidad reducida. Si se pierde la referencia en un cruce, corrige el punto y retoma la acción.'],
 ['Cámara lenta y texto','Ralentiza solo el tramo que importa y añade una consigna breve. Por ejemplo, «Cierra la esquina».'],
 ['Proyección y presentaciones','Agrupa las jugadas por bloques y controla la reproducción desde el iPad mientras el equipo ve la salida limpia en una pantalla compatible.'],
 ['Exportación','Prepara una secuencia con portada o exporta los clips por separado. Decide qué dibujos y efectos acompañan al vídeo que compartes.'],
 ['Academy y perfil deportivo','Elige tu deporte al empezar y practica con un ejemplo. Academy reunirá los tutoriales para que puedas consultarlos desde la aplicación.']
 ],[
 ['Import and clip','Open footage from iCloud, Drive or a USB drive. Keep the seconds before the play to show how the advantage developed.'],
 ['Tracking in 5.0','Select a player with the Pencil and review the path at a slower speed. If the track is lost when players cross, correct the point and resume.'],
 ['Slow motion and text','Slow down just the key moment and add a short cue like “Close out to the corner.”'],
 ['Team presentations','Group plays into sections and control playback on your iPad while the team sees a clean view on a compatible display.'],
 ['Export','Build a sequence with a cover or export individual clips. Choose the annotations and effects to share with your team.'],
 ['Academy and sports profile','Choose your sport and practice with a sample play. Academy will bring the tutorials together in the app.']
 ])
 $('#copy h1').textContent=L('Del vídeo a la pista.','From film to court.')
 $('#copy .hero-buttons').innerHTML=btn(L('Avísame cuando salga','Notify me at launch'),'notify')+btn('▷ '+L('Ver jugada','View play'),'demo',true)
 $('#copy').insertAdjacentHTML('beforeend','<div class="existing">'+L('Disponible hoy para iPad','Available now for iPad')+orig.badge+'</div>')
 $('#demoNote').innerHTML=L('Jugada ilustrativa · 12 s','Illustrative play · 12 sec')+'<button data-act="video">▷ '+L('Vídeo de la versión actual','Current version video')+'</button>'
 $('#jump').innerHTML=['producto','novedades','deportes','jorge','academy','planes','faq'].map((id,i)=>'<a href="#'+id+'">'+L(['La jugada','Novedades 5.0','Deportes','Jorge Lorenzo','Academy','Planes','Preguntas'],['The play','New in 5.0','Sports','Jorge Lorenzo','Academy','Plans','FAQ'])[i]+'</a>').join('')
 $('#producto').insertAdjacentHTML('afterend','<section class="wrap block" id="novedades">'+blockTitle('DrawSports 5.0',L('¿Qué cambia en tu sesión de vídeo?','What changes in your film session?'))+'<div class="tabs">'+moduleData().map((v,i)=>'<button data-act="tab'+i+'">'+v[0]+'</button>').join('')+'</div><div class="module" id="module"></div></section><section id="functions" class="wrap"><div class="two">'+[0,3].map(n=>'<div>'+data.slice(n,n+3).map(([q,a])=>'<details><summary>'+q+'</summary><p class="detail-info">'+a+'</p></details>').join('')+'</div>').join('')+'</div></section>')
 gallery(galleryTab)
 $('#deportes').before($('.strip'))
 $('#academy').insertAdjacentHTML('beforebegin',orig.founder+orig.origin)
 $('.founder').id='jorge'
 $('[data-founder-dots]').removeAttribute('role')
 $('[data-founder-dots]').insertAdjacentHTML('afterend','<div class="carousel-controls"><button data-act="prev" aria-label="'+L('Anterior','Previous')+'">←</button><span id="counter"></span><button data-act="next" aria-label="'+L('Siguiente','Next')+'">→</button></div>')
 all('[data-founder-dots] button').forEach((b,i)=>b.onclick=()=>photo(i));photo(slide)
 $('#academy .two').innerHTML='<figure><img src="'+assets[3]+'" alt="'+L('Pizarra táctica','Tactical whiteboard')+'"><figcaption>'+L('Pizarra de la versión actual','Current version whiteboard')+'</figcaption></figure><div>'+blockTitle('DrawSports Academy',L('¿Quién cubre la esquina?','Who covers the corner?'))+'<p>'+L('Prepara una pregunta para el equipo. Si el defensor de la esquina frena al pívot, ¿quién llega al tirador?','Give the team a question. If the corner defender stops the roll, who closes out to the shooter?')+'</p><br>'+btn(L('Abrir la lección','Open lesson'),'lesson')+'<p>'+link('https://www.youtube.com/@jorgelorenzocoach',L('Canal de Jorge Lorenzo ↗','Jorge Lorenzo on YouTube ↗'))+'</p></div>'
 $('#planes').insertAdjacentHTML('beforeend',link(priceHref(),L('Ver precios y planes vigentes ↗','View current pricing and plans ↗'),'linkline secondary-action'))
 $('#planes [data-act="plan0"]').outerHTML=orig.badge
 $('#faq').insertAdjacentHTML('afterend','<section class="block final founder-copy"><div class="wrap">'+blockTitle('DrawSports 5.0',L('Tu próxima sesión empieza con una jugada.','Your next session starts with one play.'))+'<p>'+L('Recibe el aviso de lanzamiento o descarga hoy la versión disponible para iPad.','Get notified at launch or download the current iPad version today.')+'</p><div class="hero-buttons">'+btn(L('Recibir el aviso','Get notified'),'notify')+orig.badge+'</div>'+link(panelHref(),L('Ya tengo licencia · Acceder al panel','I have a license · Sign in'))+'</div></section>')
 $('#footer').innerHTML=orig.footer
 $('[data-cookie-settings]').onclick=e=>{externalVideo=false}
 $('#sticky-cta').textContent=L('Ver planes PRO','See PRO plans')
 $('#sticky-cta').href='#planes';updateSticky()
 $('.nav-toggle').setAttribute('aria-label',L('Abrir menú','Open menu'))
}
function moreActions(a){
 salesAction(a)
 if(a==='prev'||a==='next')photo(slide+(a==='prev'?-1:1))
 else if(/^tab[012]$/.test(a))gallery(+a.slice(-1))
 else if(a==='image'){
   let item=moduleData()[galleryTab];modal.classList.add('viewer')
   popup('<img src="'+assets[item[1]]+'" alt="'+item[0]+'"><p>'+item[0]+' · '+L('Versión actual','Current version')+'</p>')
 }else if(a==='privacy'){
 window.DrawSportsConsent?.reopen()
 }
 else if(a==='video'&&!externalVideo){
 popup('<h3>'+L('DrawSports en acción','DrawSports in action')+'</h3><p>'+L('Es el vídeo de la web actual. Para reproducirlo, el navegador se conectará a Bunny. Necesitas conexión a internet.','This is the video on the current site. Playback connects your browser to Bunny and requires internet access.')+'</p>'+btn(L('Cargar vídeo','Load video'),'loadVideo')+btn(L('Volver a la jugada','Back to the play'),'demo',true))
 }else if(a==='loadVideo'||a==='video'){
 externalVideo=true;modal.classList.add('viewer');popup(base[en?1:0].video+'<p>'+link('https://drawsports.app/videos/short-roll-'+(en?'en':'es')+'.html',L('Ver también · ¿Short roll o deep roll? ↗','Watch next · Short roll or deep roll? ↗'))+'</p>')
 }
}
modal.addEventListener('close',()=>{if(!modal.open){modal.classList.remove('viewer');$('#inside').replaceChildren()}})

function updateSticky(){

 $('#sticky-cta').hidden=true
}
window.addEventListener('scroll',updateSticky,{passive:true})
window.addEventListener('resize',updateSticky)

render();frame()
function unified(){
 const labels=L(['Inicio','Precios','Clubes','Academy','Área de clientes'],['Home','Pricing','Clubs','Academy','Customer area'])
 const routes=['inicio','planes','clubes','academy','clientes']
 const go=(id,label,style='linkline')=>'<a class="'+style+'" href="#'+id+'">'+label+'</a>'
 const outside=(url,label,style='btn')=>'<a target="_blank" rel="noopener noreferrer" class="'+style+'" href="'+url+'">'+label+' ↗</a>'
 const heading=(eyebrow,h,p)=>'<div class="pageHead"><span class="eyebrow">'+eyebrow+'</span><h1>'+h+'</h1><p>'+p+'</p></div>'
 const langBox=$('.lang-switch')
 nav.replaceChildren()
 nav.innerHTML=routes.map((r,i)=>go(r,labels[i],'route')).join('')
 nav.append(langBox)
 nav.insertAdjacentHTML('beforeend','<div id="topAction"></div>')
 nav.setAttribute('aria-label',L('Navegación principal','Main navigation'))
 $('#nav [href="#clubes"]').id='clubNav'
 const closeMenu=()=>{if($('.site-header.is-nav-open'))$('.nav-toggle').click()}
 nav.addEventListener('click',e=>{if(e.target.closest('a,button'))closeMenu()})
 const store=$('#copy .hero-buttons .btn')
 const cta=spot=>{let b=store.cloneNode(true);b.dataset.spot=spot;return b}
 const pricing=$('#planes'), rest=$('#rest'),academy=$('#academy'),extras=$('.compact-details'),faq=$('#faq')
 const oldFold=academy.parentElement
 rest.insertBefore(academy,extras);oldFold.remove()
 const homeExtra=document.createElement('section')
 homeExtra.className='compact-details wrap'
 homeExtra.append($('#sportsPanel'),$('#story'))
 extras.before(homeExtra)
 extras.id='academyTools'
 extras.insertAdjacentHTML('afterbegin','<h2>'+L('Practica con la pizarra y el vídeo','Practice with film and the whiteboard')+'</h2>')
 $('#firstF .academyF button').outerHTML=go('academy',L('Ir a la clase gratuita →','Explore the free lesson →'),'btn btn-secondary')
 $('#copy .terms50 a').href='#planes'
 $('#novedades .path92').insertAdjacentHTML('beforeend',go('planes',L('Comparar planes →','Compare plans →')))
 $('#opiniones').insertAdjacentHTML('afterend','<section class="wrap flowCard" id="homePlans"><div><span class="eyebrow">'+L('Precios','Pricing')+'</span><h2>'+L('¿Entrenas por tu cuenta o en un club?','Coaching on your own or with a club?')+'</h2><p>'+L('Plan individual por 99,99 € al año en España. Licencias para 3 o 5 entrenadores desde 285 € al año.','Choose an individual App Store subscription or a club plan for three or five coaches from €285 a year.')+'</p></div>'+go('planes',L('Comparar planes','Compare plans'),'btn')+'</section>')
 const finalLogin=$('.final .linkline')
 if(finalLogin)finalLogin.outerHTML=go('clientes',L('Ya tengo licencia · Área de clientes →','Already have a licence? Customer area →'))
 $('#planes .eyebrow').remove()
 $('#planes h2').outerHTML=heading(L('Precios','Pricing'),L('Elige cómo vas a entrenar.','Choose how you coach.'),L('Una licencia para tu iPad, varias para tu cuerpo técnico o el pack con CutSports para trabajar también en Mac.','Choose a single iPad licence, seats for your coaching staff or the CutSports bundle for Mac and iPad.'))
 const pc=all('#planes .feature-card')
 $('#planes .secondary-action')?.remove()
 const pack=pc[2]
 pack.querySelector('h3').insertAdjacentHTML('afterend','<div class="rate"><b>'+L('250 € al año','€250 a year')+'</b><span>'+L('30 días de prueba del pack','30-day bundle trial')+'</span></div>')
 pack.querySelector('p').textContent=L('Analiza con CutSports en Mac y lleva el trabajo a DrawSports en un iPad. Los 30 días se aplican al pack.','Analyze with CutSports on Mac and bring the session to DrawSports on one iPad. The 30-day trial applies to the bundle.')
 pack.querySelector('.marker').outerHTML=outside(en?'https://cutsports.app/en/pricing/?plan=pack':'https://cutsports.app/pricing/?plan=pack',L('Ver pack en CutSports','View bundle on CutSports'),'marker')
 pack.querySelector('.linkline').outerHTML=go('pack',L('Ya tengo CutSports en Mac','I already use CutSports on Mac'))
 $('#planes [data-act="plan1"]').outerHTML=go('clubes',L('Comparar licencias y pedir demo →','Compare licences and request a demo →'),'marker')
 pricing.insertAdjacentHTML('beforeend','<div id="packInfo" class="flowCard"><div><span class="eyebrow">'+L('Para clientes de CutSports Pro','For CutSports Pro subscribers')+'</span><h2>'+L('Añade DrawSports por 51 € al año','Add DrawSports for €51 a year')+'</h2><p>'+L('Amplía tu licencia de Mac con un iPad usando la misma cuenta. Identifícate con el correo de tu suscripción.','Extend your Mac subscription to one iPad using the same account. Sign in with your subscription email.')+'</p></div>'+go('clientes',L('Ir al área de clientes','Go to customer area'),'btn btn-secondary')+'</div><p class="finePrint">'+L('Precios anuales con IVA incluido en España. Apple muestra el precio y la elegibilidad de la prueba individual en tu país. Los planes de equipo se gestionan desde el panel del club.','Annual prices include VAT in Spain. Apple shows your local individual price and trial eligibility. Team plans are managed in the club dashboard.')+'</p><div class="trackNext">'+go('academy',L('Antes de elegir, prueba una clase gratis →','Try a free lesson before choosing →'))+'</div>')
 $('#clubes .section-intro h2').outerHTML='<h1>'+$('#clubes .section-intro h2').textContent+'</h1>'
 $('#backClub').textContent=L('← Comparar todos los planes','← Compare all plans')
 $('#backClub').onclick=()=>{all('#planes .planTabs button')[1].click();goTo('planes')}
 $('#clubes .clubAction a').outerHTML=go('planes',L('Ver todos los precios','See all prices'),'btn btn-secondary')
 $('#clubes .wrap').insertAdjacentHTML('beforeend','<div class="trackNext">'+go('academy',L('Ver una clase para entrenadores →','Explore a coaching lesson →'))+go('clientes',L('Ya gestiono un club →','I already manage a club →'))+'</div>')
 const detailLabel=L('Ver vídeo','Watch video')
 academy.className='wrap'
 academy.innerHTML=heading('DrawSports Academy',L('Aprende con una jugada real.','Learn from a game situation.'),L('Empieza sin registrarte. Aprende a seleccionar un clip, señalar una ayuda y explicar la siguiente rotación.','Start without signing up. Learn to choose a clip, highlight help defense and teach the next rotation.'))+
 '<div class="lessonGrid flowCard"><img decoding="async" loading="lazy" src="/media/'+(en?'EN':'ES')+'02.jpg" alt="'+L('Seguimiento de jugadores en DrawSports','Player tracking in DrawSports')+'"><div><span class="eyebrow">'+L('Clase gratuita · 5 pasos','Free lesson · 5 steps')+'</span><h2>'+L('¿Quién cubre la esquina?','Who covers the corner?')+'</h2><p>'+L('El defensor sale a frenar la continuación del pívot. Sigue la jugada, identifica quién debe rotar y comprueba tu respuesta.','A defender steps up to stop the roller. Follow the play, decide who needs to rotate and check your answer.')+'</p><div class="lessonActions">'+btn(L('Empezar clase','Start lesson'),'class0')+btn(L('Recibir por email','Email me the lesson'),'sendLesson',true)+'</div></div></div>'+
 '<div class="lessonRow">'+L([['Edición','Pausa la jugada y rodea al defensor que ayuda.'],['Pizarra táctica','Dibuja la alternativa antes de volver al vídeo.'],['Proyección','Filtra los bloqueos directos y marca los desplazamientos.']],[['Editing','Pause the play and circle the help defender.'],['Tactical whiteboard','Draw the alternative before returning to the film.'],['Projection','Filter for ball screens and draw arrows to show player movement.']]).map(([a,b],i)=>'<article class="flowCard"><h3>'+a+'</h3><p>'+b+'</p><button data-lesson="'+i+'">▷ '+detailLabel+' · '+[22,23,20][i]+' s'+'</button></article>').join('')+'</div>'
 const videos=['AC05','AC11','AC09'].map(id=>'academy/'+id+L('-ES','-EN'))
 all('[data-lesson]').forEach((b,i)=>b.onclick=()=>{
 countLocal('academy_video_'+i)
 popup('<div class="wide50"><p>'+b.parentElement.querySelector('h3').textContent+L(' · Vídeo en español',' · Video in English')+'</p><video controls playsinline autoplay src="/media/'+videos[i]+'.mp4"><track kind="subtitles" srclang="'+L('es','en')+'" label="'+L('Español','English')+'" src="/media/'+videos[i]+'.vtt" default></video><div class="trackNext">'+go('planes',L('Ver precios','See pricing'),'btn')+'</div></div>')
 })
 extras.insertAdjacentHTML('beforeend','<div class="trackNext">'+go('planes',L('Comparar planes','Compare plans'),'btn')+outside('https://www.youtube.com/@jorgelorenzocoach',L('Canal de Jorge Lorenzo','Jorge Lorenzo on YouTube'),'linkline')+'</div>')
 const panel='https://panel.drawsports.app/'+(en?'en':'es')
 const support='mailto:help@basketouch.com'
 const clients=document.createElement('section')
 clients.id='clientPage';clients.className='wrap'
 clients.innerHTML=heading(L('Área de clientes','Customer area'),L('Gestiona tu licencia.','Manage your licence.'),L('Elige dónde contrataste DrawSports para acceder al servicio correcto.','Choose where you purchased DrawSports to manage your subscription.'))+
 '<div class="clientGrid">'+[
 [L('Clubes y licencias web','Clubs and web licences'),L('Panel de gestión','Management dashboard'),L('Accede con la cuenta de tu organización para invitar entrenadores, revisar las licencias y gestionar los accesos del equipo.','Sign in with your organization account to invite coaches, review licences and manage team access.'),outside(panel,L('Acceder al panel','Sign in to dashboard'))],
 ['App Store',L('Suscripción individual','Individual subscription'),L('Si compraste desde el iPad, abre Ajustes → tu nombre → Suscripciones → DrawSports. Apple gestiona la renovación y la cancelación.','If you subscribed on iPad, open Settings → your name → Subscriptions → DrawSports. Apple manages renewal and cancellation.'),outside('https://apps.apple.com/account/subscriptions',L('Gestionar en Apple','Manage with Apple'),'btn btn-secondary')],
 ['Mac + iPad',L('Ya tengo CutSports','I have CutSports'),L('Usa el correo de tu suscripción de CutSports Pro para añadir DrawSports por 51 € al año.','Use your CutSports Pro subscription email to add DrawSports for €51 a year.'),go('pack',L('Ver ampliación','View add-on'),'btn btn-secondary')],
 [L('Ayuda','Help'),L('Soporte de DrawSports','DrawSports support'),L('Indica el modelo de iPad, la versión de la app y qué ocurrió. No incluyas contraseñas ni datos bancarios.','Include your iPad model, app version and what happened. Leave out passwords and payment details.'),outside(support,'help@basketouch.com','linkline')]
 ].map(([tag,h,p,b])=>'<article class="clientCard flowCard"><span class="eyebrow">'+tag+'</span><h2>'+h+'</h2><p>'+p+'</p>'+b+'</article>').join('')+'</div>'+
 '<p class="finePrint">'+L('El panel y Apple se abren en otra pestaña.','The dashboard and Apple open in a new tab.')+'</p><div class="trackNext">'+go('academy',L('Aprender con Academy','Learn with Academy'))+go('planes',L('Comparar licencias','Compare licences'))+'</div>'
 rest.insertBefore(clients,faq)
 const tabs=all('#planes .planTabs button')
 const seats=all('#clubes .choice')
 const previous=new URLSearchParams(location.search)
 function syncOptions(){
 let i=tabs.findIndex(a=>a.getAttribute('aria-pressed')==='true')
 let j=seats.findIndex(a=>a.getAttribute('aria-pressed')==='true')
 document.body.dataset.plan=i
 const u=new URL(location.href)
 if(i>0)u.searchParams.set('planTab',i);else u.searchParams.delete('planTab')
 if(j>0)u.searchParams.set('clubTab',j);else u.searchParams.delete('clubTab')
 for(const a of all('.lang-switch a')){const dest=new URL(u.href);dest.pathname=a.lang==='en'?'/en/':'/';dest.searchParams.delete('lang');dest.searchParams.delete('vista');a.href=dest.href;a.onclick=null}
 }
 if(['1','2'].includes(previous.get('planTab')))tabs[Number(previous.get('planTab'))].click()
 if(['1','2'].includes(previous.get('clubTab')))seats[Number(previous.get('clubTab'))].click()
 tabs.forEach((b,i)=>b.addEventListener('click',()=>{syncOptions();countLocal('price_option_'+i)}))
 seats.forEach(b=>b.addEventListener('click',syncOptions))

 const homeTitle=document.title
 const basePages={inicio:[$('#pitch'),$('#earlyReview'),$('#novedades'),$('#firstF'),$('#jorge'),$('#opiniones'),$('#homePlans'),homeExtra,faq,$('.final')],planes:[pricing,faq],academy:[academy,extras],clientes:[clients,faq],clubes:[$('#clubes')]}
 const controls=[...new Set(Object.values(basePages).flat())]
 const headerButton=$('#topAction')
 const labelsMap={plans:'planes',avisos:'planes',planes:'planes',precios:'planes',pricing:'planes',pack:'planes',clubes:'clubes',clubs:'clubes',academy:'academy',clase:'academy',mini92:'academy',clientes:'clientes',customers:'clientes',ayuda:'clientes'}
 const anchors={faq:'#faq',ayuda:'#faq',pack:'#packInfo',opiniones:'#opiniones',novedades:'#novedades',jorge:'#jorge',deportes:'#sportsPanel',mini92:'#mini92'}
 const navLinks=all('#nav .route')
 let active=''
 function route(){
 const key=location.hash.slice(1)||(previous.get('addon')==='1'?'pack':previous.get('section')==='pricing'?'planes':'inicio')
 const target=labelsMap[key]||'inicio'
 closeMenu()
 if(modal.open)modal.close()
 if(device.classList.contains('big'))closeDemo()
 stop();endComparison()
 $('main').hidden=target==='clubes'
 controls.forEach(n=>n.hidden=!basePages[target].includes(n))
 active=target;document.body.dataset.view=target
 navLinks.forEach((a,i)=>{if(routes[i]===target)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 document.title=target==='inicio'?homeTitle:labels[routes.indexOf(target)]+' · DrawSports 5.0'
 all('.lang-switch a').forEach(a=>{let u=new URL(location.href);u.pathname=a.lang==='en'?'/en/':'/';u.searchParams.delete('lang');u.searchParams.delete('vista');a.href=u.href})
 headerButton.replaceChildren()
 if(target==='clubes')headerButton.innerHTML=btn(L('Solicitar demo','Request demo'),'requestClub')
 else if(target==='clientes')headerButton.innerHTML=go('ayuda',L('Preguntas frecuentes','FAQ'),'btn')
 else if(target==='academy')headerButton.innerHTML=go('planes',L('Ver precios','See pricing'),'btn')
 else{const b=cta('header');b.textContent=available?L('Prueba 7 días gratis','Try free for 7 days'):L('Avísame','Notify me');headerButton.append(b)}
 if(key==='pack')all('#planes .planTabs button')[2].click()
 syncOptions()
 if(key==='mini92'||key==='deportes')$(anchors[key]).open=true
 const focusTarget=anchors[key]?$(anchors[key]):target==='inicio'?$('#copy h1'):target==='clubes'?$('#clubes h1'):$(target==='clientes'?'#clientPage h1':'#'+target+' h1')
 if(focusTarget){focusTarget.tabIndex=-1;focusTarget.focus({preventScroll:true})}
 if(anchors[key])focusTarget.scrollIntoView({block:'start',behavior:'instant'})
 else window.scrollTo({top:0,behavior:'instant'})
 if(key==='clase')act('class0')

 countLocal('page_'+target)
 }
 function goTo(id){if(location.hash!=='#'+id)history.pushState(null,'','#'+id);route()}
 document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
 if(a.matches('[data-cookie-settings]'))return
 if(!a.hash)return
 e.preventDefault();goTo(a.hash.slice(1))
 })
 window.addEventListener('popstate',route)
 history.scrollRestoration='manual'
 $('#jump').remove()
 $('#sticky-cta').onkeydown=null
 $('#sticky-cta').removeAttribute('role')
 const cookieLink=$('#footer [data-cookie-settings]')
 cookieLink.insertAdjacentHTML('beforebegin',en?'<a href="/en/legal/terms/">Terms</a><a href="/en/legal/refunds/">Refunds</a>':'<a href="/legal/terminos/">Términos</a><a href="/legal/reembolsos/">Reembolsos</a>')
 const config=window.DRAWSPORTS_CONFIG||{}
 if(!review && config.paddleClientToken && config.prices){
   for(const [index,n] of [3,5].entries()){
     if(!config.prices[n])continue
     const slot=document.createElement('span')
     slot.innerHTML='<button class="btn btn-primary" data-plan-seats="'+n+'">'+L('Comprar '+n+' licencias','Buy '+n+' licences')+'</button>'
     $('#clubes .clubAction').prepend(slot)
     const update=()=>slot.hidden=seats[index].getAttribute('aria-pressed')!=='true'
     seats.forEach(b=>b.addEventListener('click',update))
     update()
   }
   if(config.priceAddon){
     $('#packInfo').insertAdjacentHTML('beforeend','<div id="addon-offer"><button class="btn btn-primary" data-checkout-addon>'+L('Añadir DrawSports','Add DrawSports')+'</button><span id="addon-status" role="status"></span></div>')
   }
 }else if(!review){
   $('#packInfo').insertAdjacentHTML('beforeend','<a class="btn btn-secondary" href="mailto:help@basketouch.com">'+L('Solicitar ampliación','Request add-on')+'</a>')
 }
 route()
}

unified()