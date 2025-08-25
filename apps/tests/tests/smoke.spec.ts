import { test, expect } from '@playwright/test';

test('frontend health route returns ok', async ({ request }) => {
  const res = await request.get('http://localhost:3000/api/health');
  expect(res.ok()).toBeTruthy();
  const json = await res.json();
  expect(json.ok).toBeTruthy();
});

test('backend health route returns ok', async ({ request }) => {
  const res = await request.get('http://localhost:8000/health');
  expect(res.ok()).toBeTruthy();
  const json = await res.json();
  expect(json.ok).toBeTruthy();
});
