import { test } from '../../src/fixtures/test-fixtures';
test('TC-DEMO-001 | Customer login form', { tag: ['@smoke', '@ui'] }, async ({ homePage }) => {
  await test.step('Open public banking homepage', async () => { await homePage.open(); });
  await test.step('Verify login controls', async () => { await homePage.verifyLoginForm(); });
});
