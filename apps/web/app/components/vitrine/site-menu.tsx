import { projects } from '../../content/projects';

/** « Menu » fixe, présent sur toutes les pages. */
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
        <summary>
          <span className="site-menu-label">Menu</span>
        </summary>
        <ul className="site-menu-panel">
          <li>
            <a href={homePath}>Accueil</a>
          </li>
          <li>
            <a href={`${homePath}#epicc`}>L’esprit EPICC</a>
          </li>
          <li>
            <a href={`${homePath}#a-propos`}>À propos de Chloé</a>
          </li>
          <li>
            <a href={`${homePath}#prestations`}>Les expertises</a>
          </li>
          <li>
            <details className="site-menu-projects">
              <summary>Les projets clients</summary>
              <ul>
                {projects.map(
                  ({ name, page }) =>
                    page && (
                      <li key={name}>
                        <a href={basePath + page.path}>{name}</a>
                      </li>
                    ),
                )}
              </ul>
            </details>
          </li>
          <li>
            <a href={`${homePath}#contact`}>Contact</a>
          </li>
          <li>
            <a href={legalNoticePath}>Mentions légales</a>
          </li>
        </ul>
      </details>
    </nav>
  );
}
