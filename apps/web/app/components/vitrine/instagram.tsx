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
        <iframe
          src={instagramEmbedUrl}
          title="Dernières publications Instagram d’EPICC"
          loading="lazy"
        />
      </div>
    </section>
  );
}
