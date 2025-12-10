import { test, expect } from '@playwright/test';

test('Card renders', async ({ page }) => {
  await page.goto('/component-tests/card');
  await expect(page.getByRole('heading', { name: /card/i })).toBeVisible();
});

