import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TOOL_ROUTE_META } from '../../routeMeta';
import { RelatedTools } from '../RelatedTools';
import { ToolInfoSection } from '../ToolInfoSection';
import { ToolLayout, ToolLayoutModeProvider } from '../ToolLayout';
import {
  getToolLayoutContainerClass,
  getToolLayoutModeForPath,
  getToolLayoutWorkspaceRailClass,
  isWideToolLayoutMode,
  MOBILE_ACTION_BAR_CLASS,
  MOBILE_ACTION_BAR_SPACER_CLASS,
  PAGE_THUMBNAIL_GRID_CLASS,
  resolveToolLayoutMode,
  TOOL_FOOTER_CONTAINER_CLASS,
  TOOL_FOOTER_GRID_CLASS,
  TOOL_LAYOUT_SPLIT_GRID_CLASS,
  TOOL_LAYOUT_WORKSPACE_GRID_CLASS,
} from './layoutClasses';
import { MobileActionBar, MobileActionBarPageSpacer } from './MobileActionBar';
import { ToolEmptyPreview } from './ToolEmptyPreview';
import { doesElementFitViewport } from './useFitsViewport';

test('single mode keeps original markup unchanged by default', () => {
  const html = renderToStaticMarkup(
    createElement(ToolLayout, {
      title: 'Sample Tool',
      description: 'Short explanation',
      dropzone: createElement('div', { 'data-slot': 'dropzone' }, 'Drop here'),
      settings: createElement('div', { 'data-slot': 'settings' }, 'Settings here'),
      actions: createElement('button', { type: 'button' }, 'Run'),
      result: createElement('div', { 'data-slot': 'result' }, 'Result here'),
      onBack: () => {},
      onReset: () => {},
      backLabel: 'Back',
      resetLabel: 'Reset',
      privacyNote: 'Local only',
    })
  );

  assert.match(
    html,
    /^<section class="mx-auto w-full max-w-2xl px-\[var\(--space-4\)\] py-\[var\(--space-6\)\] md:px-\[var\(--space-6\)\] md:py-\[var\(--space-10\)\]">/
  );
  assert.ok(!html.includes('max-w-[var(--container-max)]'));
  assert.ok(!html.includes('lg:grid-cols-'));
  assert.ok(html.indexOf('Drop here') < html.indexOf('Settings here'));
  assert.ok(html.indexOf('Settings here') < html.indexOf('Run'));
  assert.ok(html.indexOf('Run') < html.indexOf('Result here'));
  assert.ok(html.includes('Local only'));
});

test('wide mode renders the same vertical stack inside container-max', () => {
  const html = renderToStaticMarkup(
    createElement(ToolLayoutModeProvider, {
      mode: 'wide',
      children: createElement(ToolLayout, {
        title: 'Wide Tool',
        description: 'Desc',
        dropzone: createElement('div', null, 'Wide Dropzone'),
        settings: createElement('div', null, 'Wide Settings'),
        actions: createElement('button', { type: 'button' }, 'Wide Action'),
        result: createElement('div', null, 'Wide Result'),
      }),
    })
  );

  assert.ok(html.includes('max-w-[var(--container-max)]'));
  assert.ok(!html.includes('max-w-2xl'));
  assert.ok(!html.includes('lg:grid-cols-'));
  assert.ok(html.indexOf('Wide Dropzone') < html.indexOf('Wide Settings'));
  assert.ok(html.indexOf('Wide Settings') < html.indexOf('Wide Action'));
  assert.ok(html.indexOf('Wide Action') < html.indexOf('Wide Result'));
});

test('workspace mode renders full-width header and rail/main slots with optional sticky rail', () => {
  const nonStickyHtml = renderToStaticMarkup(
    createElement(ToolLayoutModeProvider, {
      mode: 'workspace',
      children: createElement(ToolLayout, {
        title: 'Workspace Tool',
        description: 'Desc',
        rail: createElement('div', null, 'Rail Content'),
        main: createElement('div', null, 'Main Content'),
      }),
    })
  );

  assert.ok(nonStickyHtml.includes('max-w-[var(--container-max)]'));
  assert.ok(nonStickyHtml.includes(TOOL_LAYOUT_WORKSPACE_GRID_CLASS));
  assert.ok(nonStickyHtml.includes('Rail Content'));
  assert.ok(nonStickyHtml.includes('Main Content'));
  assert.ok(!nonStickyHtml.includes('lg:sticky'));
  assert.ok(nonStickyHtml.indexOf('</header>') < nonStickyHtml.indexOf('Rail Content'));
  assert.ok(nonStickyHtml.indexOf('Rail Content') < nonStickyHtml.indexOf('Main Content'));

  const stickyHtml = renderToStaticMarkup(
    createElement(ToolLayoutModeProvider, {
      mode: 'workspace',
      children: createElement(ToolLayout, {
        title: 'Sticky Workspace',
        description: 'Desc',
        railSticky: true,
        rail: createElement('div', null, 'Sticky Rail'),
        main: createElement('div', null, 'Main Pane'),
      }),
    })
  );

  assert.ok(!stickyHtml.includes('lg:sticky'));
  assert.ok(!stickyHtml.includes('lg:max-h-'));
  assert.ok(!stickyHtml.includes('lg:overflow-y-auto'));

  const splitRailHtml = renderToStaticMarkup(
    createElement(ToolLayoutModeProvider, {
      mode: 'workspace',
      children: createElement(ToolLayout, {
        title: 'Split Rail Workspace',
        description: 'Desc',
        railSticky: true,
        rail: createElement('div', null, 'File Card'),
        railBelow: createElement('div', null, 'Controls Below'),
        main: createElement('div', null, 'Canvas Pane'),
      }),
    })
  );

  assert.ok(splitRailHtml.includes('contents lg:block lg:min-w-0'));
  assert.ok(!splitRailHtml.includes('lg:sticky'));
  assert.ok(!splitRailHtml.includes('lg:max-h-'));
  assert.ok(!splitRailHtml.includes('lg:overflow-y-auto'));
  assert.ok(splitRailHtml.includes('order-1 min-w-0 lg:order-none'));
  assert.ok(splitRailHtml.includes('order-2 min-w-0 lg:order-none'));
  assert.ok(splitRailHtml.includes('order-3 min-w-0 lg:order-none'));
  assert.ok(splitRailHtml.indexOf('File Card') < splitRailHtml.indexOf('Controls Below'));
  assert.ok(splitRailHtml.indexOf('Controls Below') < splitRailHtml.indexOf('Canvas Pane'));
});

test('split mode renders full-width header, optional banner above grid, and balanced left/right slots', () => {
  const html = renderToStaticMarkup(
    createElement(ToolLayoutModeProvider, {
      mode: 'split',
      children: createElement(ToolLayout, {
        title: 'Split Tool',
        description: 'Desc',
        banner: createElement('div', null, 'Banner Notice'),
        left: createElement('div', null, 'Left Slot'),
        right: createElement('div', null, 'Right Slot'),
      }),
    })
  );

  assert.ok(html.includes('max-w-[var(--container-max)]'));
  assert.ok(html.includes(TOOL_LAYOUT_SPLIT_GRID_CLASS));
  assert.ok(html.includes('Banner Notice'));
  assert.ok(html.includes('Left Slot'));
  assert.ok(html.includes('Right Slot'));
  assert.ok(html.indexOf('</header>') < html.indexOf('Banner Notice'));
  assert.ok(html.indexOf('Banner Notice') < html.indexOf('Left Slot'));
  assert.ok(html.indexOf('Left Slot') < html.indexOf('Right Slot'));
});

test('layout helpers default to single and resolve routeMeta paths cleanly', () => {
  assert.equal(resolveToolLayoutMode(), 'single');
  assert.equal(resolveToolLayoutMode('workspace'), 'workspace');
  assert.ok(getToolLayoutContainerClass('single').includes('max-w-2xl'));
  assert.ok(getToolLayoutContainerClass('wide').includes('max-w-[var(--container-max)]'));
  assert.equal(getToolLayoutWorkspaceRailClass(false), 'min-w-0');
  assert.equal(
    getToolLayoutWorkspaceRailClass(true),
    'min-w-0 lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))] lg:self-start'
  );

  const routes = [
    { path: '/pdf/merge' },
    { path: '/pdf/sign', layout: 'workspace' as const },
    { path: '/developer/csv-json', layout: 'split' as const },
    { path: '/pdf/compare', layout: 'wide' as const },
  ];
  assert.equal(getToolLayoutModeForPath('/pdf/merge', routes), 'single');
  assert.equal(getToolLayoutModeForPath('/hi/pdf/sign', routes), 'workspace');
  assert.equal(getToolLayoutModeForPath('/mr/developer/csv-json', routes), 'split');
  assert.equal(getToolLayoutModeForPath('/pdf/compare', routes), 'wide');
  assert.equal(getToolLayoutModeForPath('/missing', routes), 'single');

  // Verify only the approved routes have opted into a non-default layout.
  assert.deepEqual(
    TOOL_ROUTE_META.filter((tool) => tool.layout !== undefined && tool.layout !== 'single')
      .map((tool) => ({ path: tool.path, layout: tool.layout }))
      .sort((a, b) => a.path.localeCompare(b.path)),
    [
      { path: '/convert/markdown-to-pdf', layout: 'wide' },
      { path: '/developer/csv-json', layout: 'split' },
      { path: '/developer/json-formatter', layout: 'split' },
      { path: '/developer/jwt-decoder', layout: 'split' },
      { path: '/developer/timestamp-converter', layout: 'split' },
      { path: '/image/blur', layout: 'workspace' },
      { path: '/image/editor', layout: 'workspace' },
      { path: '/image/favicon', layout: 'workspace' },
      { path: '/image/id-card-merger', layout: 'wide' },
      { path: '/image/passport-photo-sheet', layout: 'workspace' },
      { path: '/image/screenshot-splitter', layout: 'workspace' },
      { path: '/image/watermark', layout: 'workspace' },
      { path: '/pdf/bookmarks', layout: 'workspace' },
      { path: '/pdf/compare', layout: 'wide' },
      { path: '/pdf/crop', layout: 'wide' },
      { path: '/pdf/delete-pages', layout: 'workspace' },
      { path: '/pdf/duplicate-pages', layout: 'workspace' },
      { path: '/pdf/editor', layout: 'workspace' },
      { path: '/pdf/extract', layout: 'workspace' },
      { path: '/pdf/redact', layout: 'workspace' },
      { path: '/pdf/reorder', layout: 'workspace' },
      { path: '/pdf/rotate', layout: 'workspace' },
      { path: '/pdf/sign', layout: 'workspace' },
      { path: '/private/email-header', layout: 'split' },
      { path: '/qr/barcode-generator', layout: 'split' },
      { path: '/qr/contact-qr', layout: 'wide' },
      { path: '/qr/qr-generator', layout: 'wide' },
      { path: '/qr/upi-qr', layout: 'wide' },
      { path: '/qr/wifi-qr', layout: 'wide' },
      { path: '/utilities/diff-checker', layout: 'wide' },
      { path: '/utilities/zip-editor', layout: 'workspace' },
    ]
  );
  assert.ok(PAGE_THUMBNAIL_GRID_CLASS.includes('grid-cols-2'));
  assert.ok(PAGE_THUMBNAIL_GRID_CLASS.includes('min-[480px]:grid-cols-3'));
  assert.ok(PAGE_THUMBNAIL_GRID_CLASS.includes('md:grid-cols-4'));
  assert.ok(PAGE_THUMBNAIL_GRID_CLASS.includes('xl:grid-cols-5'));
});

test('tool footer classes and embedded ToolInfoSection/RelatedTools modes match layout contract', () => {
  assert.equal(isWideToolLayoutMode('single'), false);
  assert.equal(isWideToolLayoutMode('wide'), true);
  assert.equal(isWideToolLayoutMode('workspace'), true);
  assert.equal(isWideToolLayoutMode('split'), true);
  assert.ok(TOOL_FOOTER_CONTAINER_CLASS.includes('max-w-[var(--container-max)]'));
  assert.ok(TOOL_FOOTER_GRID_CLASS.includes('grid-cols-1'));
  assert.ok(TOOL_FOOTER_GRID_CLASS.includes('lg:grid-cols-[minmax(0,1fr)_23rem]'));

  const sampleGuide = {
    steps: ['Pick a file', 'Choose options', 'Download result'] as [string, string, string],
    privacyLines: ['Runs locally', 'No uploads'] as [string, string],
    faqs: [
      { question: 'Private?', answer: 'Yes.' },
      { question: 'Offline?', answer: 'Yes.' },
      { question: 'Free?', answer: 'Yes.' },
    ] as [
      { question: string; answer: string },
      { question: string; answer: string },
      { question: string; answer: string },
    ],
  };
  const infoSingle = renderToStaticMarkup(createElement(ToolInfoSection, { content: sampleGuide }));
  assert.ok(infoSingle.includes('max-w-2xl'));
  assert.ok(!infoSingle.includes('max-w-3xl'));

  const infoEmbedded = renderToStaticMarkup(
    createElement(ToolInfoSection, { content: sampleGuide, embedded: true })
  );
  assert.ok(infoEmbedded.includes('max-w-3xl'));
  assert.ok(!infoEmbedded.includes('max-w-2xl'));

  const sampleTools = TOOL_ROUTE_META.slice(0, 2);
  const relatedSingle = renderToStaticMarkup(
    createElement(RelatedTools, { tools: sampleTools, onNavigate: () => {} })
  );
  assert.ok(relatedSingle.includes('max-w-2xl'));
  assert.ok(!relatedSingle.includes('lg:grid-cols-1'));

  const relatedRail = renderToStaticMarkup(
    createElement(RelatedTools, {
      tools: sampleTools,
      onNavigate: () => {},
      embedded: true,
      compactRail: true,
    })
  );
  assert.ok(!relatedRail.includes('max-w-2xl'));
  assert.ok(relatedRail.includes('sm:grid-cols-2 lg:grid-cols-1'));
});

test('mobileActions slot renders MobileActionBar with lg:hidden spacer and no :has() rule', () => {
  const withoutBar = renderToStaticMarkup(
    createElement(ToolLayout, {
      title: 'No Mobile Bar',
      description: 'Desc',
      dropzone: createElement('div', null, 'Drop'),
    })
  );
  assert.ok(!withoutBar.includes('data-mobile-action-bar'));
  assert.ok(!withoutBar.includes('data-mobile-action-bar-spacer'));

  const withFalseBar = renderToStaticMarkup(
    createElement(ToolLayout, {
      title: 'Falsy Mobile Bar',
      description: 'Desc',
      dropzone: createElement('div', null, 'Drop'),
      mobileActions: false,
    })
  );
  assert.ok(!withFalseBar.includes('data-mobile-action-bar'));
  assert.ok(!withFalseBar.includes('data-mobile-action-bar-spacer'));

  const withBar = renderToStaticMarkup(
    createElement(ToolLayoutModeProvider, {
      mode: 'workspace',
      children: createElement(ToolLayout, {
        title: 'Workspace Tool',
        description: 'Desc',
        rail: createElement('button', { type: 'button' }, 'Rail Save'),
        main: createElement('div', null, 'Main Preview'),
        mobileActions: createElement('button', { type: 'button' }, 'Save PDF'),
      }),
    })
  );
  assert.ok(withBar.includes('data-mobile-action-bar'));
  assert.ok(withBar.includes('data-mobile-action-bar-spacer'));
  const barIndex = withBar.indexOf('data-mobile-action-bar=""');
  const spacerIndex = withBar.indexOf('data-mobile-action-bar-spacer=""');
  assert.ok(barIndex >= 0 && spacerIndex > barIndex);
  assert.ok(withBar.includes('lg:hidden'));
  assert.ok(withBar.includes('fixed inset-x-0 bottom-0 z-30'));
  assert.ok(withBar.includes('env(safe-area-inset-bottom,0px)'));
  assert.ok(withBar.includes('motion-reduce:transition-none'));
  assert.ok(withBar.includes('Rail Save'));
  assert.ok(withBar.includes('Save PDF'));

  const standaloneBar = renderToStaticMarkup(
    createElement(MobileActionBar, {
      ariaLabel: 'Primary actions',
      children: createElement('button', { type: 'button' }, 'Apply'),
    })
  );
  assert.ok(standaloneBar.includes('role="region"'));
  assert.ok(standaloneBar.includes('aria-label="Primary actions"'));
  assert.ok(standaloneBar.includes('data-mobile-action-bar-spacer=""'));
  assert.ok(standaloneBar.includes('aria-hidden="true"'));
  assert.equal(renderToStaticMarkup(createElement(MobileActionBarPageSpacer)), '');

  assert.ok(MOBILE_ACTION_BAR_CLASS.includes('lg:hidden'));
  assert.ok(MOBILE_ACTION_BAR_SPACER_CLASS.includes('lg:hidden'));
  assert.ok(MOBILE_ACTION_BAR_SPACER_CLASS.includes('env(safe-area-inset-bottom,0px)'));
  assert.ok(!MOBILE_ACTION_BAR_SPACER_CLASS.includes('has-'));

  const layoutClassesSource = fs.readFileSync(new URL('./layoutClasses.ts', import.meta.url), 'utf8');
  assert.ok(!layoutClassesSource.includes('has-[[data-mobile-action-bar]]'));
  assert.ok(!layoutClassesSource.includes(':has('));
});

test('ToolEmptyPreview renders icon and t() default message or custom overrides', () => {
  const defaultHtml = renderToStaticMarkup(createElement(ToolEmptyPreview));
  assert.ok(defaultHtml.includes('data-tool-empty-preview'));
  assert.ok(defaultHtml.includes('<svg'));
  assert.ok(defaultHtml.includes('Your preview will appear here'));

  const customHtml = renderToStaticMarkup(
    createElement(ToolEmptyPreview, {
      message: 'Select a PDF to inspect',
      icon: createElement('span', { 'data-custom-icon': 'true' }, '*'),
    })
  );
  assert.ok(customHtml.includes('Select a PDF to inspect'));
  assert.ok(customHtml.includes('data-custom-icon="true"'));
});

test('doesElementFitViewport compares height against innerHeight minus nav-height minus 2x space-4', () => {
  // Available height = 800 - 56 - 2 * 16 = 712
  assert.equal(doesElementFitViewport(500, 800, 56, 16), true);
  assert.equal(doesElementFitViewport(712, 800, 56, 16), true);
  assert.equal(doesElementFitViewport(713, 800, 56, 16), false);
  assert.equal(doesElementFitViewport(0, 800, 56, 16), false);
  assert.equal(doesElementFitViewport(-10, 800, 56, 16), false);
  assert.equal(doesElementFitViewport(100, 80, 56, 16), false);
  assert.equal(doesElementFitViewport(Number.NaN, 800, 56, 16), false);
  assert.equal(doesElementFitViewport(500, Number.POSITIVE_INFINITY, 56, 16), false);
});
