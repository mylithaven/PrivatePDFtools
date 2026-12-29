import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_SPLIT_PARTS,
  buildTileFileName,
  computeSplitTiles,
  detectSplitDirection,
  sanitizeBaseName,
  suggestDefaultParts,
} from './screenshotSplitterService';

test('computeSplitTiles splits vertical and horizontal images into equal contiguous parts with 100% coverage', () => {
  const vertical = computeSplitTiles(1080, 4001, {
    direction: 'vertical',
    mode: 'parts',
    parts: 3,
    tileSizePx: 1000,
  });

  assert.equal(vertical.warning, null);
  assert.equal(vertical.tiles.length, 3);
  assert.equal(vertical.tiles[0].y, 0);
  assert.equal(vertical.tiles[0].width, 1080);

  let coveredH = 0;
  for (let i = 0; i < vertical.tiles.length; i += 1) {
    const t = vertical.tiles[i];
    assert.equal(t.y, coveredH);
    coveredH += t.height;
  }
  assert.equal(coveredH, 4001);
  const heights = vertical.tiles.map((t) => t.height);
  assert.ok(Math.max(...heights) - Math.min(...heights) <= 1);

  const horizontal = computeSplitTiles(5000, 1080, {
    direction: 'horizontal',
    mode: 'parts',
    parts: 4,
    tileSizePx: 1200,
  });

  assert.equal(horizontal.tiles.length, 4);
  assert.equal(horizontal.tiles.reduce((sum, t) => sum + t.width, 0), 5000);
  assert.ok(horizontal.tiles.every((t) => t.height === 1080));
});

test('computeSplitTiles slices by exact tile height and handles remainder tile and max cap warning', () => {
  const exact = computeSplitTiles(1200, 3000, {
    direction: 'vertical',
    mode: 'size',
    parts: 2,
    tileSizePx: 1000,
  });
  assert.equal(exact.warning, null);
  assert.deepEqual(
    exact.tiles.map((t) => t.height),
    [1000, 1000, 1000]
  );

  const remainder = computeSplitTiles(1200, 2500, {
    direction: 'vertical',
    mode: 'size',
    parts: 2,
    tileSizePx: 1000,
  });
  assert.deepEqual(
    remainder.tiles.map((t) => t.height),
    [1000, 1000, 500]
  );

  const capped = computeSplitTiles(1000, 10000, {
    direction: 'vertical',
    mode: 'size',
    parts: 2,
    tileSizePx: 50,
  });
  assert.ok(capped.tiles.length <= MAX_SPLIT_PARTS);
  assert.ok(capped.warning !== null);
});

test('direction detection, default part suggestion, and tile filenames behave cleanly', () => {
  assert.equal(detectSplitDirection(1080, 4200), 'vertical');
  assert.equal(detectSplitDirection(4800, 1080), 'horizontal');
  assert.ok(suggestDefaultParts(1080, 5400, 'vertical') >= 4);

  assert.equal(sanitizeBaseName('My Screenshot (Final).png'), 'My-Screenshot-Final');
  assert.equal(buildTileFileName('chat log.png', 0, 12, 'png'), 'chat-log-part-01.png');
  assert.equal(buildTileFileName('banner.jpg', 9, 12, 'jpeg'), 'banner-part-10.jpg');

  const singleTile = computeSplitTiles(800, 600, {
    direction: 'vertical',
    mode: 'size',
    parts: 2,
    tileSizePx: 600,
  });
  assert.equal(singleTile.tiles.length, 1);
  assert.equal(singleTile.tiles[0].height, 600);
});
