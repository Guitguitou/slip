// tenue : ce que porte Jean-Mi. fond / accent : couleurs de la page.
export const VERDICTS = {
  lundi: {
    nom: 'Lundi', court: 'Oui, hélas', mot: 'Oui, hélas.', tenue: 'slip', fond: '#ffd21f', accent: '#ff3d7f',
    lignes: ['C’est lundi. Il faut bien que quelque chose te soutienne.', 'Un slip, un café, et on fait semblant jusqu’à 18 h.', 'Le lundi, le slip est propre. Profites-en, ça ne va pas durer.']
  },
  mardi: {
    nom: 'Mardi', court: 'Oui', mot: 'Oui.', tenue: 'slip', fond: '#ffd21f', accent: '#ff3d7f',
    lignes: ['Réunion en présentiel. On ne négocie pas.', 'Et pas celui d’hier. On t’a vu.', 'Le comité d’entreprise a voté. C’était serré. Le slip aussi.']
  },
  mercredi: {
    nom: 'Mercredi', court: 'Par-dessus', mot: 'Oui, par-\u2060dessus.', tenue: 'jogging', fond: '#36cfc0', accent: '#ff3d7f',
    lignes: ['Superman le fait depuis 1938. Personne ne lui a rien dit.', 'Mercredi, c’est sport. Le slip prend l’air, toi aussi.', 'Par-dessus, on voit qu’il est propre. C’est du management visuel.']
  },
  jeudi: {
    nom: 'Jeudi', court: 'À l’envers', mot: 'Oui, à l’envers.', tenue: 'envers', fond: '#36cfc0', accent: '#ff3d7f',
    lignes: ['Quatrième jour. À l’envers, il est neuf.', 'C’est de l’écologie. En 86, on appelait ça être célibataire.', 'L’étiquette devant, la dignité derrière.']
  },
  vendredi: {
    nom: 'Vendredi', court: 'Le beau', mot: 'Oui, le beau.', tenue: 'leopard', fond: '#ff7a1a', accent: '#ffd21f',
    lignes: ['Ce soir, y a boum chez Sandrine. Sors le léopard.', 'On ne sait jamais. Enfin si, on sait. Mais mets-le quand même.', 'Le beau slip ne promet rien. Il suggère une Renault Fuego.']
  },
  samedi: {
    nom: 'Samedi', court: 'Facultatif', mot: 'Facultatif.', tenue: 'radio', fond: '#ff8fb8', accent: '#ffd21f',
    lignes: ['Tant que la radiocassette a des piles, tout va bien.', 'Samedi, c’est Castorama. Réfléchis quand même.', 'Facultatif, sauf mariage. Et encore, ça dépend du côté.']
  },
  dimanche: {
    nom: 'Dimanche', court: 'Non', mot: 'Non.', tenue: 'radio', fond: '#ff8fb8', accent: '#ffd21f',
    lignes: ['Le dimanche, même l’élastique se repose.', 'Mais ferme les volets, les Morel sont à table.', 'Attention toutefois à la friteuse.']
  },
  nuit: {
    nom: 'La nuit', court: 'Laisse respirer', mot: 'Laisse respirer.', tenue: 'radio', fond: '#8f86ff', accent: '#ffd21f',
    lignes: ['Il est tard. Libère-les. Tes soucis, on veut dire.', 'La nuit, le mulet pousse. Ne le comprime pas.', 'Un slip sous un pyjama, c’est une ceinture avec des bretelles.']
  }
};

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

export function momentDe(date) {
  const h = date.getHours();
  return h >= 23 || h < 6 ? 'nuit' : JOURS[date.getDay()];
}
