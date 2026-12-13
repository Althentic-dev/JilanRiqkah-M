import { expect, test } from '@playwright/test'

test('manifest PWA dan service worker tersedia dengan base path yang benar', async ({ request }) => {
  const manifestResponse = await request.get('/JilanRiqkah-M/manifest.webmanifest')
  expect(manifestResponse.ok()).toBeTruthy()
  const manifest = await manifestResponse.json()
  expect(manifest.name).toContain('NusaAlam')
  expect(manifest.short_name).toBe('NusaAlam')
  expect(manifest.start_url).toBe('/JilanRiqkah-M/')
  expect(manifest.scope).toBe('/JilanRiqkah-M/')
  expect(manifest.display).toBe('standalone')
  expect(manifest.icons.length).toBeGreaterThanOrEqual(3)

  const swResponse = await request.get('/JilanRiqkah-M/sw.js')
  expect(swResponse.ok()).toBeTruthy()
})

test('aplikasi tetap dapat dibuka dan bernavigasi saat offline', async ({ page, context }) => {
  await page.goto('/JilanRiqkah-M/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.ready
    }
  })
  await page.reload()
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))

  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  await page.goto('/JilanRiqkah-M/#/belajar')
  await expect(page.getByText('Mode Offline').first()).toBeVisible()

  await page.goto('/JilanRiqkah-M/#/glosarium')
  await expect(page.getByRole('heading', { name: 'Glosarium & Daftar Pustaka' })).toBeVisible()
  await expect(page.getByText('Reboisasi')).toBeVisible()

  await context.setOffline(false)
})
