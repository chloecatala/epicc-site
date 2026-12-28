import { VitrineFilm } from './film';

export function Opening({
  film,
  mobileFilm,
}: {
  film: string | undefined;
  mobileFilm: string | undefined;
}) {
  return (
    <section className="vitrine-opening" aria-label="Bienvenue chez EPICC">
      <div className="vitrine-cover">
        <VitrineFilm
          source={film}
          file="signature-affiche.webp"
          width={1819}
          height={1019}
          alt="Chloé signe la vitrine d’un restaurant."
          eager
          controls={false}
          soundToggle
          className="vitrine-film-wide"
        />
        {mobileFilm && (
          <VitrineFilm
            source={mobileFilm}
            file="signature-affiche-mobile.webp"
            width={1080}
            height={1920}
            alt="Chloé signe la vitrine d’un restaurant."
            eager
            controls={false}
            soundToggle
            className="vitrine-film-tall"
          />
        )}
      </div>
      <nav className="vitrine-navigation" aria-label="Navigation principale">
        <div className="vitrine-navigation-actions">
          <div className="vitrine-navigation-sections">
            <a href="#a-propos">À propos</a>
            <a href="#prestations">Les expertises</a>
            <a href="#projets">Projets clients</a>
          </div>
        </div>
      </nav>
    </section>
  );
}
