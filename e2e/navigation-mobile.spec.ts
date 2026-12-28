import { expect, test } from '@playwright/test';

test('le menu burger mobile liste les sections puis les pages clients', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.site-menu summary').click();

  await expect(page.locator('.site-menu-panel ul:first-child a')).toHaveText([
    'Accueil',
    'L’esprit EPICC',
    'À propos de Chloé',
    'Les expertises',
    'Les projets clients',
    'Contact',
    'Mentions légales',
  ]);
  await expect(page.locator('.site-menu-clients a')).toHaveCount(14);
});
