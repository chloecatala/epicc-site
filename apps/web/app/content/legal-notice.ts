import { goatCounterCode, googleAnalyticsId } from './audience';

export const legalNoticePath = '/mentions-legales/';

export const legalNoticeTitle = 'Mentions légales | EPICC';

export const legalNoticeDescription =
  'Mentions légales du site EPICC : éditeur, hébergement, propriété intellectuelle, données personnelles et contact.';

export type LegalSection = {
  id?: string;
  title: string;
  paragraphs: readonly string[];
};

export const legalSections: readonly LegalSection[] = [
  {
    title: 'Éditeur du site',
    paragraphs: [
      'Le site epiccommunication.fr est édité par EPICC, société par actions simplifiée (SAS) de communication et d’identité visuelle basée à Toulouse.',
      'Siège : 6 rue Saint-Paul, 31500 Toulouse.',
      'Capital social : 1 000 €.',
      'SIREN : 106 682 982. SIRET : 106 682 982 00017. RCS Toulouse.',
      'Activité principale (APE 70.21Z) : conseil en relations publiques et communication.',
      'Directrice de la publication : Chloé Catala.',
    ],
  },
  {
    title: 'Conception du site',
    paragraphs: ['Site imaginé par epicc et développé par Nicolas Marin.'],
  },
  {
    title: 'Hébergement',
    paragraphs: [
      'Le site est hébergé par GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
    ],
  },
  {
    title: 'Propriété intellectuelle',
    paragraphs: [
      'Les textes, photographies, vidéos, logos et identités visuelles présentés sur ce site sont protégés par le droit d’auteur. Les créations réalisées pour les clients d’EPICC restent la propriété de leurs titulaires respectifs.',
      'Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite.',
    ],
  },
  {
    title: 'Données personnelles',
    paragraphs: [
      'Les informations saisies dans le formulaire de contact (nom, prénom, adresse e-mail et message) servent uniquement à répondre à votre demande. Elles sont transmises par le service Web3Forms et ne sont ni vendues ni cédées.',
      ...(googleAnalyticsId
        ? []
        : [
            'Le flux des publications Instagram est fourni par Instagram (Meta), qui peut déposer des cookies ou traceurs depuis votre navigateur.',
          ]),
      ...(goatCounterCode
        ? [
            'La fréquentation du site est mesurée avec GoatCounter, sans cookie. Les statistiques sont anonymes : pages vues, site de provenance, pays, langue, navigateur et taille d’écran. L’adresse IP n’est pas conservée.',
          ]
        : []),
      'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et de suppression de vos données : écrivez à contact@epiccommunication.fr.',
    ],
  },
  ...(googleAnalyticsId
    ? [
        {
          id: 'cookies',
          title: 'Cookies et traceurs',
          paragraphs: [
            'Google Analytics et le flux Instagram ne sont chargés qu’avec votre accord. Votre choix est conservé 6 mois dans votre navigateur, puis le bandeau vous est de nouveau proposé.',
            'Mesure d’audience : avec votre accord, Google Analytics (Google Ireland Limited) mesure la fréquentation du site. Des données peuvent être transférées vers les États-Unis. Les cookies concernés commencent par _ga.',
            'Publications Instagram : avec votre accord, Instagram (Meta) affiche le flux des publications et peut déposer des cookies ou traceurs.',
            'Vous pouvez modifier votre choix à tout moment avec le bouton « Gérer mes cookies », en bas de l’accueil, des pages clients et de cette page. Refuser n’empêche pas de consulter le site.',
          ],
        },
      ]
    : []),
  {
    title: 'Contact',
    paragraphs: ['Pour toute question : contact@epiccommunication.fr.'],
  },
];
