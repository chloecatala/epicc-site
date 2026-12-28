import { expect, test } from '@playwright/test';

test('le menu mobile ne montre les pages clients qu’au clic sur « Les projets clients »', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.site-menu-label').click();

  const clients = page.locator('.site-menu-projects a');
  await expect(clients).toHaveCount(14);
  await expect(clients.first()).toBeHidden();
  await page.locator('.site-menu-projects summary').click();
  await expect(clients.first()).toBeVisible();
});
