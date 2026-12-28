import assert from 'node:assert/strict';
import test from 'node:test';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';
import { mr } from '../i18n/mr';
import {
  renderLocalizedAboutBodyHtml,
  renderLocalizedHomeBodyHtml,
  renderLocalizedHomeHeroHtml,
  renderLocalizedPrivacyBodyHtml,
} from './staticPagePrerender';

test('renderLocalizedHomeHeroHtml keeps static hero copy and real /pdf and /image links across locales', () => {
  const enHero = renderLocalizedHomeHeroHtml('en', en);
  assert.ok(enHero.includes(`<h1 class="prerender-hero-title">${en['home.hero.title']}</h1>`));
  assert.ok(enHero.includes(`<p class="prerender-hero-subtitle">${en['home.hero.subtitle']}</p>`));
  assert.ok(enHero.includes(`href="/pdf"`));
  assert.ok(enHero.includes(`href="/image"`));
  assert.ok(enHero.includes(en['home.hero.browsePdf']));
  assert.ok(enHero.includes(en['home.hero.browseImage']));

  const hiHero = renderLocalizedHomeHeroHtml('hi', hi);
  assert.ok(hiHero.includes(`href="/hi/pdf"`));
  assert.ok(hiHero.includes(`href="/hi/image"`));
  assert.ok(hiHero.includes(hi['home.hero.browsePdf'] ?? ''));
  assert.ok(hiHero.includes(hi['home.hero.browseImage'] ?? ''));

  const mrHero = renderLocalizedHomeHeroHtml('mr', mr);
  assert.ok(mrHero.includes(`href="/mr/pdf"`));
  assert.ok(mrHero.includes(`href="/mr/image"`));
  assert.ok(mrHero.includes(mr['home.hero.browsePdf'] ?? ''));
  assert.ok(mrHero.includes(mr['home.hero.browseImage'] ?? ''));
});

test('renderLocalizedHomeBodyHtml keeps static Quick Start privacy footer and FAQ content', () => {
  const enBody = renderLocalizedHomeBodyHtml('en', en);
  assert.ok(enBody.includes(en['home.quickStart.footer']));
  assert.ok(enBody.includes(en['home.faq.q1.question']));

  const hiBody = renderLocalizedHomeBodyHtml('hi', hi);
  assert.ok(hiBody.includes(hi['home.quickStart.footer'] ?? ''));

  const mrBody = renderLocalizedHomeBodyHtml('mr', mr);
  assert.ok(mrBody.includes(mr['home.quickStart.footer'] ?? ''));
});

test('renderLocalizedAboutBodyHtml and renderLocalizedPrivacyBodyHtml include Smart Drop limits', () => {
  const aboutHtml = renderLocalizedAboutBodyHtml(en);
  assert.ok(aboutHtml.includes(en['about.limits.item7Title']));
  assert.ok(aboutHtml.includes(en['about.limits.item7Body']));

  const privacyHtml = renderLocalizedPrivacyBodyHtml(en);
  assert.ok(privacyHtml.includes(en['privacy.limits.smartDrop']));
});
