import assert from 'node:assert/strict';
import test from 'node:test';
import {hexToRgb, hslToRgb, normalizeHex, rgbToHex, rgbToHsl, styleContrast} from '../src/colors.ts';
import {buildPayload, identify, makeEntry, mapUriFor, mergeEntry, validateBackup} from '../src/data.ts';
import {DEFAULT_STYLE} from '../src/types.ts';

test('URL input adds HTTPS and rejects unsupported schemes', () => {
  assert.equal(buildPayload('url', {raw: 'example.org'}).data, 'https://example.org/');
  assert.ok(buildPayload('url', {raw: 'javascript:void(0)'}).error);
  assert.ok(buildPayload('url', {raw: 'https://'}).error);
});

test('Wi-Fi escapes delimiters and omits passwords for open networks', () => {
  assert.equal(buildPayload('wifi', {ssid: 'A;B', password: 'x:y'}).data, 'WIFI:T:WPA;S:A\\;B;P:x\\:y;;');
  assert.equal(
    buildPayload('wifi', {ssid: 'Guest', encryption: 'nopass', password: 'unused'}).data,
    'WIFI:T:nopass;S:Guest;P:;;',
  );
});

test('vCard escapes names and separates lines with CRLF', () => {
  const {data} = buildPayload('contact', {contactName: 'Иван, Олег', contactPhone: '+12345'});
  assert.equal(data, 'BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Иван\\, Олег\r\nTEL:+12345\r\nEND:VCARD');
  assert.equal(identify(data), 'contact');
});

test('coordinates accept decimal commas and enforce geographic limits', () => {
  const {data} = buildPayload('geo', {latitude: '55,5', longitude: '-12'});
  assert.equal(mapUriFor(data), 'geo:55.5,-12?q=55.5%2C-12');
  assert.ok(buildPayload('geo', {latitude: '91', longitude: '0'}).error);
  assert.equal(mapUriFor('geo:0,181'), undefined);
});

test('email, phone and Play Store links use the expected formats', () => {
  assert.equal(buildPayload('email', {raw: 'me@example.org'}).data, 'mailto:me@example.org');
  assert.equal(buildPayload('phone', {raw: '+1 (234) 567-89'}).data, 'tel:+123456789');
  assert.equal(identify(buildPayload('app', {appPackage: 'app.qressi.mobile'}).data), 'app');
});

test('text preserves whitespace, emoji and SMS payloads', () => {
  const raw = '  sms:+12345?body=Привет 🐕\n';
  assert.equal(buildPayload('text', {raw}).data, raw);
});

test('HEX, RGB and HSL round trip with distinct and identical channels', () => {
  assert.equal(normalizeHex('AbC'), '#aabbcc');
  assert.equal(normalizeHex('not-hex'), undefined);
  for (const hex of ['#7753b9', '#000000', '#ffffff', '#ff0000', '#17a063', '#656565']) {
    const rgb = hexToRgb(hex);
    assert.equal(rgbToHex(hslToRgb(rgbToHsl(rgb))), hex);
  }
  assert.equal(styleContrast({...DEFAULT_STYLE, color: '#ffffff'}), 1);
});

test('backup round trip preserves Unicode, favorites, format and style', () => {
  const entry = {...makeEntry('Тест 🐕', 'scanned', 'Фото', DEFAULT_STYLE, 'AZTEC'), favorite: true};
  const [copy] = validateBackup(JSON.parse(JSON.stringify({version: 1, entries: [entry]})));
  for (const field of ['data', 'title', 'favorite', 'codeFormat', 'date', 'source'])
    assert.equal(copy[field], entry[field]);
  assert.equal(copy.style.color, entry.style.color);
});

test('invalid backups fail and external images are discarded', () => {
  for (const value of [null, {}, {entries: [null]}, {entries: [{}]}, {entries: Array(1001).fill(null)}])
    assert.throws(() => validateBackup(value));
  const entry = makeEntry('text', 'created', 'test', {
    ...DEFAULT_STYLE,
    logo: 'https://example.org/logo.png',
  });
  assert.equal(validateBackup({entries: [entry]})[0].style.logo, undefined);
});

test('duplicate scans preserve favorites and stay separate from created codes', () => {
  const old = {...makeEntry('a', 'scanned'), favorite: true};
  const entries = mergeEntry([makeEntry('a', 'created'), old], makeEntry('a', 'scanned'));
  assert.equal(entries.length, 2);
  assert.equal(entries[0].id, old.id);
  assert.equal(entries[0].favorite, true);
});
