// casa ruido · estudio creativo
// web en react: componentes de la página. los estilos están en App.css
// las imágenes van en src/assets (vienen en el zip assets).
// los casos (bachy, ceferino, ci pelo) se abren con el hash de la url (#caso-bachy, etc.)
// gracias a la regla css :target, así que no necesitan router ni estado.

import './App.css'

import logoCasaRuido from './assets/logo-casa-ruido.png'
import onda from './assets/onda.png'
import ondaPie from './assets/onda-pie.png'
import isotipoNaranja from './assets/isotipo-naranja.png'
import isotipoLila from './assets/isotipo-lila.png'

import bachyLogo from './assets/bachy-logo.png'
import bachyReelYaAbrimos from './assets/bachy-reel-ya-abrimos.jpg'
import bachyReelNuevaCasa from './assets/bachy-reel-nueva-casa.jpg'
import bachyReelUsado from './assets/bachy-reel-usado.jpg'
import bachyReelTecnico from './assets/bachy-reel-tecnico.jpg'
import bachyPostCerramos from './assets/bachy-post-cerramos.jpg'
import bachyPostPlanCanje from './assets/bachy-post-plan-canje.jpg'
import bachyPostMural from './assets/bachy-post-mural.jpg'

import ceferinoLogo from './assets/ceferino-logo.svg'
import ceferinoCole49 from './assets/ceferino-cole-49.jpg'
import ceferinoCole16 from './assets/ceferino-cole-16.jpg'
import ceferinoLogoAntes from './assets/ceferino-logo-antes.png'
import ceferinoLogoDespues from './assets/ceferino-logo-despues.png'
import ceferinoLogoVertical from './assets/ceferino-logo-vertical.png'
import ceferinoIsotipo from './assets/ceferino-isotipo.png'
import ceferinoSello from './assets/ceferino-sello.png'
import ceferinoInstagram from './assets/ceferino-instagram.jpg'
import ceferinoFacebook from './assets/ceferino-facebook.jpg'
import ceferinoWebAntes from './assets/ceferino-web-antes.jpg'

import cipeloLogo from './assets/cipelo-logo.png'
import cipeloReelImplante from './assets/cipelo-reel-implante.jpg'
import cipeloReelMirarte from './assets/cipelo-reel-mirarte.jpg'
import cipeloReelCrece from './assets/cipelo-reel-crece.jpg'
import cipeloReelZonaDonante from './assets/cipelo-reel-zona-donante.jpg'
import cipeloCarruselMetabolico from './assets/cipelo-carrusel-metabolico.jpg'
import cipeloCarruselHipotiroidismo from './assets/cipelo-carrusel-hipotiroidismo.jpg'
import cipeloCarruselGlp1 from './assets/cipelo-carrusel-glp1.jpg'

import equipoMariano from './assets/equipo-mariano.jpg'
import equipoJuan from './assets/equipo-juan.jpg'

/* ---------- datos ---------- */

const IG = 'https://www.instagram.com/p/'

const CONTACTO = {
  whatsapp: 'https://wa.me/message/Q7N4RTQLTPI5A1',
  mail: 'somoscasaruido@gmail.com',
  instagram: 'https://www.instagram.com/casa_ruido/',
  facebook: 'https://www.facebook.com/somoscasaruido/',
}

const SERVICIOS = [
  { t: 'identidad visual', d: 'logos, colores y tipografías que cuentan quién sos, con su manual para que se usen bien.', c: ['logo', 'manual de marca', 'rebranding'] },
  { t: 'video y reels', d: 'filmamos y editamos reels, videos institucionales y tomas con dron.', c: ['guion', 'filmación', 'edición', 'dron'] },
  { t: 'contenido para redes', d: 'calendario mensual, guiones, carruseles y copys pensados para que tu gente frene el scroll.', c: ['calendario', 'carruseles', 'copys'] },
  { t: 'web', d: 'sitios a medida, rápidos y fáciles de actualizar, con la misma voz de tu marca.', c: ['diseño ux/ui', 'desarrollo'] },
  { t: 'estrategia', d: 'pensamos qué decir, a quién y cuándo, con una estrategia clara para que tu mensaje conecte y venda.', c: ['asesoría', 'planificación', 'métricas'] },
]

const TRABAJOS = [
  {
    id: 'caso-bachy', nombre: 'bachy electrónica', fondo: '#fff', logo: bachyLogo, alt: 'logo de bachy electrónica', ancho: '54%',
    texto: 'abrieron un local más grande y querían redes a la altura. hacemos su contenido mensual: reels en el local, posteos y la estrategia detrás, con el plan canje y el servicio técnico como protagonistas.',
    chips: ['reels', 'posteos', 'estrategia'],
  },
  {
    id: 'caso-ceferino', nombre: 'transportes ceferino', fondo: '#102A82', logo: ceferinoLogo, alt: 'logo de transportes ceferino',
    texto: 'más de 35 años de ruta y una marca nueva: hicimos el rebranding (logo, colores, tipografía y aplicaciones) y estamos armando su web y el contenido de larga distancia.',
    chips: ['rebranding', 'web', 'contenido'],
  },
  {
    id: 'caso-cipelo', nombre: 'dra. noelia nogueira · ci pelo', fondo: '#12332B', logo: cipeloLogo, alt: 'logo de cipelo, centro integral del pelo', ancho: '52%',
    texto: 'centro médico de recuperación capilar. hacemos su contenido mensual: reels que responden las dudas de sus pacientes, carruseles con información médica clara y una línea visual propia. ahora estamos renovando su web.',
    chips: ['reels', 'carruseles', 'web'],
  },
]

const BACHY_REELS = [
  { ig: 'Dfvh83mtlSU', img: bachyReelYaAbrimos, a: '¡ya', b: 'abrimos!', tag: 'reel · inauguración' },
  { ig: 'DgIcDqCRAtk', img: bachyReelNuevaCasa, a: 'conocé nuestra', b: 'nueva casa', tag: 'reel · el local' },
  { ig: 'Dgd4GjNtJQO', img: bachyReelUsado, a: '¿cuánto vale', b: 'tu usado?', tag: 'reel · plan canje' },
  { ig: 'Dgpn3BfhWtT', img: bachyReelTecnico, a: '¿qué pasa con tu equipo', b: 'cuando lo dejás?', tag: 'reel · servicio técnico' },
]

const BACHY_POSTS = [
  { ig: 'DfaNmSTAUJr', img: bachyPostCerramos, t: 'cerramos: nos despedimos del local de españa' },
  { ig: 'Df5mtAvDSSJ', img: bachyPostPlanCanje, t: 'plan canje: el celu que usás hoy paga parte de tu próximo' },
  { ig: 'DgY3LSrDXgE', img: bachyPostMural, t: 'el mural de fontana 454: ellos fueron los primeros' },
]

const CIPELO_REELS = [
  { ig: 'Dfa1tr6uQow', img: cipeloReelImplante, t: '¿implante o tratamiento?' },
  { ig: 'DgGp-pJhDTi', img: cipeloReelMirarte, t: 'volvé a mirarte como antes' },
  { ig: 'DgYvDqPhsN6', img: cipeloReelCrece, t: '¿cuándo me crece el pelo después de un implante?' },
  { ig: 'Dgi_MCJhWMX', img: cipeloReelZonaDonante, t: 'zona donante' },
]

const CIPELO_CARRUSELES = [
  { ig: 'Df8XpHdoVa_', img: cipeloCarruselMetabolico, t: 'síndrome metabólico y alopecia androgenética' },
  { ig: 'DgRDdeKlSUg', img: cipeloCarruselHipotiroidismo, t: 'hipotiroidismo y caída de pelo' },
  { ig: 'Dgd0xOild3j', img: cipeloCarruselGlp1, t: 'glp-1 y tu pelo' },
]

const PASOS = [
  { t: 'escuchamos', d: 'nos sentamos con vos a entender tu marca, tu gente y qué querés lograr.' },
  { t: 'pensamos la idea', d: 'armamos la estrategia y el calendario: qué decir, cómo y cuándo.' },
  { t: 'lo hacemos', d: 'diseñamos, filmamos, editamos y programamos. todo en casa.' },
  { t: 'lo afinamos', d: 'miramos qué funcionó, ajustamos y seguimos. el ruido se cuida.' },
]

// las que no tienen foto muestran barras de sonido con su color
const EQUIPO = [
  { n: 'meli', r: 'dirección creativa, diseño y contenido', bg: '#FF4A1C', fg: '#141414', h: [40, 55, 70, 85, 100, 85, 70, 55, 40] },
  { n: 'bruno', r: 'edición de video y dron', bg: '#C7B8FF', fg: '#141414', h: [30, 70, 45, 90, 60, 95, 40, 75, 35] },
  { n: 'mariano', r: 'diseño y ux/ui', img: equipoMariano },
  { n: 'juan', r: 'desarrollo web', img: equipoJuan },
]

/* ---------- piezas chicas ---------- */

const Btn = ({ href, icon = '»', children, style }) => (
  <a className="btn" href={href} style={style}><i>{icon}</i>{children}</a>
)

const Chips = ({ items }) => (
  <div className="chips">{items.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
)

const Externo = ({ href, className, label, style, children }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={style}>{children}</a>
)

const Numeros = ({ items }) => (
  <div className="num">{items.map(([n, t]) => <div key={t}><b>{n}</b><span>{t}</span></div>)}</div>
)

const Volver = ({ etiqueta }) => (
  <div className="volver"><Btn href="#trabajos" icon="←">volver</Btn><span className="etq">{etiqueta}</span></div>
)

/* ---------- secciones ---------- */

function Nav() {
  return (
    <nav className="nav"><div className="wrap">
      <a href="#inicio" aria-label="casa ruido, inicio"><img src={logoCasaRuido} alt="casa ruido" /></a>
      <ul>
        <li><a href="#nosotros">nosotros</a></li>
        <li><a href="#servicios">qué hacemos</a></li>
        <li><a href="#trabajos">trabajos</a></li>
        <li><a href="#equipo">el equipo</a></li>
      </ul>
      <a className="cta" href="#hablamos">¿hablamos?</a>
    </div></nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="inicio">
      <div className="wrap">
        <div className="marco"><b /><b /><b /><b />
          <h1>hacemos que<br />tu marca <em>se escuche</em></h1>
          <span className="tag t1">diseño</span><span className="tag t2">video</span><span className="tag t3">estrategia</span>
        </div>
        <p className="bajada">somos casa ruido, un estudio creativo de chubut. diseñamos, filmamos, escribimos y programamos para marcas que tienen algo para contar.</p>
        <Btn href="#hablamos">contanos tu idea</Btn>
        <div className="servs">
          {['identidad visual', 'reels y video', 'contenido para redes', 'web', 'estrategia'].map((s) => <span className="chip" key={s}>{s}</span>)}
        </div>
      </div>
      <div className="onda"><img src={onda} alt="la onda de casa ruido: barras de sonido que en el medio forman una casa" /></div>
    </header>
  )
}

function Nosotros() {
  const cols = [
    { img: isotipoNaranja, t: 'una casa abierta', d: 'nuestro isotipo es una casa hecha de barras de sonido. las del centro dejan el espacio de la puerta: las marcas entran y salen haciéndose escuchar.' },
    { img: isotipoLila, t: 'de acá, para acá', d: 'trabajamos con marcas, emprendimientos y empresas de la región: comercios que crecen, servicios que quieren estar cerca de su gente y empresas que comunican todos los días.' },
    { img: isotipoNaranja, t: 'todo bajo un mismo techo', d: 'identidad, video, contenido, web y estrategia en el mismo equipo. así tu marca habla con una sola voz, en todos lados.' },
  ]
  return (
    <section className="nos band" id="nosotros"><div className="wrap">
      <span className="etq">nosotros · casa ruido</span>
      <h2>somos un equipo <span className="pill r">🏠 casa</span> que trabaja como familia, y hacemos <span className="pill t">🔊 ruido</span> para que a tu marca se la vea y se la escuche. cada pieza tiene <em>una idea atrás</em>: no hacemos ruido por hacer ruido.</h2>
      <div className="cols">
        {cols.map((c) => (
          <div className="col" key={c.t}><img src={c.img} alt="" /><h3>{c.t}</h3><p>{c.d}</p></div>
        ))}
      </div>
    </div></section>
  )
}

function Servicios() {
  return (
    <section className="sv band" id="servicios"><div className="wrap">
      <div className="top">
        <div><span className="etq">qué hacemos</span><h2 style={{ marginTop: 12 }}>servicios hechos<br /><em style={{ color: 'var(--ruido)' }}>a la medida</em> de tu marca</h2></div>
        <Btn href="#trabajos">ver trabajos</Btn>
      </div>
      <div className="cards">
        {SERVICIOS.map((s) => (
          <div className="card" key={s.t}><span className="dot">+</span><h3>{s.t}</h3><p>{s.d}</p><Chips items={s.c} /></div>
        ))}
      </div>
    </div></section>
  )
}

function Trabajos() {
  return (
    <section className="tr band" id="trabajos" style={{ paddingTop: 0 }}><div className="wrap">
      <span className="etq">trabajos</span>
      <h2 style={{ marginTop: 12 }}>marcas que ya <em style={{ color: 'var(--ruido)' }}>se escuchan</em></h2>
      <div className="trs">
        {TRABAJOS.map((t) => (
          <article className="tc" key={t.id}>
            <div className="vis" style={{ background: t.fondo }}><img src={t.logo} alt={t.alt} style={t.ancho ? { width: t.ancho } : undefined} /></div>
            <div className="txt">
              <h3>{t.nombre}</h3><p>{t.texto}</p>
              <Chips items={t.chips} />
              <Btn href={`#${t.id}`} style={{ marginTop: 16, alignSelf: 'flex-start' }}>ver el caso</Btn>
            </div>
          </article>
        ))}
      </div>
    </div></section>
  )
}

function CasoBachy() {
  return (
    <section className="caso band" id="caso-bachy" style={{ paddingTop: 0 }}><div className="wrap">
      <Volver etiqueta="caso · bachy electrónica" />
      <div className="top">
        <h2>de un local nuevo a <em style={{ color: '#B6DF39' }}>redes a la altura</em></h2>
        <div>
          <p>bachy abrió un local más grande en fontana 454 y necesitaba que sus redes contaran ese salto. armamos el calendario de contenidos del mes, grabamos en el local y le dimos una identidad visual propia a cada pieza, con el plan canje y el servicio técnico como protagonistas.</p>
          <Numeros items={[[4, 'reels'], [3, 'posteos'], [1, 'jornada de grabación'], [1, 'calendario mensual']]} />
        </div>
      </div>

      <div className="lbl">los reels de noviembre</div>
      <div className="rls" style={{ marginTop: 14 }}>
        {BACHY_REELS.map((r) => (
          <Externo className="rl" href={`${IG}${r.ig}/`} label={`ver el reel en instagram: ${r.a} ${r.b}`} key={r.ig}>
            <img src={r.img} alt="" loading="lazy" /><span className="sh" />
            <span className="tt"><b>{r.a}</b> <i>{r.b}</i></span><span className="tg">{r.tag}</span>
          </Externo>
        ))}
      </div>

      <div className="lbl">los posteos</div>
      <div className="pps">
        {BACHY_POSTS.map((p) => (
          <Externo className="pi" href={`${IG}${p.ig}/`} label={`ver el posteo en instagram: ${p.t}`} key={p.ig}>
            <img src={p.img} alt={`posteo de bachy: ${p.t}`} loading="lazy" /><span className="tg">posteo</span>
          </Externo>
        ))}
      </div>
    </div></section>
  )
}

function CasoCeferino() {
  return (
    <section className="cc band" id="caso-ceferino" style={{ paddingTop: 0 }}><div className="wrap">
      <Volver etiqueta="caso · transportes ceferino · en proceso" />
      <div className="top">
        <h2>35 años de ruta, una marca <em style={{ color: '#F6B21B' }}>a la altura</em></h2>
        <p>ceferino lleva más de 35 años llevando gente por la patagonia, pero su marca no había acompañado ese camino: un logo armado hace años, redes sin una imagen clara y una web que decía "sitio en construcción". hicimos el rebranding sin borrar la historia: mantuvimos lo que la gente reconoce y ordenamos todo lo demás. ahora estamos con la web y el contenido de larga distancia.</p>
        <Numeros items={[[1, 'rebranding'], [18, 'páginas de manual'], [2, 'redes actualizadas'], [1, 'web en desarrollo']]} />
      </div>

      <div className="lbl">de dónde venimos · los primeros coles</div>
      <div className="g2">
        <div className="tile ph" style={{ aspectRatio: '16/5' }}><img src={ceferinoCole49} alt="cole 49 de ceferino, amarillo con franjas azules" /></div>
        <div className="tile ph" style={{ aspectRatio: '16/5' }}><img src={ceferinoCole16} alt="cole 16 de ceferino, amarillo con el nombre en azul" /></div>
      </div>
      <p className="nota">el amarillo de la carrocería y el azul de las letras son el punto de partida de la paleta nueva.</p>

      <div className="lbl">antes y después</div>
      <div className="g2">
        <div className="tile" style={{ background: '#fff' }}><span className="tg">antes</span><img src={ceferinoLogoAntes} alt="logo original de transportes ceferino" style={{ width: '78%' }} /></div>
        <div className="tile" style={{ background: '#F6B21B' }}><span className="tg" style={{ background: '#102A82', color: '#F6B21B' }}>después</span><img src={ceferinoLogoDespues} alt="logo nuevo de transportes ceferino" style={{ width: '78%' }} /></div>
      </div>
      <p className="nota">se mantuvieron el isotipo t+c y las curvas de ceferino; transportes deja la itálica y pasa a una letra ancha y espaciada que ordena todo el conjunto.</p>

      <div className="lbl">el sistema de marca</div>
      <div className="g3">
        <div className="tile" style={{ background: '#102A82' }}><img src={ceferinoLogoVertical} alt="logo vertical amarillo" style={{ width: '72%' }} /></div>
        <div className="tile" style={{ background: '#F6B21B' }}><img src={ceferinoIsotipo} alt="isotipo t+c azul" style={{ width: '36%' }} /></div>
        <div className="tile" style={{ background: '#F2EFE8' }}><img src={ceferinoSello} alt="sello transportes ceferino desde 1989" style={{ width: '46%' }} /></div>
      </div>
      <div className="sw">
        {[
          ['azul ceferino', '#102A82', '#fff'],
          ['amarillo ruta', '#F6B21B', '#102A82'],
          ['gris asfalto', '#2B2D33', '#fff'],
          ['crema', '#FAF6EC', '#102A82'],
        ].map(([n, bg, fg]) => <div key={bg} style={{ background: bg, color: fg }}>{n}<br />{bg}</div>)}
      </div>

      <div className="lbl">la marca en redes</div>
      <div className="g2">
        <div className="tile ph" style={{ background: '#000' }}><img src={ceferinoInstagram} alt="perfil de instagram de transportes ceferino" style={{ objectFit: 'contain' }} /></div>
        <div className="tile ph" style={{ background: '#000' }}><img src={ceferinoFacebook} alt="página de facebook de transportes ceferino" style={{ objectFit: 'contain' }} /></div>
      </div>

      <div className="lbl">la web</div>
      <div className="g2">
        <div className="tile ph" style={{ background: '#fff' }}><span className="tg">antes</span><img src={ceferinoWebAntes} alt="web anterior de transportes ceferino, en construcción" style={{ objectFit: 'contain' }} /></div>
        <div className="wip"><div><b>web nueva · en desarrollo</b>la estamos construyendo con la marca nueva. muy pronto acá.</div></div>
      </div>
    </div></section>
  )
}

function CasoCipelo() {
  const tagCrema = { background: '#EDE9DE', color: '#12332B' }
  return (
    <section className="cn band" id="caso-cipelo" style={{ paddingTop: 0 }}><div className="wrap">
      <Volver etiqueta="caso · dra. noelia nogueira · ci pelo" />
      <div className="top">
        <h2>información médica que <em style={{ color: '#9FB8A6' }}>se entiende</em></h2>
        <p>la dra. noelia nogueira trata la caída del pelo en su centro de trelew, y hace más de un año que llevamos sus redes. el desafío: explicar temas médicos complejos sin perder seriedad ni cercanía. armamos su calendario mensual con pilares claros (educar, acompañar, vender y conectar con ella), guionamos y editamos los reels y diseñamos carruseles con una línea visual propia. ahora vamos por su web nueva.</p>
        <Numeros items={[[4, 'reels'], [3, 'carruseles'], [4, 'pilares de contenido'], [1, 'web en camino']]} />
      </div>

      <div className="lbl">los reels de noviembre</div>
      <div className="nrs">
        {CIPELO_REELS.map((r) => (
          <Externo className="nr" href={`${IG}${r.ig}/`} label={`ver el reel en instagram: ${r.t}`} key={r.ig}>
            <img className="cv" src={r.img} alt="" loading="lazy" /><span className="tg">reel · ver en instagram ↗</span>
          </Externo>
        ))}
      </div>

      <div className="lbl">los carruseles</div>
      <div className="pps">
        {CIPELO_CARRUSELES.map((p) => (
          <Externo className="pi" href={`${IG}${p.ig}/`} label={`ver el carrusel en instagram: ${p.t}`} key={p.ig}>
            <img src={p.img} alt={`carrusel de ci pelo: ${p.t}`} loading="lazy" /><span className="tg" style={tagCrema}>carrusel</span>
          </Externo>
        ))}
      </div>

      <div className="lbl">la web</div>
      <div className="wip"><div><b>web nueva · en desarrollo</b>estamos renovando su web con la misma línea que sus redes. muy pronto acá.</div></div>
    </div></section>
  )
}

function Proceso() {
  return (
    <section className="pr band"><div className="wrap">
      <span className="etq">cómo trabajamos</span>
      <h2 style={{ marginTop: 12 }}>primero <em style={{ color: 'var(--eco)' }}>escuchamos</em>,<br />después hacemos ruido</h2>
      <div className="pasos">
        {PASOS.map((p, i) => (
          <div className="paso" key={p.t}><span className="n">{i + 1}</span><h3>{p.t}</h3><p>{p.d}</p></div>
        ))}
      </div>
    </div></section>
  )
}

function Persona({ p }) {
  return (
    <div className="p">
      {p.img ? (
        <div className="foto ph"><img src={p.img} alt={p.n} /></div>
      ) : (
        <div className="foto" style={{ background: p.bg, color: p.fg }}>
          {p.h.map((v, i) => <span key={i} style={{ height: `${v}%` }} />)}
        </div>
      )}
      <div className="info"><div><h3>{p.n}</h3><div className="rol">{p.r}</div></div><span className="mas">✦</span></div>
    </div>
  )
}

function Equipo() {
  return (
    <section className="eq band" id="equipo"><div className="wrap">
      <span className="etq">el equipo</span>
      <h2 style={{ marginTop: 12 }}>cuatro personas,<br /><em style={{ color: 'var(--ruido)' }}>una sola casa</em></h2>
      <div className="eqs">{EQUIPO.map((p) => <Persona p={p} key={p.n} />)}</div>
      <p className="etq" style={{ marginTop: 16 }}>acá van las fotos de cada uno: por ahora, cada tarjeta tiene su propia onda.</p>
    </div></section>
  )
}

function Hablamos() {
  return (
    <section className="ha band" id="hablamos"><div className="wrap">
      <h2>¿hablamos?</h2>
      <p>contanos qué querés que la gente escuche de tu marca y armamos juntos cómo hacerlo 📩</p>
      <div className="btns">
        <Externo className="b2 alt" href={CONTACTO.whatsapp}>whatsapp</Externo>
        <a className="b2 alt" href={`mailto:${CONTACTO.mail}`}>mail</a>
        <Externo className="b2 alt" href={CONTACTO.instagram}>instagram</Externo>
        <Externo className="b2 alt" href={CONTACTO.facebook}>facebook</Externo>
      </div>
    </div></section>
  )
}

function Pie() {
  const link = { color: 'inherit' }
  return (
    <footer className="pie"><div className="wrap">
      <img className="o" src={ondaPie} alt="" />
      <p>hacemos que tu marca <em>se escuche</em></p>
      <div className="fin">
        <span>casa ruido · estudio creativo · chubut, patagonia argentina</span>
        <span>
          <a href={`mailto:${CONTACTO.mail}`} style={link}>{CONTACTO.mail}</a>
          {' · '}<Externo href={CONTACTO.instagram} style={link}>@casa_ruido</Externo>
          {' · '}<Externo href={CONTACTO.facebook} style={link}>facebook</Externo>
        </span>
        <span>diseño · video · contenido · web · estrategia</span>
      </div>
    </div></footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Nosotros />
      <Servicios />
      <Trabajos />
      <CasoBachy />
      <CasoCeferino />
      <CasoCipelo />
      <Proceso />
      <Equipo />
      <Hablamos />
      <Pie />
    </>
  )
}
