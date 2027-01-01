import { expect, type Page } from '@playwright/test';
import type { DocNavTarget } from '@models/doc-navigation';

export async function openDocAndVerify(
  page: Page,
  target: DocNavTarget
): Promise<void> {
  await page.goto('/');
  await page.getByRole('link', { name: 'Get started' }).click();

  if (target.id !== 'getting-started') {
    await page.getByRole('link', { name: target.linkName, exact: true }).click();
  }

  // Chạy song song 2 Web-first Assertions độc lập bằng Promise.all
  await Promise.all([
    expect(page).toHaveURL(target.expectedUrlPattern),
    expect(
      page.getByRole('heading', { name: target.expectedHeading, exact: true })
    ).toBeVisible(),
  ]);
}