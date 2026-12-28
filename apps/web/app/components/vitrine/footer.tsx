import { contactEmail } from '../../content/contact';
import { developerLinkedinUrl } from '../../content/developer';
import { instagramProfileUrl } from '../../content/instagram';
import { googlePageUrl, type SocialLinks } from '../../content/social';
import { Artwork } from './artwork';
import { ConsentSettingsButton } from './consent-settings-button';
import { OptionalLink } from './optional-link';

const sections = [
  { name: 'À propos', url: '#a-propos' },
  { name: 'Les expertises', url: '#prestations' },
  { name: 'Projets clients', url: '#projets' },
];

export function Footer({
  legalNoticePath,
  socialLinks,
}: {
  legalNoticePath: string;
  socialLinks: SocialLinks;
}) {
  const networks = [
    { name: 'Facebook', url: socialLinks.facebook },
    { name: 'Instagram', url: instagramProfileUrl },
    { name: 'LinkedIn', url: socialLinks.linkedin },
    { name: 'Google', url: googlePageUrl },
  ];
  return (
    <footer className="vitrine-footer">
      <div className="vitrine-footer-content">
        <div className="vitrine-footer-main">
          <a
            className="vitrine-footer-logo"
            href="#contenu"
            aria-label="EPICC, retour en haut"
          >
            <Artwork
              file="epicc-logo-blanc.png"
              width={80}
              height={61}
              sizes="(max-width: 900px) 120px, 80px"
            />
          </a>
          <nav className="vitrine-footer-column" aria-label="Pied de page">
            <p className="vitrine-footer-title">Navigation</p>
            <ul>
              {sections.map(({ name, url }) => (
                <li key={name}>
                  <a href={url}>{name}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="vitrine-footer-column" aria-label="Réseaux sociaux">
            <p className="vitrine-footer-title">Réseaux</p>
            <ul>
              {networks.map(({ name, url }) => (
                <li key={name}>
                  <OptionalLink href={url}>{name}</OptionalLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="vitrine-footer-column vitrine-footer-contact">
            <p className="vitrine-footer-title">Contact</p>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
        </div>
        <div className="vitrine-footer-credits">
          <a href={legalNoticePath}>Mentions légales</a>
          <ConsentSettingsButton />
          <p>
            Imaginé par epicc
            <br />
            Développé par{' '}
            <a
              href={developerLinkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              @Nicolas Marin
            </a>
          </p>
        </div>
      </div>
      <Artwork
        className="vitrine-footer-visual"
        file="footer-sardines.png"
        width={600}
        height={236}
        sizes="(max-width: 900px) 100vw, 31vw"
      />
    </footer>
  );
}
