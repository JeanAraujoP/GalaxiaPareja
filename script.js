'use strict';


const CONFIG = {
  signature: 'Con todo mi amor, siempre tuyo ❤',

  galaxyRadius: 42,          // tamaño de la galaxia
  galaxyArms: 4,             // brazos de la espiral
  heartScale: 0.42,          // tamaño del corazón central
  photoRadius: 25,           // distancia de las fotos al centro
  autoRotateSpeed: 0.45,     // giro automático de la cámara (0 = sin giro)

  galaxyColors: ['#ffd9e8', '#ff2d6f', '#e3248f', '#7b2cff'],

  heartColors: ['#ff1c40', '#ff3456', '#eb0c30', '#ff6e87']
};

const PHOTOS = [
  {
    src: 'images/foto1.jpg',
    caption: 'Una flor y mil sonrisas',
    letter: {
      title: 'Las cosas pequeñas',
      paragraphs: [
        'Quiero que sepas que valoro muchísimo cada instante que compartimos. Incluso las cosas más pequeñas se convierten en recuerdos especiales cuando estoy contigo: un mensaje de buenos días, como tambien uno de buenas noches una canción que me mandas, son momentos muy especiales.',
        'Son detalles que quizá para otros no significan nada, pero para mí lo son todo, porque me recuerdan que estás ahí, que piensas en mí y que esto que tenemos es real.',
        'Gracias por ser parte de mi vida y por hacerme sentir tantas cosas bonitas. Te prometo que voy a seguir fijándome en cada detallito tuyo.'
      ]
    }
  },
  {
    src: 'images/foto2.jpg',
    caption: 'Tu risa, mi sonido preferido',
    letter: {
      title: 'Tu risa',
      paragraphs: [
        'Tengo una confesión: a veces digo tonterías a propósito solo para escucharte reír. Tu risa tiene algo que no sé explicar; me desarma, me calma y me alegra todo al mismo tiempo.',
        'Si un día estoy cansado o las cosas no salieron como esperaba, me basta con acordarme de cómo te ríes, para que todo pese un poquito menos.',
        'Así que prepárate, porque pienso seguir haciendo el ridículo todas las veces que haga falta. Vale totalmente la pena.'
      ]
    }
  },
  {
    src: 'images/foto3.jpg',
    caption: 'El día que no paramos de jugar',
    letter: {
      title: 'Nuestros juegos',
      paragraphs: [
        'Nos hemos divertido  mucho, y la verdad espero que sigamos jugando juntos durante muchísimo tiempo. Disfruto demasiado cada momento contigo, amor mío.',
        'Gracias por compartir estos momentos conmigo, por regalarme tus sonrisas y por hacer que hasta los días más normales se vuelvan especiales.',
        'No sabes lo feliz que me hace tenerte. Que sigan los juegos y las risas; yo me apunto a todas mientras sean contigo.'
      ]
    }
  },
  {
    src: 'images/foto4.jpg',
    caption: 'Mi lugar seguro',
    letter: {
      title: 'Mi lugar seguro',
      paragraphs: [
        'Contigo encontré algo que no sabía que estaba buscando: tranquilidad. Cuando me abrazas siento que el mundo baja el volumen, que las preocupaciones se quedan afuera por un rato y que todo va a estar bien.',
        'Gracias por ser mi lugar seguro, mi compañía favorita y la persona con la que quiero compartir tanto lo bonito como lo difícil. A tu lado no tengo miedo de ser vulnerable, porque sé que me cuidas.',
        'Espero ser también para ti ese refugio al que siempre puedas volver, pase lo que pase.'
      ]
    }
  },
  {
    src: 'images/foto5.jpg',
    caption: 'Un ratito contigo vale por mil',
    letter: {
      title: 'Un ratito contigo',
      paragraphs: [
        'A veces no necesito hacer algo extraordinario para ser feliz, porque simplemente compartir un ratito contigo ya hace que mi día sea mucho mejor.',
        'Me encanta reír contigo, hablar de todo y de nada, y crear recuerdos que algún día podremos mirar con una sonrisa. Hay días en los que todo se complica, pero me basta con verte o escucharte un momento para sentir que las cosas se acomodan solitas.',
        'Quiero seguir viviendo muchísimos momentos a tu lado: de esos grandes que uno planea y de esos pequeñitos que llegan sin avisar y se quedan para siempre.'
      ]
    }
  },
  {
    src: 'images/foto6.jpg',
    caption: 'Así te ven mis ojos',
    letter: {
      title: 'Lo que veo en ti',
      paragraphs: [
        'Ojalá pudieras verte un día con mis ojos. Verías a alguien dulce sin darse cuenta, valiente aunque a veces dude de sí misma, y tan bonita que a veces me quedo mirando tus fotos sin decir nada, como un tonto.',
        'Me encanta tu forma de ser, tus comentarios que me sacan una sonrisa, cuando sientes verguenza de algo y con las ganas que me cuentas las cosas que te gustarian hacer (me gustaria que fueras un poco menos reservada y me contaras más de tus pensamientos, tus dias y momentos felices). Tienes una luz que no se apaga, ni siquiera en tus días grises.',
        'No cambiaría absolutamente nada de ti.'
      ]
    }
  },
  {
    src: 'images/foto7.jpg',
    caption: 'Te pienso aunque no estés',
    letter: {
      title: 'Cuando no estás',
      paragraphs: [
        'Hay días en los que no podemos hablar y, aunque no siempre lo diga, te extraño muchísimo. Me pasa que veo algo increible o raro y lo primero que pienso es «tengo que contárselo». Escucho una canción y me acuerdo de ti.',
        'Supongo que eso es lo que pasa cuando alguien se vuelve parte de tu día a día: dejas de verlo como una costumbre y empiezas a sentirlo como un hogar.',
        'Y eso eres para mí: mi hogar, esté donde esté.'
      ]
    }
  },
  {
    src: 'images/foto8.jpg',
    caption: 'Nuestro tiempo favorito',
    letter: {
      title: 'Solo estar contigo',
      paragraphs: [
        'No importa si estamos haciendo algo emocionante o simplemente pasando el tiempo juntos. Lo importante para mí es que estoy compartiendo ese momento contigo.',
        'Podemos estar hablando sin hacer nada, y aun así siento que es exactamente donde quiero estar. Me haces disfrutar la vida de una manera muy bonita, más tranquila y más sincera.',
        'Espero que nunca nos falten motivos para seguir creando recuerdos. Y si algún día nos faltan, nos los inventamos.'
      ]
    }
  },
  {
    src: 'images/foto9.jpg',
    caption: 'Todo lo que nos falta vivir',
    letter: {
      title: 'Nuestros planes',
      paragraphs: [
        'Me hace muy feliz imaginarnos en el futuro. Los viajes que todavía no hacemos, los lugares que queremos conocer, las comidas que vamos a probar y las mil cosas que nos faltan por vivir.',
        'No sé exactamente cómo será todo, pero sí sé que quiero que tú estés ahí. Cada plan que hacemos, aunque sea uno pequeñito para el fin de semana, me ilusiona como si fuera el más grande, porque es contigo.',
        'Y contigo todo tiene más sentido. Así que guarda espacio en tu agenda: tengo planes para nosotros por muchísimo tiempo.'
      ]
    }
  },
  {
    src: 'images/foto10.jpg',
    caption: 'Qué orgulloso estoy de ti',
    letter: {
      title: 'Mi orgullo',
      paragraphs: [
        'Cada vez que veo estas fotos de tu graduación se me llena el pecho de orgullo. Detrás de ese vestido precioso y de esa sonrisa hay noches de cansancio, tareas, nervios y muchas ganas de rendirse que nunca te ganaron.',
        'Te vi esforzarte, dudar de ti misma y aun así seguir adelante. Por eso este logro es tan tuyo y tan merecido. Ojalá nunca olvides de lo que eres capaz, porque yo no lo olvido.',
        'Esto es solo el comienzo de todo lo grande que vas a lograr, y quiero estar a tu lado aplaudiéndote en cada paso, como el fan número uno que siempre voy a ser.'
      ]
    }
  }
];

const FINAL_LETTER = {
  title: 'Un último mensajito',
  paragraphs: [
    'Si llegaste hasta aquí, es porque recorriste todo este pequeño universo que hice pensando en ti. Cada estrella, cada foto y cada palabra están aquí por una sola razón: quería que pudieras ver, aunque sea un poquito, todo lo que siento cuando pienso en ti.',
    'No soy el mejor escribiendo cosas bonitas y seguramente me faltaron mil palabras, pero quiero que sepas algo con total sinceridad: conocerte es de las mejores cosas que me han pasado en la vida. Llegaste sin hacer ruido y terminaste cambiándolo todo. Ahora mis días tienen otro color, mis planes tienen tu nombre y mi felicidad se parece muchísimo a tu sonrisa.',
    'Gracias por quererme como me quieres, por tu paciencia, por tus abrazos, por tus mensajes, por las risas sin sentido y por cada momento que hemos compartido. Gracias por elegirme, incluso en los días en los que no soy tan fácil de elegir.',
    'No sé cuántas galaxias existen allá afuera, pero estoy seguro de que en ninguna hay alguien como tú. Y si alguna vez dudas de lo importante que eres para mí, vuelve a este universo, mira el corazón que late en el centro y recuerda que late así por ti.',
    'Te amo muchísimo. Hoy, mañana y en todas las versiones de nosotros que todavía nos faltan por conocer.'
  ],
  signature: 'Tuyo, en este y en todos los universos ❤'
};

const PHRASES = [
  'Eres mi lugar favorito en este inmenso universo.',
  'Entre millones de estrellas, siempre te elegiría a ti.',
  'Mi casualidad favorita eres tú.',
  'Contigo hasta los momentos más simples se vuelven inolvidables.',
  'Si pudiera elegir nuevamente, volvería a encontrarte.',
  'Eres la estrella que ilumina mis días.',
  'Mi universo es más bonito desde que estás en él.',
  'Tu sonrisa es mi constelación favorita.',
  'Te elegiría en todas las vidas y en todos los universos.',
  'Contigo encontré mi hogar.',
  'Mi felicidad siempre lleva tu nombre.',
  'Gracias por llegar a mi vida.',
  'Cada recuerdo contigo es un tesoro.',
  'Sigamos creando recuerdos juntos.',
  'Hoy te quiero más que ayer.',
  'Eres mi persona favorita.'
];

const TAU = Math.PI * 2;
const $ = (selector, root = document) => root.querySelector(selector);
const rand = (min, max) => min + Math.random() * (max - min);
const randInt = (min, max) => Math.floor(rand(min, max + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

const MOTION_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH_DEVICE = window.matchMedia('(pointer: coarse)').matches;
const LOW_POWER = TOUCH_DEVICE || window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeHTML(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(str).replace(/[&<>"']/g, ch => map[ch]);
}

function makeGlowSprite(color, size = 64) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d');
  const h = size / 2;
  const grad = g.createRadialGradient(h, h, 0, h, h, h);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.12, rgba(color, 1));
  grad.addColorStop(0.35, rgba(color, 0.45));
  grad.addColorStop(0.7, rgba(color, 0.08));
  grad.addColorStop(1, rgba(color, 0));
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return canvas;
}

function traceHeart(ctx, x, y, size) {
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.55, y - s * 0.05, x - s * 0.8, y - s * 1.3, x, y - s * 0.42);
  ctx.bezierCurveTo(x + s * 0.8, y - s * 1.3, x + s * 1.55, y - s * 0.05, x, y + s * 0.85);
  ctx.closePath();
}

function makeHeartSprite(color, size = 64) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d');
  g.shadowColor = rgba(color, 0.9);
  g.shadowBlur = size * 0.22;
  g.fillStyle = rgba(color, 1);
  traceHeart(g, size / 2, size / 2 + size * 0.04, size * 0.5);
  g.fill();
  g.shadowBlur = 0;
  g.fillStyle = 'rgba(255, 255, 255, 0.4)';
  g.beginPath();
  g.ellipse(size * 0.42, size * 0.41, size * 0.06, size * 0.035, -0.6, 0, TAU);
  g.fill();
  return canvas;
}

function heartPoint(t) {
  const s = Math.sin(t);
  return {
    x: 16 * s * s * s,
    y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
  };
}

const BEAT_PERIOD = 1.15;
function heartbeat(t) {
  const ph = (t % BEAT_PERIOD) / BEAT_PERIOD;
  return Math.exp(-Math.pow((ph - 0.08) / 0.055, 2)) + 0.55 * Math.exp(-Math.pow((ph - 0.3) / 0.065, 2));
}

const easeInOutCubic = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const POINT_VERTEX = `
  uniform float uTime;
  uniform float uScale;
  uniform float uPixelRatio;
  uniform float uFadeStart;
  uniform float uFadeLen;
  uniform float uTwinkle;
  uniform float uSpeed;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = max(-mv.z, 0.1);
    float tw = 1.0 - uTwinkle + uTwinkle * (0.5 + 0.5 * sin(uTime * uSpeed * (0.6 + aPhase) + aPhase * 12.0));
    gl_PointSize = clamp(aSize * uScale * uPixelRatio / depth * (0.85 + 0.15 * tw), 1.0, 72.0 * uPixelRatio);
    vColor = aColor;
    vAlpha = tw * clamp(1.0 - (depth - uFadeStart) / uFadeLen, 0.12, 1.0);
  }
`;

const POINT_FRAGMENT = `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 1.7);
    float core = smoothstep(0.15, 0.0, d);
    gl_FragColor = vec4(vColor + vec3(core) * 0.55, glow * vAlpha * uOpacity);
  }
`;

const Universe = {
  ready: false,
  entered: false,
  boost: 0,
  hoverPause: false,
  photoAngle: 0,
  photoSpeed: 0.05,
  cards: [],
  phrases: [],
  materials: [],
  fly: null,
  resumeTimer: null,
  tmpVec: null,

  init() {
    this.canvas = $('#universe');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !LOW_POWER,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setClearColor(0x000000, 0);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, LOW_POWER ? 1.5 : 2);
    this.renderer.setPixelRatio(this.pixelRatio);

    this.scene = new THREE.Scene();
    this.tmpVec = new THREE.Vector3();
    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 3000);

    this.controls = new THREE.OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.rotateSpeed = 0.55;
    this.controls.zoomSpeed = 0.8;
    this.controls.enablePan = false;
    this.controls.minDistance = 12;
    this.controls.maxDistance = 190;
    this.controls.autoRotate = !MOTION_REDUCED && CONFIG.autoRotateSpeed > 0;
    this.controls.autoRotateSpeed = CONFIG.autoRotateSpeed;
    this.controls.enabled = false;
    this.controls.target.set(0, -6, 0);

    this.controls.addEventListener('start', () => {
      this.controls.autoRotate = false;
      clearTimeout(this.resumeTimer);
    });
    this.controls.addEventListener('end', () => {
      clearTimeout(this.resumeTimer);
      this.resumeTimer = setTimeout(() => {
        this.controls.autoRotate = !MOTION_REDUCED && CONFIG.autoRotateSpeed > 0;
      }, 7000);
    });

    this.buildStars();
    this.buildDust();
    this.buildGalaxy();
    this.buildCore();
    this.buildHeart();
    this.buildSparkles();
    this.buildGlows();

    this.photoGroup = new THREE.Group();
    this.scene.add(this.photoGroup);
    this.phraseGroup = new THREE.Group();
    this.scene.add(this.phraseGroup);

    this.resize();
    this.camera.position.copy(this.introPosition());
    this.camera.lookAt(this.controls.target);
    this.ready = true;
  },

  homeDistance() {
    const aspect = window.innerWidth / window.innerHeight;
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const needH = 30 / tanHalf;
    const needW = 35 / (tanHalf * aspect);
    return clamp(Math.max(needH, needW), 52, 160);
  },
  homePosition() {
    const elevation = window.innerWidth < window.innerHeight ? 1.05 : 0.5;
    return new THREE.Vector3(0, elevation, 1).normalize().multiplyScalar(this.homeDistance()).add(this.controls.target);
  },
  introPosition() {
    return new THREE.Vector3(0.35, 0.75, 1).normalize().multiplyScalar(this.homeDistance() * 2.7).add(this.controls.target);
  },

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.controls.target.set(0, w < h ? -2 : -6, 0);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const home = this.homeDistance();
    const boost = w < h ? 1.5 : 1;
    this.materials.forEach(m => {
      m.uniforms.uScale.value = (h / 2) * boost;
      const base = m.userData.baseFade;
      m.uniforms.uFadeStart.value = base >= 1e5 ? base : base + (home - 52);
    });
    this.cardRef = home;
  },

  makeMaterial({ fadeStart = 75, fadeLen = 160, twinkle = 0.35, speed = 1 } = {}) {
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScale: { value: window.innerHeight / 2 },
        uPixelRatio: { value: this.pixelRatio },
        uFadeStart: { value: fadeStart },
        uFadeLen: { value: fadeLen },
        uTwinkle: { value: twinkle },
        uSpeed: { value: speed },
        uOpacity: { value: 1 }
      },
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    material.userData.baseFade = fadeStart;
    this.materials.push(material);
    return material;
  },

  makePoints(pos, col, size, phase, material) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
    const points = new THREE.Points(geometry, material);
    this.scene.add(points);
    return points;
  },

  makeGlowTexture(inner, mid) {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.35, mid);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  },

  buildStars() {
    const n = LOW_POWER ? 2800 : 6000;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const phase = new Float32Array(n);
    const palette = ['#ffffff', '#ffffff', '#ffffff', '#cfe0ff', '#ffd1e6', '#e5ccff'].map(c => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      const r = rand(280, 620);
      const u = rand(-1, 1);
      const th = rand(0, TAU);
      const s = Math.sqrt(1 - u * u);
      pos.set([r * s * Math.cos(th), r * u, r * s * Math.sin(th)], i * 3);
      const c = pick(palette);
      const b = rand(0.55, 1);
      col.set([c.r * b, c.g * b, c.b * b], i * 3);
      size[i] = Math.random() < 0.06 ? rand(4.5, 7) : rand(1.6, 3.8);
      phase[i] = Math.random();
    }
    this.stars = this.makePoints(pos, col, size, phase, this.makeMaterial({ fadeStart: 1e6, fadeLen: 1, twinkle: 0.7, speed: 1.4 }));
  },

  buildDust() {
    const n = LOW_POWER ? 2500 : 6000;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const phase = new Float32Array(n);
    const palette = ['#6a3cff', '#3b5bff', '#b03cff', '#ff4fa0', '#ff7ac0'].map(c => new THREE.Color(c));
    const R = CONFIG.galaxyRadius * 1.4;
    for (let i = 0; i < n; i++) {
      const r = rand(5, R);
      const a = rand(0, TAU);
      pos.set([Math.cos(a) * r, gauss() * (1.2 + r * 0.05), Math.sin(a) * r], i * 3);
      const c = pick(palette);
      col.set([c.r * 0.45, c.g * 0.45, c.b * 0.45], i * 3);
      size[i] = rand(0.4, 1.1);
      phase[i] = Math.random();
    }
    this.dust = this.makePoints(pos, col, size, phase, this.makeMaterial({ twinkle: 0.5, speed: 0.8 }));
  },

  buildGalaxy() {
    const n = LOW_POWER ? 16000 : 40000;
    const R = CONFIG.galaxyRadius;
    const arms = CONFIG.galaxyArms;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const phase = new Float32Array(n);
    const stops = CONFIG.galaxyColors.map(c => new THREE.Color(c));
    const white = new THREE.Color('#ffffff');
    const c = new THREE.Color();
    const sign = () => (Math.random() < 0.5 ? 1 : -1);

    for (let i = 0; i < n; i++) {
      const r = 9 + Math.pow(Math.random(), 1.1) * (R - 7); // empieza fuera del corazón
      const branch = ((i % arms) / arms) * TAU;
      const spin = r * 0.155;
      const spread = 0.9 + r * 0.14;
      const x = Math.cos(branch + spin) * r + Math.pow(Math.random(), 3) * sign() * spread;
      const y = Math.pow(Math.random(), 3) * sign() * (0.5 + r * 0.05);
      const z = Math.sin(branch + spin) * r + Math.pow(Math.random(), 3) * sign() * spread;
      pos.set([x, y, z], i * 3);

      const isWhite = Math.random() < 0.07;
      if (isWhite) {
        c.copy(white);
      } else {
        const f = clamp((r - 9) / (R - 7), 0, 1) * (stops.length - 1);
        const k = Math.min(Math.floor(f), stops.length - 2);
        c.copy(stops[k]).lerp(stops[k + 1], f - k);
      }
      col.set([c.r * 0.9, c.g * 0.9, c.b * 0.9], i * 3);
      size[i] = isWhite ? rand(0.45, 0.85) : rand(0.2, 0.55) * (1.25 - 0.5 * r / R);
      phase[i] = Math.random();
    }
    this.galaxy = this.makePoints(pos, col, size, phase, this.makeMaterial({ twinkle: 0.35 }));
  },

  buildCore() {
    const n = LOW_POWER ? 1000 : 2400;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const phase = new Float32Array(n);
    const palette = ['#ffffff', '#ffd6e6', '#ff8fb8', '#ff4f86'].map(c => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      const r = Math.abs(gauss()) * 8 + 7;
      const u = rand(-1, 1);
      const th = rand(0, TAU);
      const s = Math.sqrt(1 - u * u);
      pos.set([r * s * Math.cos(th), r * u * 0.35, r * s * Math.sin(th)], i * 3);
      const c = pick(palette);
      col.set([c.r * 0.5, c.g * 0.5, c.b * 0.5], i * 3);
      size[i] = rand(0.25, 0.6);
      phase[i] = Math.random();
    }
    this.core = this.makePoints(pos, col, size, phase, this.makeMaterial({ twinkle: 0.45, speed: 1.6 }));
  },

  buildHeart() {
    const n = LOW_POWER ? 2600 : 5200;
    const k = CONFIG.heartScale;
    this.heartN = n;
    this.hHome = new Float32Array(n * 3);
    this.hPos = new Float32Array(n * 3);
    this.hVel = new Float32Array(n * 3);
    this.hState = new Uint8Array(n);   // 0 = en su lugar, 1 = suelta, 2 = regresando
    this.hLife = new Float32Array(n);
    this.hRet = new Float32Array(n);
    this.hEdge = new Uint8Array(n);

    const col = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const phase = new Float32Array(n);
    const reds = CONFIG.heartColors.map(c => new THREE.Color(c));
    const white = new THREE.Color('#ffe6ee');

    for (let i = 0; i < n; i++) {
      const p = heartPoint(rand(0, TAU));
      const edge = Math.random() < 0.55;
      const s = edge ? 1 - Math.abs(gauss()) * 0.05 : Math.sqrt(Math.random()) * 0.96;
      const x = p.x * s * k;
      const y = (p.y * s + 2.5) * k;
      const z = gauss() * 4.6 * (1 - 0.82 * s * s) * k;
      this.hHome.set([x, y, z], i * 3);
      this.hPos.set([x, y, z], i * 3);
      this.hEdge[i] = edge ? 1 : 0;

      const c = Math.random() < 0.04 ? white : (Math.random() < 0.85 ? reds[randInt(0, 2)] : reds[3]);
      col.set([c.r, c.g, c.b], i * 3);
      size[i] = edge ? rand(0.32, 0.6) : rand(0.26, 0.5);
      phase[i] = Math.random();
    }

    this.heart = this.makePoints(this.hPos, col, size, phase, this.makeMaterial({ fadeStart: 300, fadeLen: 1, twinkle: 0.18, speed: 2 }));
    this.heart.frustumCulled = false;
    this.heartPosAttr = this.heart.geometry.getAttribute('position');
    this.heartPosAttr.setUsage(THREE.DynamicDrawUsage);
  },

  buildSparkles() {
    const n = LOW_POWER ? 180 : 420;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const phase = new Float32Array(n);
    const palette = ['#ffffff', '#ffe0ee', '#ff9cc6'].map(c => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      const r = rand(7.5, 13);
      const u = rand(-1, 1);
      const th = rand(0, TAU);
      const s = Math.sqrt(1 - u * u);
      pos.set([r * s * Math.cos(th), r * u * 0.8 + 0.5, r * s * Math.sin(th)], i * 3);
      const c = pick(palette);
      col.set([c.r, c.g, c.b], i * 3);
      size[i] = rand(0.35, 0.85);
      phase[i] = Math.random();
    }
    this.sparkles = this.makePoints(pos, col, size, phase, this.makeMaterial({ fadeStart: 300, fadeLen: 1, twinkle: 1, speed: 2.6 }));
  },

  buildGlows() {
    const heartGlow = new THREE.SpriteMaterial({
      map: this.makeGlowTexture('rgba(255, 50, 90, 1)', 'rgba(255, 20, 70, 0.4)'),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.55
    });
    this.heartGlow = new THREE.Sprite(heartGlow);
    this.heartGlow.position.set(0, 0.4, 0);
    this.heartGlow.scale.set(24, 24, 1);
    this.scene.add(this.heartGlow);

    const galaxyGlow = new THREE.SpriteMaterial({
      map: this.makeGlowTexture('rgba(255, 90, 160, 0.55)', 'rgba(160, 40, 170, 0.18)'),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.45
    });
    this.galaxyGlow = new THREE.Sprite(galaxyGlow);
    this.galaxyGlow.scale.set(70, 70, 1);
    this.scene.add(this.galaxyGlow);
  },

  assemble() {
    for (let i = 0; i < this.heartN; i++) {
      const a = rand(0, TAU);
      const r = rand(14, 40);
      this.hPos[i * 3] = Math.cos(a) * r;
      this.hPos[i * 3 + 1] = gauss() * 4;
      this.hPos[i * 3 + 2] = Math.sin(a) * r;
      this.hState[i] = 2;
      this.hRet[i] = rand(0.6, 1.5);
    }
  },

  explode() {
    this.boost = 1;
    for (let i = 0; i < this.heartN; i++) {
      if (Math.random() < 0.85) {
        const u = rand(-1, 1);
        const th = rand(0, TAU);
        const s = Math.sqrt(1 - u * u);
        const sp = rand(5, 18);
        this.hVel[i * 3] = s * Math.cos(th) * sp;
        this.hVel[i * 3 + 1] = u * sp;
        this.hVel[i * 3 + 2] = s * Math.sin(th) * sp;
        this.hState[i] = 1;
        this.hLife[i] = rand(0.5, 1.5);
        this.hRet[i] = rand(1.4, 2.8);
      }
    }
  },

  updateHeart(t, dt) {
    this.boost = Math.max(0, this.boost - dt * 0.8);
    const b = MOTION_REDUCED ? 0.3 : heartbeat(t);
    const s = 1 + 0.08 * b + 0.06 * this.boost;
    const H = this.hHome;
    const P = this.hPos;
    const V = this.hVel;

    if (!MOTION_REDUCED) {
      const count = Math.round(dt * (LOW_POWER ? 22 : 45));
      for (let j = 0; j < count; j++) {
        const i = randInt(0, this.heartN - 1);
        if (this.hState[i] !== 0 || !this.hEdge[i]) continue;
        const i3 = i * 3;
        const len = Math.hypot(H[i3], H[i3 + 1], H[i3 + 2]) || 1;
        const sp = rand(1.5, 5);
        V[i3] = (H[i3] / len + rand(-0.4, 0.4)) * sp;
        V[i3 + 1] = (H[i3 + 1] / len + rand(-0.4, 0.4)) * sp;
        V[i3 + 2] = (H[i3 + 2] / len + rand(-0.4, 0.4)) * sp;
        this.hState[i] = 1;
        this.hLife[i] = rand(1.2, 3);
        this.hRet[i] = rand(0.7, 1.5);
      }
    }

    const follow = Math.min(1, dt * 16);
    const drag = Math.pow(0.4, dt);
    for (let i = 0; i < this.heartN; i++) {
      const i3 = i * 3;
      const tx = H[i3] * s;
      const ty = H[i3 + 1] * s;
      const tz = H[i3 + 2] * s;
      const st = this.hState[i];
      if (st === 0) {
        P[i3] += (tx - P[i3]) * follow;
        P[i3 + 1] += (ty - P[i3 + 1]) * follow;
        P[i3 + 2] += (tz - P[i3 + 2]) * follow;
      } else if (st === 1) {
        P[i3] += V[i3] * dt;
        P[i3 + 1] += V[i3 + 1] * dt;
        P[i3 + 2] += V[i3 + 2] * dt;
        V[i3] *= drag;
        V[i3 + 1] *= drag;
        V[i3 + 2] *= drag;
        this.hLife[i] -= dt;
        if (this.hLife[i] <= 0) this.hState[i] = 2;
      } else {
        const f = Math.min(1, dt * this.hRet[i]);
        P[i3] += (tx - P[i3]) * f;
        P[i3 + 1] += (ty - P[i3 + 1]) * f;
        P[i3 + 2] += (tz - P[i3 + 2]) * f;
        if (Math.abs(tx - P[i3]) + Math.abs(ty - P[i3 + 1]) + Math.abs(tz - P[i3 + 2]) < 0.05) this.hState[i] = 0;
      }
    }
    this.heartPosAttr.needsUpdate = true;

    this.heart.rotation.y = Math.sin(t * 0.35) * 0.55;
    const g = 24 * (1 + 0.14 * b + 0.1 * this.boost);
    this.heartGlow.scale.set(g, g, 1);
    this.heartGlow.material.opacity = 0.42 + 0.3 * b;
  },

  buildPhotos() {
    const n = PHOTOS.length;
    const front = $('#photoFront');
    PHOTOS.forEach((photo, i) => {
      const a = (i / n) * TAU;
      const r = CONFIG.photoRadius + (i % 2) * 4;
      const y = Math.sin(a * 2) * 4.5 + ((i % 3) - 1) * 1.6;
      const anchor = new THREE.Object3D();
      anchor.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      this.photoGroup.add(anchor);

      const el = createCard(photo, i);
      front.appendChild(el);
      this.cards.push({ anchor, el, back: false, hidden: false, world: new THREE.Vector3(), ndc: new THREE.Vector3() });
    });

    // Al pasar el cursor sobre una foto, las fotos dejan de girar para poder tocarla
    front.addEventListener('pointerover', e => { if (e.target.closest('.memory')) this.hoverPause = true; });
    front.addEventListener('pointerout', e => { if (e.target.closest('.memory')) this.hoverPause = false; });
  },

  updatePhotos() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const centerDist = this.camera.position.distanceTo(this.controls.target);
    const front = $('#photoFront');
    const back = $('#photoBack');

    for (const c of this.cards) {
      c.anchor.getWorldPosition(c.world);
      const dist = c.world.distanceTo(this.camera.position);
      c.ndc.copy(c.world).project(this.camera);

      const offscreen = c.ndc.z > 1 || Math.abs(c.ndc.x) > 1.4 || Math.abs(c.ndc.y) > 1.4;
      if (offscreen !== c.hidden) {
        c.hidden = offscreen;
        c.el.style.visibility = offscreen ? 'hidden' : '';
      }
      if (offscreen) continue;

      const x = (c.ndc.x * 0.5 + 0.5) * W;
      const y = (-c.ndc.y * 0.5 + 0.5) * H;
      const scale = clamp(this.cardRef / dist, 0.4, 1.2);
      const isBack = dist > centerDist + 1.5;

      // Cambia de capa solo cuando cruza al otro lado de la galaxia
      if (isBack !== c.back) {
        c.back = isBack;
        (isBack ? back : front).appendChild(c.el);
      }
      const opacity = isBack ? clamp(1 - (dist - centerDist) / 30, 0.35, 0.85) : 1;
      c.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      c.el.style.opacity = opacity.toFixed(2);
      c.el.style.zIndex = String(Math.round(5000 - dist * 10));
    }
  },


  makeTextTexture(text) {
    const fontSize = 64;
    const font = `italic 600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
    const c = document.createElement('canvas');
    const g = c.getContext('2d');
    g.font = font;
    const w = Math.ceil(g.measureText(text).width + 90);
    const h = 128;
    c.width = w;
    c.height = h;
    g.font = font;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    // Brillo de neón rosado
    g.shadowColor = 'rgba(255, 42, 133, 0.95)';
    g.shadowBlur = 22;
    g.fillStyle = '#ffd6ea';
    g.fillText(text, w / 2, h / 2);
    g.shadowBlur = 6;
    g.fillStyle = '#ffffff';
    g.fillText(text, w / 2, h / 2);
    const texture = new THREE.CanvasTexture(c);
    texture.minFilter = THREE.LinearFilter;
    return { texture, aspect: w / h };
  },

  buildPhrases() {
    const list = shuffle(PHRASES.slice());
    const n = list.length;
    list.forEach((text, i) => {
      const { texture, aspect } = this.makeTextTexture(text);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, opacity: 0 });
      const sprite = new THREE.Sprite(material);
      const a = (i / n) * TAU + rand(-0.15, 0.15);
      const r = rand(30, 46);
      sprite.position.set(Math.cos(a) * r, rand(-8, 13), Math.sin(a) * r);
      const height = 1.6;
      sprite.scale.set(height * aspect, height, 1);
      this.phraseGroup.add(sprite);
      // Cada frase aparece y desaparece a su propio ritmo (nunca todas a la vez)
      this.phrases.push({ sprite, phase: (i / n) * TAU * 2.3 + rand(0, 1) });
    });
  },

  updatePhrases(t) {
    for (const p of this.phrases) {
      const wave = Math.sin(t * 0.22 + p.phase);
      // Las frases muy cerca de la cámara se desvanecen para no tapar la vista
      p.sprite.getWorldPosition(this.tmpVec);
      const near = clamp((this.tmpVec.distanceTo(this.camera.position) - 30) / 18, 0, 1);
      p.sprite.material.opacity = clamp((wave - 0.15) * 1.8, 0, 0.95) * near;
    }
  },

  enter() {
    this.entered = true;
    this.assemble();
    this.fly = { from: this.camera.position.clone(), to: this.homePosition(), t: 0, dur: MOTION_REDUCED ? 0.4 : 4.2 };
  },

  /* Toque sin arrastrar: si fue sobre el corazón, estalla */
  onTap(x, y) {
    if (!this.entered) return;
    const center = new THREE.Vector3(0, 0.5, 0).project(this.camera);
    const sx = (center.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-center.y * 0.5 + 0.5) * window.innerHeight;
    const dist = this.camera.position.distanceTo(this.controls.target);
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const pxPerUnit = window.innerHeight / 2 / tanHalf / dist;
    if (Math.hypot(x - sx, y - sy) < 7 * CONFIG.heartScale / 0.42 * pxPerUnit) this.explode();
  },

  update(t, dt) {
    if (!this.ready) return;
    this.materials.forEach(m => { m.uniforms.uTime.value = t; });

    this.galaxy.rotation.y = t * 0.035;
    this.core.rotation.y = t * 0.12;
    this.dust.rotation.y = t * 0.016;
    this.stars.rotation.y = t * 0.004;
    this.sparkles.rotation.y = -t * 0.09;
    this.phraseGroup.rotation.y = t * 0.014;

    const targetSpeed = this.hoverPause || LetterModal.isOpen ? 0 : 0.05;
    this.photoSpeed += (targetSpeed - this.photoSpeed) * Math.min(1, dt * 3);
    this.photoAngle += this.photoSpeed * dt;
    this.photoGroup.rotation.y = this.photoAngle;

    this.updateHeart(t, dt);
    this.updatePhrases(t);

    if (this.fly) {
      this.fly.t = Math.min(1, this.fly.t + dt / this.fly.dur);
      this.camera.position.lerpVectors(this.fly.from, this.fly.to, easeInOutCubic(this.fly.t));
      this.camera.lookAt(this.controls.target);
      if (this.fly.t >= 1) {
        this.fly = null;
        this.controls.enabled = true;
      }
    } else {
      this.controls.update();
    }

    this.renderer.render(this.scene, this.camera);
    this.updatePhotos();
  }
};


const FX = {
  canvas: null,
  ctx: null,
  w: 0,
  h: 0,
  dpr: 1,
  parts: [],
  meteors: [],
  nextMeteor: 3,
  mouse: { x: -100, y: -100, active: false },
  follower: { x: -100, y: -100 },
  down: null,
  needsClear: false,

  init() {
    this.canvas = $('#fx');
    this.ctx = this.canvas.getContext('2d');
    this.heartSprites = [[255, 90, 150], [255, 50, 100], [255, 140, 190], [220, 110, 255]].map(c => makeHeartSprite(c, 64));
    this.sparkSprites = [[255, 150, 200], [255, 220, 240], [200, 150, 255]].map(c => makeGlowSprite(c, 32));
    this.resize();

    window.addEventListener('pointermove', e => this.onMove(e), { passive: true });
    window.addEventListener('pointerdown', e => {
      this.down = { x: e.clientX, y: e.clientY, time: performance.now() };
    }, { passive: true });
    window.addEventListener('pointerup', e => this.onUp(e), { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { this.mouse.active = false; });
  },

  resize() {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  },

  onMove(e) {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    if (e.pointerType === 'mouse') {
      if (!this.mouse.active) {
        this.follower.x = e.clientX;
        this.follower.y = e.clientY;
      }
      this.mouse.active = true;
      if (Math.random() < 0.5) this.spark(e.clientX, e.clientY);
    }
  },

  onUp(e) {
    if (!this.down) return;
    const moved = Math.hypot(e.clientX - this.down.x, e.clientY - this.down.y);
    const quick = performance.now() - this.down.time < 500;
    this.down = null;
    if (moved > 8 || !quick) return;
    this.burst(e.clientX, e.clientY, TOUCH_DEVICE ? 7 : 11);
    if (e.target === Universe.canvas) Universe.onTap(e.clientX, e.clientY);
  },

  spark(x, y) {
    this.parts.push({
      type: 'spark',
      x: x + rand(-4, 4),
      y: y + rand(-4, 4),
      vx: rand(-20, 20),
      vy: rand(-30, 10),
      life: 0,
      max: rand(0.5, 1.1),
      size: rand(6, 14),
      spr: pick(this.sparkSprites)
    });
  },

  burst(x, y, n = 11, spread = 1) {
    if (MOTION_REDUCED) n = Math.ceil(n / 3);
    for (let i = 0; i < n; i++) {
      this.parts.push({
        type: 'heart',
        x, y,
        vx: rand(-90, 90) * spread,
        vy: rand(-170, -50) * spread,
        life: 0,
        max: rand(1, 1.8),
        size: rand(12, 24),
        rot: rand(-0.5, 0.5),
        vr: rand(-1.5, 1.5),
        spr: pick(this.heartSprites)
      });
    }
    for (let i = 0; i < n / 2; i++) {
      this.parts.push({
        type: 'spark',
        x, y,
        vx: rand(-140, 140) * spread,
        vy: rand(-140, 140) * spread,
        life: 0,
        max: rand(0.4, 0.9),
        size: rand(8, 16),
        spr: pick(this.sparkSprites)
      });
    }
  },

  spawnMeteor() {
    const fromLeft = Math.random() < 0.5;
    const speed = rand(650, 1050);
    const angle = rand(0.25, 0.55);
    this.meteors.push({
      x: fromLeft ? rand(-50, this.w * 0.5) : rand(this.w * 0.5, this.w + 50),
      y: rand(-40, this.h * 0.35),
      vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
      vy: Math.sin(angle) * speed,
      life: 0,
      max: rand(0.7, 1.3),
      len: rand(90, 200)
    });
  },

  draw(t, dt) {
    const ctx = this.ctx;

    if (!MOTION_REDUCED) {
      this.nextMeteor -= dt;
      if (this.nextMeteor <= 0) {
        this.spawnMeteor();
        this.nextMeteor = rand(3, 8);
      }
    }

    if (!this.parts.length && !this.meteors.length && !this.mouse.active) {
      if (this.needsClear) {
        ctx.clearRect(0, 0, this.w, this.h);
        this.needsClear = false;
      }
      return;
    }
    this.needsClear = true;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = 'lighter';

    // Estrellas fugaces
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const m = this.meteors[i];
      m.life += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      const p = m.life / m.max;
      if (p >= 1) {
        this.meteors.splice(i, 1);
        continue;
      }
      const fade = Math.sin(p * Math.PI);
      const sp = Math.hypot(m.vx, m.vy);
      const tx = m.x - (m.vx / sp) * m.len;
      const ty = m.y - (m.vy / sp) * m.len;
      const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * fade})`);
      grad.addColorStop(0.3, `rgba(255, 170, 220, ${0.45 * fade})`);
      grad.addColorStop(1, 'rgba(255, 120, 200, 0)');
      ctx.globalAlpha = 1;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.globalAlpha = fade;
      ctx.drawImage(this.sparkSprites[1], m.x - 8, m.y - 8, 16, 16);
    }

    if (this.mouse.active) {
      const f = Math.min(1, dt * 9);
      this.follower.x += (this.mouse.x - this.follower.x) * f;
      this.follower.y += (this.mouse.y - this.follower.y) * f;
      ctx.globalAlpha = 0.5 + 0.15 * Math.sin(t * 4);
      ctx.drawImage(this.sparkSprites[0], this.follower.x - 20, this.follower.y - 20, 40, 40);
    }

    if (this.parts.length > 320) this.parts.splice(0, this.parts.length - 320);

    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.life += dt;
      const prog = p.life / p.max;
      if (prog >= 1) {
        this.parts.splice(i, 1);
        continue;
      }
      if (p.type === 'heart') {
        p.vx *= Math.pow(0.5, dt);
        p.vy = p.vy * Math.pow(0.6, dt) - 25 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        const a = prog < 0.15 ? prog / 0.15 : 1 - (prog - 0.15) / 0.85;
        const d = p.size * (0.7 + 0.3 * Math.min(1, prog * 5));
        ctx.globalAlpha = a;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.drawImage(p.spr, -d, -d, d * 2, d * 2);
        ctx.restore();
      } else {
        p.vx *= Math.pow(0.3, dt);
        p.vy *= Math.pow(0.3, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        ctx.globalAlpha = 1 - prog;
        const d = p.size * (1 - prog * 0.5);
        ctx.drawImage(p.spr, p.x - d / 2, p.y - d / 2, d, d);
      }
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
};

function createCard(photo, index) {
  const card = document.createElement('article');
  card.className = 'memory';
  card.dataset.index = String(index);
  card.style.setProperty('--dur', rand(5.5, 8.5).toFixed(2) + 's');
  card.style.setProperty('--delay', (-rand(0, 6)).toFixed(2) + 's');

  const caption = escapeHTML(photo.caption);
  card.innerHTML = `
    <div class="memory__float">
      <figure class="memory__frame">
        <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt || photo.caption)}" decoding="async" draggable="false">
        <div class="memory__placeholder" aria-hidden="true">
          <span class="memory__placeholder-heart">♥</span>
          <span class="memory__placeholder-text">${escapeHTML(photo.src)}</span>
        </div>
      </figure>
      <p class="memory__caption">${caption}</p>
      <button class="btn-more" type="button" data-index="${index}" aria-label="Ver más: ${caption}">♡ VER MÁS ♡</button>
    </div>`;

  const img = card.querySelector('img');
  img.addEventListener('error', () => card.classList.add('is-missing'));
  return card;
}

const LetterModal = {
  isOpen: false,
  lastFocus: null,

  init() {
    this.modal = $('#letterModal');
    this.card = $('.letter', this.modal);
    this.photoEl = $('#letterPhoto');
    this.titleEl = $('#letterTitle');
    this.bodyEl = $('#letterBody');
    this.signEl = $('#letterSign');
    this.closeBtn = $('.letter__close', this.modal);

    this.photoEl.addEventListener('error', () => { this.photoEl.hidden = true; });

    this.modal.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) this.close();
    });

    document.addEventListener('keydown', e => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') {
        this.close();
      } else if (e.key === 'Tab') {
        const focusables = Array.from(this.card.querySelectorAll('button'));
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    const holder = $('#letterHearts');
    const count = LOW_POWER ? 12 : 22;
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.textContent = pick(['♥', '♡', '❤', '✦']);
      span.style.left = rand(0, 100).toFixed(1) + '%';
      span.style.fontSize = rand(10, 26).toFixed(0) + 'px';
      span.style.animationDuration = rand(7, 14).toFixed(1) + 's';
      span.style.animationDelay = (-rand(0, 14)).toFixed(1) + 's';
      span.style.setProperty('--drift', rand(-60, 60).toFixed(0) + 'px');
      holder.appendChild(span);
    }
  },

  open(letter, { final = false, photo = null } = {}) {
    this.lastFocus = document.activeElement;

    if (photo) {
      this.photoEl.hidden = false;
      this.photoEl.src = photo;
      this.photoEl.alt = letter.title;
    } else {
      this.photoEl.hidden = true;
      this.photoEl.removeAttribute('src');
    }

    this.titleEl.textContent = letter.title;
    this.bodyEl.innerHTML = '';
    letter.paragraphs.forEach((text, i) => {
      const p = document.createElement('p');
      p.textContent = text;
      p.style.animationDelay = (0.55 + i * 0.22).toFixed(2) + 's';
      this.bodyEl.appendChild(p);
    });
    this.signEl.textContent = letter.signature || CONFIG.signature;
    this.signEl.style.animationDelay = (0.7 + letter.paragraphs.length * 0.22).toFixed(2) + 's';
    this.card.classList.toggle('letter--final', final);
    this.card.scrollTop = 0;

    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
    this.isOpen = true;

    setTimeout(() => this.closeBtn.focus({ preventScroll: true }), 450);
    FX.burst(window.innerWidth / 2, window.innerHeight * 0.45, final ? 26 : 14, 1.6);
  },

  close() {
    if (!this.isOpen) return;
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
    this.isOpen = false;
    if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
      this.lastFocus.focus({ preventScroll: true });
    }
  }
};

function playButtonEffect(btn, e) {
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.4;
  const fromKeyboard = !e || e.detail === 0;
  const cx = fromKeyboard ? rect.width / 2 : e.clientX - rect.left;
  const cy = fromKeyboard ? rect.height / 2 : e.clientY - rect.top;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = cx - size / 2 + 'px';
  ripple.style.top = cy - size / 2 + 'px';
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());

  btn.classList.remove('is-clicked');
  void btn.offsetWidth; // reinicia la animación
  btn.classList.add('is-clicked');
}

const Music = {
  init() {
    this.audio = $('#bgMusic');
    this.btn = $('#musicBtn');
    this.btn.addEventListener('click', () => this.toggle());
  },
  play(silent = false) {
    return this.audio.play()
      .then(() => {
        this.btn.textContent = '⏸ Pausar música';
        this.btn.classList.add('is-playing');
      })
      .catch(() => {
        if (!silent) this.btn.textContent = '🎵 Agrega musica.mp3';
      });
  },
  toggle() {
    if (this.audio.paused) {
      this.play();
    } else {
      this.audio.pause();
      this.btn.textContent = '🎵 Música';
      this.btn.classList.remove('is-playing');
    }
  }
};

function enterUniverse() {
  if (document.body.classList.contains('entered')) return;
  const intro = $('#intro');
  intro.classList.add('is-hidden');
  intro.addEventListener('transitionend', () => intro.remove(), { once: true });
  document.body.classList.add('entered');
  Universe.enter();
  FX.burst(window.innerWidth / 2, window.innerHeight / 2, 24, 1.8);
  Music.play(true); // intenta sonar la música si existe musica.mp3
}

function showStartError(message) {
  const el = $('#introError');
  el.textContent = message;
  el.hidden = false;
  $('#enterBtn').disabled = true;
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  const t = now / 1000;
  Universe.update(t, dt);
  FX.draw(t, dt);
  requestAnimationFrame(loop);
}

function start() {
  if (typeof THREE === 'undefined' || !THREE.OrbitControls) {
    showStartError('No se pudo cargar el motor 3D. Revisa que haya conexión a internet y vuelve a abrir la página.');
    return;
  }
  try {
    Universe.init();
  } catch (err) {
    console.error(err);
    showStartError('Este navegador no pudo iniciar el universo 3D (WebGL). Prueba con Chrome, Edge, Firefox o Safari actualizados.');
    return;
  }

  FX.init();
  LetterModal.init();
  Music.init();
  Universe.buildPhotos();

  const fontReady = document.fonts && document.fonts.load
    ? Promise.race([document.fonts.load('italic 600 64px "Cormorant Garamond"'), new Promise(r => setTimeout(r, 2500))])
    : Promise.resolve();
  fontReady.catch(() => {}).then(() => Universe.buildPhrases());

  $('#photoFront').addEventListener('click', e => {
    const card = e.target.closest('.memory');
    if (!card) return;
    const btn = card.querySelector('.btn-more');
    playButtonEffect(btn, e.target.closest('.btn-more') ? e : null);
    const photo = PHOTOS[Number(card.dataset.index)];
    if (photo) setTimeout(() => LetterModal.open(photo.letter, { photo: photo.src }), 260);
  });

  const finalBtn = $('#finalBtn');
  finalBtn.addEventListener('click', e => {
    playButtonEffect(finalBtn, e);
    setTimeout(() => LetterModal.open(FINAL_LETTER, { final: true }), 300);
  });

  const enterBtn = $('#enterBtn');
  enterBtn.addEventListener('click', e => {
    playButtonEffect(enterBtn, e);
    setTimeout(enterUniverse, 250);
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      Universe.resize();
      FX.resize();
    }, 120);
  });

  requestAnimationFrame(t => {
    lastTime = t;
    requestAnimationFrame(loop);
  });
}

start();
