import { VERDICTS, momentDe } from './verdicts.js';

const $ = (id) => document.getElementById(id);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Jean-Mi ---------- */
const TISSUS = {
  slip: { tissu: '#fff', ceinture: '#2f7de1', couture: '#b9c0d6' },
  envers: { tissu: '#f1ecdc', ceinture: '#b8b2a0', couture: '#b8b2a0' },
  jogging: { tissu: '#ff3d7f', ceinture: '#fff', couture: '#b81c55' },
  leopard: { tissu: 'url(#leopard)', ceinture: '#2b1608', couture: 'none' }
};
const DESCRIPTIONS = {
  slip: 'en slip kangourou blanc, mains sur les hanches',
  envers: 'avec son slip à l’envers, étiquette visible',
  jogging: 'avec un slip rose par-dessus son jogging violet',
  leopard: 'en slip léopard, très sûr de lui',
  radio: 'caché derrière une énorme radiocassette'
};
const TAILLE_BASSE = 384;
const CRANS = [
  'Ça maintient.',
  'Là, on est sur du Michel Sardou.',
  'Jean-Mi vient de changer d’octave.',
  'Ce n’est plus un slip, c’est une salopette.',
];

let tenue = 'slip';
let cran = 0;
let slipY = TAILLE_BASSE; // hauteur affichée de la ceinture
let vitesse = 0;
let mulet = Number(localStorage.getItem('mulet')) || 23;
let muletAffiche = mulet;

const demiTaille = (y) => 59 + Math.max(0, 370 - y) * 0.205;

function dessinerSlip() {
  const y = slipY, w = demiTaille(y), g = 200 - w, d = 200 + w;
  const entre = 462 - (TAILLE_BASSE - y) * 0.08;
  // Plus on tire, plus l'échancrure remonte.
  const cuisse = 418 - (TAILLE_BASSE - y) * 0.45, wc = demiTaille(cuisse) + 2;
  $('tissu').setAttribute('d', `M${g} ${y}H${d}L${200 + wc} ${cuisse}Q222 ${cuisse + 8} 213 ${entre}H187Q178 ${cuisse + 8} ${200 - wc} ${cuisse}Z`);
  $('ceinture').setAttribute('d', `M${g} ${y + 5}H${d}`);
  $('couture').setAttribute('d', `M188 ${y + 12}V${entre - 22}L200 ${entre - 4}M212 ${y + 12}V${entre - 40}L192 ${entre - 14}`);
  $('etiquette').setAttribute('transform', `translate(0 ${y + 12})`);
}

function dessinerMulet(t) {
  const bas = 186 + Math.min(muletAffiche, 160) * 2.6;
  const large = 72 + Math.min(muletAffiche, 160) * 0.48;
  const vent = (k) => (calme ? 0 : Math.sin(t / 700 + k) * (3 + muletAffiche * 0.06));
  const g = 200 - large, d = 200 + large;
  let pointes = '';
  for (let i = 1; i <= 6; i++) {
    const x = g + (i * large) / 3;
    pointes += `Q${x - large / 6 + vent(i)} ${bas + 24} ${x + vent(i)} ${bas - 8}`;
  }
  const milieu = (190 + bas) / 2;
  $('criniere').setAttribute('d', `M156 84Q140 150 ${g + 8} 190Q${g - 10 + vent(0)} ${milieu} ${g + vent(0)} ${bas - 8}${pointes}Q${d + 10 + vent(6)} ${milieu} ${d - 8} 190Q260 150 244 84Z`);
  $('meches').setAttribute('d', [-1, 1].map((s) => `M${200 + s * 52} 140Q${200 + s * 62} 175 ${200 + s * (large - 14) + vent(2)} ${bas - 20}`).join(''));
}

function image(t) {
  const cible = TAILLE_BASSE - cran * 42;
  vitesse = calme ? 0 : (vitesse + (cible - slipY) * 0.16) * 0.78;
  slipY = calme ? cible : slipY + vitesse;
  muletAffiche += (mulet - muletAffiche) * (calme ? 1 : 0.1);
  dessinerSlip();
  dessinerMulet(t);
  requestAnimationFrame(image);
}

function habiller(nouvelle) {
  tenue = nouvelle;
  cran = 0;
  const radio = tenue === 'radio';
  $('radio').style.display = radio ? '' : 'none';
  $('slip').style.display = radio ? 'none' : '';
  $('jogging').style.display = tenue === 'jogging' ? '' : 'none';
  $('etiquette').style.display = tenue === 'envers' ? '' : 'none';
  $('brasG').setAttribute('d', radio ? 'M128 226 72 320 98 400' : 'M128 226 66 306 134 366');
  $('brasD').setAttribute('d', radio ? 'M272 226 328 320 302 400' : 'M272 226 334 306 266 366');
  if (!radio) {
    $('tissu').setAttribute('fill', TISSUS[tenue].tissu);
    $('ceinture').setAttribute('stroke', TISSUS[tenue].ceinture);
    $('couture').setAttribute('stroke', TISSUS[tenue].couture);
  }
  $('legende').textContent = `Jean-Mi, moustache et coupe mulet, ${DESCRIPTIONS[tenue]}`;
  $('replique').textContent = '';
}

/* ---------- Clac ---------- */
let audio;
function sonClac() {
  audio ??= new AudioContext();
  const duree = 0.12, tampon = audio.createBuffer(1, audio.sampleRate * duree, audio.sampleRate);
  const d = tampon.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 8;
  const source = audio.createBufferSource(), volume = audio.createGain();
  source.buffer = tampon;
  volume.gain.value = 0.35;
  source.connect(volume).connect(audio.destination);
  source.start();
}

function rejouer(el, classe) {
  el.classList.remove(classe);
  void el.getBoundingClientRect();
  el.classList.add(classe);
  setTimeout(() => el.classList.remove(classe), 900);
}

$('remonter').addEventListener('click', () => {
  if (tenue === 'radio') {
    $('replique').textContent = 'Quel slip ?';
    return rejouer($('jeanmi'), 'choc');
  }
  if (cran < CRANS.length) {
    $('replique').textContent = CRANS[cran];
    cran++;
    return;
  }
  cran = 0;
  $('replique').textContent = 'L’élastique a parlé.';
  rejouer($('clac'), 'oui');
  rejouer($('jeanmi'), 'choc');
  sonClac();
});

/* ---------- Verdict ---------- */
const force = new URLSearchParams(location.search).get('jour');
let moment = Object.hasOwn(VERDICTS, force ?? '') ? force : momentDe(new Date());
let iLigne = 0;

function afficherLigne() {
  const { lignes } = VERDICTS[moment];
  $('ligne').textContent = lignes[iLigne % lignes.length];
  $('longueur').textContent = `${mulet} cm`;
}

function afficher() {
  const v = VERDICTS[moment];
  document.documentElement.style.setProperty('--fond', v.fond);
  document.documentElement.style.setProperty('--accent', v.accent);
  $('mot').textContent = v.mot;
  document.title = `${v.mot.replace('\u2060', '')} Est-ce qu’on doit mettre un slip ?`;
  iLigne = Math.floor(Math.random() * v.lignes.length);
  habiller(v.tenue);
  afficherLigne();
  for (const b of $('calendrier').querySelectorAll('button')) b.toggleAttribute('aria-current', b.dataset.moment === moment);
}

$('autre').addEventListener('click', () => {
  iLigne++;
  mulet += 4;
  localStorage.setItem('mulet', mulet);
  afficherLigne();
});

for (const [cle, v] of Object.entries(VERDICTS)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.moment = cle;
  b.append(Object.assign(document.createElement('span'), { textContent: v.nom }), Object.assign(document.createElement('span'), { textContent: v.court }));
  b.addEventListener('click', () => {
    moment = cle;
    afficher();
    scrollTo({ top: 0, behavior: calme ? 'auto' : 'smooth' });
  });
  const li = document.createElement('li');
  li.append(b);
  $('calendrier').append(li);
}

/* ---------- Sondage (Supabase, via /api/votes) ---------- */
const CHOIX = {
  slip: ['Slip', '#ff3d7f', 'Solide. On peut compter sur vous.'],
  calecon: ['Caleçon', '#36cfc0', 'On respecte. Ça flotte, mais on respecte.'],
  rien: ['Rien du tout', '#ff7a1a', 'Merci de ne pas vous asseoir sur le canapé en skaï.'],
  employeur: ['Je préfère ne pas répondre sur le Wi-Fi du bureau', '#8f86ff', 'Donc rien du tout. C’est noté.']
};
let monVote = localStorage.getItem('vote');

for (const [cle, [nom, couleur]] of Object.entries(CHOIX)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'choix';
  b.dataset.choix = cle;
  b.style.setProperty('--c', couleur);
  b.innerHTML = `<span>${nom}<em></em></span><i><b></b></i>`;
  b.addEventListener('click', () => voter(cle));
  $('sondage').append(b);
}

const boutonsVote = [...$('sondage').children];
const verrouiller = (oui) => boutonsVote.forEach((b) => { b.disabled = oui; });

function afficherVotes(votes) {
  const total = Object.values(votes).reduce((a, b) => a + b, 0);
  for (const b of boutonsVote) {
    const part = total ? Math.round((votes[b.dataset.choix] / total) * 100) : 0;
    b.style.setProperty('--part', `${part}%`);
    b.querySelector('em').textContent = `${part} %`;
    b.setAttribute('aria-pressed', b.dataset.choix === monVote);
  }
  verrouiller(Boolean(monVote));
  const compte = total ? `${total} ${total > 1 ? 'derrières consultés' : 'derrière consulté'}.` : 'Aucun derrière consulté. Soyez le premier.';
  $('statut').textContent = monVote ? `${CHOIX[monVote][2]} ${compte}` : compte;
}

async function appeler(options) {
  const res = await fetch('/api/votes', options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function voter(choix) {
  verrouiller(true);
  try {
    const votes = await appeler({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ choix }) });
    monVote = choix;
    localStorage.setItem('vote', choix);
    afficherVotes(votes);
  } catch {
    verrouiller(false);
    $('statut').textContent = 'Le Minitel est en panne. Votre vote n’est pas parti, réessayez.';
  }
}

appeler().then(afficherVotes).catch(() => {
  verrouiller(true);
  $('statut').textContent = 'Le Minitel est en panne. Le sondage revient bientôt.';
});

afficher();
requestAnimationFrame(image);
