import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StatsCounter } from '../src/components/sections/StatsCounter';
import { locales } from '../src/i18n/config';

test('partnership and process cards show factual titles on the initial render without animation', () => {
  const html = renderToStaticMarkup(createElement(StatsCounter, {
    title: 'Why Partner With AzeemLab',
    stats: [{ title: '10–15%', label: 'Max Referral Commission' }, { title: 'Discovery', label: 'Project scope' }],
  }));
  assert.match(html, /10–15%/);
  assert.match(html, /Discovery/);
  assert.doesNotMatch(html, /opacity:0|>0%<|>0h</);
  const process = readFileSync('src/components/process/ProcessClientPage.tsx', 'utf8');
  assert.doesNotMatch(process, /value: (98|100)|Week Average Turnaround|Years Combined Experience/);
});

test('editorial policy and CTA are consistent in all nine generated locales', () => {
  for (const locale of locales) {
    const dictionary = JSON.parse(readFileSync(`translations/${locale}.json`, 'utf8'));
    const guest = readFileSync(`src/generated/${locale}/components/guest-post/GuestPostClientPage.tsx`, 'utf8');
    const partner = readFileSync(`src/generated/${locale}/components/partners/PartnersClientPage.tsx`, 'utf8');
    const process = readFileSync(`src/generated/${locale}/components/process/ProcessClientPage.tsx`, 'utf8');
    const encoded = (text: string) => JSON.stringify(text).slice(1, -1);
    assert.ok(guest.includes(encoded(dictionary['843380a14d8594082c1d'])), locale + ': editorial policy');
    assert.ok(dictionary['843380a14d8594082c1d'].includes('rel="sponsored"'), locale);
    assert.doesNotMatch(guest, /dofollow/i);
    assert.ok(partner.includes(encoded(dictionary['1fb83aecd686937a7ea0'])), locale + ': CTA');
    assert.ok(partner.includes('/contact'), locale);
    assert.ok(partner.includes('10–15%'), locale + ': new referral commission');
    assert.ok(partner.includes(encoded(dictionary['77d54f3049b03305ee23'])), locale + ': cleared receipts and qualification');
    assert.doesNotMatch(partner, /40%/);
    const terms = readFileSync(`src/generated/${locale}/app/terms/page.tsx`, 'utf8');
    assert.ok(terms.includes(encoded(dictionary['17322b95b78c21fe1686'])), locale + ': approved milestones');
    assert.ok(terms.includes(encoded(dictionary['92dbf6e5d99913172642'])), locale + ': existing agreements unchanged');
    assert.ok(terms.includes(encoded(dictionary['e0abfb4ebeb926bdc20e'])), locale + ': revision and defect support');
    assert.ok(process.includes(encoded(dictionary['0246c24049988c0323e4'])), locale + ': process title');
    assert.doesNotMatch(process, /value: (98|100)/);
  }
});
