import { projects } from '../../content/projects';

const sections = [
  { anchor: 'epicc', label: 'L’esprit EPICC' },
  { anchor: 'a-propos', label: 'À propos de Chloé' },
  { anchor: 'prestations', label: 'Les expertises' },
  { anchor: 'projets', label: 'Les projets clients' },
  { anchor: 'contact', label: 'Contact' },
];

/** Burger fixe, présent sur toutes les pages. */
export function SiteMenu({
  basePath,
  homePath,
  legalNoticePath,
}: {
  basePath: string;
  homePath: string;
  legalNoticePath: string;
}) {
  return (
    <nav className="site-menu" aria-label="Menu du site">
      <details>
        <summary aria-label="Menu">
          <span className="site-menu-burger" aria-hidden="true" />
        </summary>
        <div className="site-menu-panel">
          <ul>
            <li>
              <a href={homePath}>Accueil</a>
            </li>
            {sections.map(({ anchor, label }) => (
              <li key={anchor}>
                <a href={`${homePath}#${anchor}`}>{label}</a>
              </li>
            ))}
            <li>
              <a href={legalNoticePath}>Mentions légales</a>
            </li>
          </ul>
          <ul className="site-menu-clients" aria-label="Pages clients">
            {projects.map(
              ({ name, page }) =>
                page && (
                  <li key={name}>
                    <a href={basePath + page.path}>{name}</a>
                  </li>
                ),
            )}
          </ul>
        </div>
      </details>
    </nav>
  );
}
