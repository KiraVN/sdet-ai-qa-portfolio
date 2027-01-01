import { test, expect } from '@playwright/test';
import type { DocNavTarget } from '@models/doc-navigation';
import { openDocAndVerify } from '@utils/navigation';

const DOC_TARGETS: readonly DocNavTarget[] = [
  {
    id: 'getting-started',
    linkName: 'Get started',
    expectedUrlPattern: /\/docs\/intro/,
    expectedHeading: 'Installation',
  },
  {
    id: 'writing-tests',
    linkName: 'Writing tests',
    expectedUrlPattern: /\/docs\/writing-tests/,
    expectedHeading: 'Writing tests',
  },
  {
    id: 'locators',
    linkName: 'Locators',
    expectedUrlPattern: /\/docs\/locators/,
    expectedHeading: 'Locators',
  },
];

test.describe('TS Core - Typed Data-Driven & Promise.all', () => {
  for (const target of DOC_TARGETS) {
    test(`Navigate to ${target.expectedHeading} via typed contract`, async ({ page }) => {
      await openDocAndVerify(page, target);
    });
  }

  test('Capture HTTP 200 deterministically with Promise.all', async ({ page }) => {
    const [response] = await Promise.all([
      page.waitForResponse(
        (res) => res.url().includes('/docs/intro') && res.status() === 200
      ),
      page.goto('/docs/intro'),
    ]);

    expect(response.ok()).toBe(true);
    await expect(
      page.getByRole('heading', { name: 'Installation', exact: true })
    ).toBeVisible();
  });
});