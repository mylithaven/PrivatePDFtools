import type { TranslationKey } from '../i18n/en';
import { localizePath, type Locale } from '../i18n/seo';
import { getHomeIntro } from './homeSeo';
import {
  getHubContent,
  getHubToolSections,
  getLocalizedToolSummary,
  type HubPath,
} from './hubSeo';

type Dict = Partial<Record<TranslationKey, string>>;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function tx(dict: Dict, key: TranslationKey): string {
  return escapeHtml(dict[key] ?? '');
}

export function renderLocalizedHomeHeroHtml(locale: Locale, dict: Dict): string {
  const pdfHref = localizePath('/pdf', locale);
  const imageHref = localizePath('/image', locale);
  return `<section class="prerender-hero"><h1 class="prerender-hero-title">${tx(dict, 'home.hero.title')}</h1><p class="prerender-hero-subtitle">${tx(dict, 'home.hero.subtitle')}</p><div class="prerender-hero-actions"><a href="${escapeHtml(pdfHref)}" class="prerender-hero-btn prerender-hero-btn-primary">${tx(dict, 'home.hero.browsePdf')}</a><a href="${escapeHtml(imageHref)}" class="prerender-hero-btn prerender-hero-btn-secondary">${tx(dict, 'home.hero.browseImage')}</a></div></section>`;
}

export function renderLocalizedHomeBodyHtml(locale: Locale, dict: Dict): string {
  const intro = getHomeIntro(locale);
  const introParagraphs = intro.paragraphs
    .map((p) => `<p class="prerender-article-p">${escapeHtml(p)}</p>`)
    .join('');

  const quickStartItems = [
    ['home.quickStart.mergePdf.label', 'home.quickStart.mergePdf.hint'],
    ['home.quickStart.compressPdf.label', 'home.quickStart.compressPdf.hint'],
    ['home.quickStart.wordToPdf.label', 'home.quickStart.wordToPdf.hint'],
    ['home.quickStart.signPdf.label', 'home.quickStart.signPdf.hint'],
    ['home.quickStart.compressImage.label', 'home.quickStart.compressImage.hint'],
    ['home.quickStart.qrGenerator.label', 'home.quickStart.qrGenerator.hint'],
  ] as const;

  const quickStartHtml = quickStartItems
    .map(
      ([labelKey, hintKey]) =>
        `<li><strong>${tx(dict, labelKey)}</strong> — ${tx(dict, hintKey)}</li>`
    )
    .join('');

  const faqKeys = [
    ['home.faq.q1.question', 'home.faq.q1.answer'],
    ['home.faq.q2.question', 'home.faq.q2.answer'],
    ['home.faq.q3.question', 'home.faq.q3.answer'],
    ['home.faq.q4.question', 'home.faq.q4.answer'],
    ['home.faq.q5.question', 'home.faq.q5.answer'],
    ['home.faq.q6.question', 'home.faq.q6.answer'],
  ] as const;

  const faqHtml = faqKeys
    .map(
      ([qKey, aKey]) =>
        `<div><dt class="prerender-faq-q">${tx(dict, qKey)}</dt><dd class="prerender-faq-a">${tx(dict, aKey)}</dd></div>`
    )
    .join('');

  return [
    `<section aria-labelledby="home-quick-start-heading" class="prerender-card prerender-card-padded"><h2 id="home-quick-start-heading" class="prerender-section-heading">${tx(dict, 'home.quickStart.title')}</h2><ul class="prerender-article-ul">${quickStartHtml}</ul><p class="prerender-article-p">${tx(dict, 'home.quickStart.footer')}</p></section>`,
    `<section aria-labelledby="home-intro-heading" class="prerender-card prerender-card-padded"><h2 id="home-intro-heading" class="prerender-section-heading">${escapeHtml(intro.heading)}</h2>${introParagraphs}</section>`,
    `<section aria-labelledby="home-why-private-heading" class="prerender-card prerender-card-padded"><h2 id="home-why-private-heading" class="prerender-section-heading">${tx(dict, 'home.whyPrivate.title')}</h2><p class="prerender-article-p">${tx(dict, 'home.whyPrivate.intro')}</p><ul class="prerender-article-ul"><li>${tx(dict, 'home.whyPrivate.risk1')}</li><li>${tx(dict, 'home.whyPrivate.risk2')}</li><li>${tx(dict, 'home.whyPrivate.risk3')}</li><li>${tx(dict, 'home.whyPrivate.risk4')}</li></ul><p class="prerender-article-p">${tx(dict, 'home.whyPrivate.summary')}</p></section>`,
    `<section aria-labelledby="home-privacy-heading" class="prerender-card prerender-card-padded"><h2 id="home-privacy-heading" class="prerender-section-heading">${tx(dict, 'home.privacy.title')}</h2><p class="prerender-article-p">${tx(dict, 'home.privacy.body')}</p></section>`,
    `<section aria-labelledby="home-faq-heading" class="prerender-card prerender-card-padded"><h2 id="home-faq-heading" class="prerender-section-heading">${tx(dict, 'home.faq.title')}</h2><dl class="prerender-faq-list">${faqHtml}</dl></section>`,
  ].join('');
}

export function renderLocalizedAboutBodyHtml(dict: Dict): string {
  return `<div class="prerender-article-body">
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'about.why.heading')}</h2>
  <p class="prerender-article-p">${tx(dict, 'about.why.body')}</p>
  <h3 class="prerender-section-heading">${tx(dict, 'about.why.wrongHeading')}</h3>
  <ul class="prerender-article-ul">
    <li>${tx(dict, 'about.why.wrong1')}</li>
    <li>${tx(dict, 'about.why.wrong2')}</li>
    <li>${tx(dict, 'about.why.wrong3')}</li>
    <li>${tx(dict, 'about.why.wrong4')}</li>
  </ul>
  <p class="prerender-article-p">${tx(dict, 'about.why.summary')}</p>
  <h3 class="prerender-section-heading">${tx(dict, 'about.why.differentHeading')}</h3>
  <p class="prerender-article-p">${tx(dict, 'about.why.differentBody')}</p>
</section>
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'about.how.heading')}</h2>
  <ol class="prerender-steps">
    <li><strong>${tx(dict, 'about.how.step1Title')}</strong> ${tx(dict, 'about.how.step1Body')}</li>
    <li><strong>${tx(dict, 'about.how.step2Title')}</strong> ${tx(dict, 'about.how.step2Body')}</li>
    <li><strong>${tx(dict, 'about.how.step3Title')}</strong> ${tx(dict, 'about.how.step3Body')}</li>
  </ol>
  <p class="prerender-article-p"><strong>${tx(dict, 'about.how.offlineTitle')}</strong> ${tx(dict, 'about.how.offlineBodyBeforeCode')}<code>${tx(dict, 'about.how.offlineBodyCode')}</code>${tx(dict, 'about.how.offlineBodyAfterCode')}</p>
</section>
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'about.limits.heading')}</h2>
  <p class="prerender-article-p">${tx(dict, 'about.limits.intro')}</p>
  <ul class="prerender-article-ul">
    <li><strong>${tx(dict, 'about.limits.item1Title')}</strong> ${tx(dict, 'about.limits.item1Body')}</li>
    <li><strong>${tx(dict, 'about.limits.item2Title')}</strong> ${tx(dict, 'about.limits.item2BodyBeforeCode')}<code>${tx(dict, 'about.limits.item2BodyCode')}</code>${tx(dict, 'about.limits.item2BodyAfterCode')}</li>
    <li><strong>${tx(dict, 'about.limits.item3Title')}</strong> ${tx(dict, 'about.limits.item3Body')}</li>
    <li><strong>${tx(dict, 'about.limits.item4Title')}</strong> ${tx(dict, 'about.limits.item4Body')}</li>
    <li><strong>${tx(dict, 'about.limits.item5Title')}</strong> ${tx(dict, 'about.limits.item5Body')}</li>
    <li><strong>${tx(dict, 'about.limits.item6Title')}</strong> ${tx(dict, 'about.limits.item6Body')}</li>
    <li><strong>${tx(dict, 'about.limits.item7Title')}</strong> ${tx(dict, 'about.limits.item7Body')}</li>
  </ul>
</section>
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'about.contact.heading')}</h2>
  <p class="prerender-article-p">${tx(dict, 'about.contact.githubLabel')} <a href="https://github.com/mylithaven/PrivatePDFtools" class="prerender-article-link">${tx(dict, 'about.contact.githubLinkText')}</a></p>
  <p class="prerender-article-p">${tx(dict, 'about.contact.emailLabel')} <a href="mailto:pvtpdftools@gmail.com" class="prerender-article-link">${tx(dict, 'about.contact.emailLinkText')}</a></p>
</section>
</div>`;
}

export function renderLocalizedPrivacyBodyHtml(dict: Dict): string {
  return `<div class="prerender-article-body">
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'privacy.files.heading')}</h2>
  <p class="prerender-article-p">${tx(dict, 'privacy.files.body1')}</p>
  <p class="prerender-article-p">${tx(dict, 'privacy.files.body2')}</p>
</section>
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'privacy.host.heading')}</h2>
  <p class="prerender-article-p">${tx(dict, 'privacy.host.body')}</p>
</section>
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'privacy.notStored.heading')}</h2>
  <ul class="prerender-article-ul">
    <li>${tx(dict, 'privacy.notStored.item1')}</li>
    <li>${tx(dict, 'privacy.notStored.item2')}</li>
    <li>${tx(dict, 'privacy.notStored.item3')}</li>
    <li>${tx(dict, 'privacy.notStored.item4')}</li>
  </ul>
</section>
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'privacy.limits.heading')}</h2>
  <ul class="prerender-article-ul">
    <li>${tx(dict, 'privacy.limits.item1')}</li>
    <li>${tx(dict, 'privacy.limits.item2')}</li>
    <li>${tx(dict, 'privacy.limits.item3')}</li>
    <li>${tx(dict, 'privacy.limits.item4')}</li>
    <li>${tx(dict, 'privacy.limits.qrBeforeCode')}<code>${tx(dict, 'privacy.limits.qrCode')}</code>${tx(dict, 'privacy.limits.qrAfterCode')}</li>
    <li>${tx(dict, 'privacy.limits.bg')}</li>
    <li><strong>${tx(dict, 'privacy.limits.offlineTitle')}</strong>${tx(dict, 'privacy.limits.offlinePart1')}<strong>${tx(dict, 'privacy.limits.offlineOcrBold')}</strong>${tx(dict, 'privacy.limits.offlinePart2')}<strong>${tx(dict, 'privacy.limits.offlineBgBold')}</strong>${tx(dict, 'privacy.limits.offlinePart3')}<strong>${tx(dict, 'privacy.limits.offlineUnlockBold')}</strong>${tx(dict, 'privacy.limits.offlinePart4')}<code>${tx(dict, 'privacy.limits.offlineCode')}</code>${tx(dict, 'privacy.limits.offlinePart5')}</li>
    <li>${tx(dict, 'privacy.limits.hosting')}</li>
    <li>${tx(dict, 'privacy.limits.downloads')}</li>
    <li>${tx(dict, 'privacy.limits.network')}</li>
    <li>${tx(dict, 'privacy.limits.smartDrop')}</li>
  </ul>
</section>
<section class="prerender-article-section">
  <h2 class="prerender-article-h2">${tx(dict, 'privacy.source.heading')}</h2>
  <p class="prerender-article-p">${tx(dict, 'privacy.source.label')} <a href="https://github.com/mylithaven/PrivatePDFtools" class="prerender-article-link">${tx(dict, 'privacy.source.linkText')}</a></p>
</section>
</div>`;
}

export function renderHubBodyHtml(hubPath: HubPath, locale: Locale): string {
  const content = getHubContent(hubPath, locale);
  const sections = getHubToolSections(hubPath, locale);

  const sectionsHtml = sections
    .map((section) => {
      const itemsHtml = section.tools
        .map((tool) => {
          const summary = getLocalizedToolSummary(tool, locale);
          const href = localizePath(tool.path, locale);
          return `<li><a href="${escapeHtml(href)}" class="prerender-related-card"><span class="prerender-related-title">${escapeHtml(summary.title)}</span><span class="prerender-related-desc">${escapeHtml(summary.description)}</span></a></li>`;
        })
        .join('');
      return `<section class="prerender-card prerender-card-padded"><h2 class="prerender-section-heading">${escapeHtml(section.label)}</h2><ul class="prerender-related-grid">${itemsHtml}</ul></section>`;
    })
    .join('');

  const crossLinkHtml =
    content.crossLinkPath && content.crossLinkLabel
      ? `<p class="prerender-article-p">${escapeHtml(content.crossLinkBefore ?? '')}<a href="${escapeHtml(localizePath(content.crossLinkPath, locale))}" class="prerender-article-link">${escapeHtml(content.crossLinkLabel)}</a>${escapeHtml(content.crossLinkAfter ?? '')}</p>`
      : '';

  const secondaryCrossLinkHtml =
    content.secondaryCrossLinkPath && content.secondaryCrossLinkLabel
      ? `<p class="prerender-article-p">${escapeHtml(content.secondaryCrossLinkBefore ?? '')}<a href="${escapeHtml(localizePath(content.secondaryCrossLinkPath, locale))}" class="prerender-article-link">${escapeHtml(content.secondaryCrossLinkLabel)}</a>${escapeHtml(content.secondaryCrossLinkAfter ?? '')}</p>`
      : '';

  return `<nav aria-label="${escapeHtml(content.allToolsHeading)}" class="prerender-copy-stack">${sectionsHtml}${crossLinkHtml}${secondaryCrossLinkHtml}</nav>`;
}

export function renderLocalizedSmartDropBodyHtml(locale: Locale, dict: Dict): string {
  const hubs = [
    { path: '/pdf', labelKey: 'nav.pdf' },
    { path: '/image', labelKey: 'nav.image' },
    { path: '/convert', labelKey: 'nav.convert' },
    { path: '/qr', labelKey: 'nav.qr' },
  ] as const;

  const linksHtml = hubs
    .map(
      (hub) =>
        `<li><a href="${escapeHtml(localizePath(hub.path, locale))}" class="prerender-related-card"><span class="prerender-related-title">${tx(dict, hub.labelKey)}</span></a></li>`
    )
    .join('');

  return `<div class="prerender-article-body"><section class="prerender-card prerender-card-padded"><p class="prerender-article-p">${tx(dict, 'smartDrop.page.supportedFormats')}</p><p class="prerender-article-p">${tx(dict, 'smartDrop.page.refreshNote')}</p><h2 class="prerender-section-heading">${tx(dict, 'smartDrop.page.browseHubsHeading')}</h2><ul class="prerender-related-grid">${linksHtml}</ul></section></div>`;
}
