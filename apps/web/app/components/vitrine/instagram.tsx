import { googleAnalyticsId } from '../../content/audience';
import {
  instagramEmbedUrl,
  instagramProfileUrl,
} from '../../content/instagram';

export function Instagram() {
  return (
    <section
      className="vitrine-instagram"
      id="instagram"
      aria-labelledby="instagram-title"
    >
      <h2 id="instagram-title">
        <a className="vitrine-instagram-follow" href={instagramProfileUrl}>
          Suivez-moi sur Instagram
        </a>
      </h2>
      <div className="vitrine-instagram-feed">
        <h3>Dernières publications</h3>
        {googleAnalyticsId ? (
          <div
            className="vitrine-instagram-consent"
            data-consent-media={instagramEmbedUrl}
          >
            <p>
              Le flux des publications est fourni par Instagram et n’est affiché
              qu’avec votre accord.
            </p>
            <button type="button" data-consent-settings hidden>
              Choisir mes cookies
            </button>
          </div>
        ) : (
          <iframe
            src={instagramEmbedUrl}
            title="Dernières publications Instagram d’EPICC"
            loading="lazy"
          />
        )}
      </div>
    </section>
  );
}
