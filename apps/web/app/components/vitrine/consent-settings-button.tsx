import { googleAnalyticsId } from '../../content/audience';

export function ConsentSettingsButton() {
  if (!googleAnalyticsId) return null;
  return (
    <button
      type="button"
      className="consent-settings"
      data-consent-settings
      hidden
    >
      Gérer mes cookies
    </button>
  );
}
