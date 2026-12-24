import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {chromium} from 'playwright-core';
import {createServer} from 'vite';

let browser, server, page;
before(async () => {
  server = await createServer({server: {host: '127.0.0.1', port: 0, open: false}, logLevel: 'error'});
  await server.listen();
  browser = await chromium.launch({channel: 'chrome'});
  page = await browser.newPage({viewport: {width: 390, height: 850}, hasTouch: true, locale: 'ru-RU'});
  page.setDefaultTimeout(10000);
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForSelector('textarea');
});
after(async () => {
  await browser?.close();
  await server?.close();
});

for (const dots of ['square', 'rounded', 'dots']) {
  test('dense ' + dots + ' QR keeps a four-module border and decodes after export', async () => {
    const result = await page.evaluate(async (dots) => {
      const {makeQr, checkQr} = await import('/src/qr.ts');
      const {DEFAULT_STYLE} = await import('/src/types.ts');
      const style = {...DEFAULT_STYLE, dots};
      const data = 'Большой QR 🐕 / '.repeat(39);
      const size = 1200;
      const qr = makeQr(data, style, size);
      const count = qr._qr.getModuleCount();
      const svg = await (await qr.getRawData('svg')).text();
      const bitmap = await createImageBitmap(await qr.getRawData('png'));
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(bitmap, 0, 0);
      bitmap.close();
      const pixels = ctx.getImageData(0, 0, size, size).data;
      const step = size / (count + 8);
      const center = Math.floor(7.5 * step);
      const edge = (x, y) => pixels[4 * (y * size + x)] < 128;
      const margins = [
        (i) => edge(i, center),
        (i) => edge(center, i),
        (i) => edge(size - 1 - i, center),
        (i) => edge(center, size - 1 - i),
      ].map((dark) => {
        let i = 0;
        while (i < size && !dark(i)) i++;
        return i;
      });
      return {valid: await checkQr(qr, data, style), margins, step, count, svg: svg.includes('<svg')};
    }, dots);
    assert.ok(result.count > 100);
    assert.ok(result.svg);
    for (const margin of result.margins)
      assert.ok(Math.abs(margin - 4 * result.step) <= 1, JSON.stringify(result));
    assert.ok(result.valid);
  });
}

test('scanning the README code opens its URL only when the text is tapped', async () => {
  const url = 'https://dimared.github.io/qressi/';
  await page.context().route(url, (route) => route.fulfill({body: 'QRessi'}));
  await page.getByRole('button', {name: 'Сканировать', exact: true}).click();
  await page.locator('.scan-page input[type=file]').setInputFiles('docs/assets/qressi.png');
  const link = page.getByRole('link', {name: url, exact: true});
  await link.waitFor();
  assert.equal(await link.getAttribute('href'), url);
  assert.equal(page.context().pages().length, 1);
  const [popup] = await Promise.all([page.waitForEvent('popup'), link.tap()]);
  await popup.waitForURL(url);
  assert.equal(await popup.evaluate(() => window.opener), null);
  await popup.close();
});

test('plain text and non-HTTP schemes stay non-clickable', async () => {
  await page.evaluate(async () => {
    const {saveHistory} = await import('/src/storage.ts');
    const {makeEntry} = await import('/src/data.ts');
    await saveHistory(['javascript:void(0)', 'Привет 🐕'].map((value) => makeEntry(value, 'scanned')));
  });
  await page.reload();
  await page.getByRole('button', {name: 'История', exact: true}).click();
  for (const value of ['javascript:void(0)', 'Привет 🐕']) {
    await page.locator('.history-item-content strong').filter({hasText: value}).click();
    await page.locator('.result-data').waitFor();
    assert.equal(await page.locator('.result-data a').count(), 0);
    await page.getByRole('button', {name: 'Закрыть результат'}).click();
  }
});
