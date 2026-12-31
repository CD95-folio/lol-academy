import test from 'node:test';
import assert from 'node:assert/strict';
import { packBlocksIntoPages } from './printPagination.ts';
import {
  PRINT_CONFIG,
  getUsableBodyHeightMm,
  getUsableWidthMm,
  getWatermarkPrimaryText,
  resolveContactUrl,
  resolveLessonUrl,
} from '../config/printConfig.ts';

test('packBlocksIntoPages returns empty array for no blocks', () => {
  assert.deepEqual(packBlocksIntoPages([], { maxPageHeightPx: 950, gapPx: 14 }), []);
});

test('packBlocksIntoPages packs a short lesson cleanly into 2 balanced pages', () => {
  const blocks = [
    { id: 'hero', heightPx: 160 },
    { id: 'idea', heightPx: 260 },
    { id: 'timers', heightPx: 200 },
    { id: 'examples', heightPx: 220 },
    { id: 'faq', heightPx: 280 },
    { id: 'sources', heightPx: 190 },
  ];
  // Page 1: 160+14+260+14+200+14+220 = 882 <= 950
  // Page 2: 280+14+190 = 484 <= 950
  const pages = packBlocksIntoPages(blocks, { maxPageHeightPx: 950, gapPx: 14 });
  assert.equal(pages.length, 2);
  assert.deepEqual(pages[0].blockIds, ['hero', 'idea', 'timers', 'examples']);
  assert.equal(pages[0].usedHeightPx, 882);
  assert.deepEqual(pages[1].blockIds, ['faq', 'sources']);
  assert.equal(pages[1].usedHeightPx, 484);
  assert.equal(pages[0].pageNumber, 1);
  assert.equal(pages[1].pageNumber, 2);
});

test('packBlocksIntoPages scales naturally to a long 5+ page lesson without dropping blocks', () => {
  const blocks = Array.from({ length: 16 }, (_, idx) => ({
    id: `block-${idx + 1}`,
    heightPx: 260,
  }));
  // 3 blocks fit per page: 260 + 13 + 260 + 13 + 260 = 806 <= 950; 4th would be 1079 > 950.
  const pages = packBlocksIntoPages(blocks, { maxPageHeightPx: 950, gapPx: 13 });
  assert.equal(pages.length, 6);
  const flattened = pages.flatMap((p) => p.blockIds);
  assert.equal(flattened.length, 16);
  assert.deepEqual(
    flattened,
    blocks.map((b) => b.id)
  );
  assert.equal(pages[5].blockIds.length, 1);
});

test('packBlocksIntoPages keeps heading attached to next block (no orphan headings)', () => {
  const blocks = [
    { id: 'intro', heightPx: 820 },
    { id: 'faq-title', heightPx: 40, keepWithNext: true },
    { id: 'faq-1', heightPx: 160 },
  ];
  // 820 + 14 + 40 = 874 would fit alone, BUT with faq-1 = 1048 > 950, so both move cleanly to Page 2.
  const pages = packBlocksIntoPages(blocks, { maxPageHeightPx: 950, gapPx: 14 });
  assert.equal(pages.length, 2);
  assert.deepEqual(pages[0].blockIds, ['intro']);
  assert.deepEqual(pages[1].blockIds, ['faq-title', 'faq-1']);
});

test('packBlocksIntoPages respects forceBreakBefore without creating empty leading page', () => {
  const blocks = [
    { id: 'hero', heightPx: 200, forceBreakBefore: true },
    { id: 'board-header', heightPx: 40, forceBreakBefore: true },
    { id: 'board-1', heightPx: 190 },
    { id: 'board-2', heightPx: 190 },
  ];
  const pages = packBlocksIntoPages(blocks, { maxPageHeightPx: 950, gapPx: 14 });
  assert.equal(pages.length, 2);
  assert.deepEqual(pages[0].blockIds, ['hero']);
  assert.deepEqual(pages[1].blockIds, ['board-header', 'board-1', 'board-2']);
});

test('packBlocksIntoPages places an oversized single block alone on its own page', () => {
  const blocks = [
    { id: 'short', heightPx: 180 },
    { id: 'huge', heightPx: 1200 },
    { id: 'tail', heightPx: 200 },
  ];
  const pages = packBlocksIntoPages(blocks, { maxPageHeightPx: 950, gapPx: 14 });
  assert.equal(pages.length, 3);
  assert.deepEqual(pages[0].blockIds, ['short']);
  assert.deepEqual(pages[1].blockIds, ['huge']);
  assert.deepEqual(pages[2].blockIds, ['tail']);
});

test('printConfig helpers compute A4 geometry and resolve custom domain/contact cleanly', () => {
  assert.equal(getUsableWidthMm(PRINT_CONFIG), 188);
  assert.ok(getUsableBodyHeightMm(PRINT_CONFIG) > 240 && getUsableBodyHeightMm(PRINT_CONFIG) < 260);
  assert.equal(getWatermarkPrimaryText('PILOT-A6', PRINT_CONFIG), 'LOL ACADEMY · PILOT-A6');

  const customCfg = {
    ...PRINT_CONFIG,
    brand: {
      ...PRINT_CONFIG.brand,
      name: 'Nuovo Brand',
      baseUrl: 'https://academy.example/',
      contactUrl: 'https://academy.example/contatti',
    },
  };
  const lessonUrl = resolveLessonUrl('?lesson=A06', customCfg);
  assert.equal(lessonUrl, 'https://academy.example/?lesson=A06');
  assert.equal(resolveContactUrl(lessonUrl, customCfg), 'https://academy.example/contatti');
  assert.equal(getWatermarkPrimaryText('A06', customCfg), 'NUOVO BRAND · A06');
});
