import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { CHAPTERS } from '../manifest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const pages = 'https://yuzhang-zhong.github.io/HowToGetAlong/';
const glossary = 'https://github.com/yuzhang-zhong/HowToGetAlong/blob/main/docs/术语表.md';

test('standalone build keeps reference links usable when opened from file://', () => {
  const work = mkdtempSync(join(tmpdir(), 'howto-offline-test-'));
  try {
    mkdirSync(join(work, 'book'));
    const source = readFileSync(join(root, 'index.html'), 'utf8');
    copyFileSync(join(root, 'index.html'), join(work, 'index.html'));
    for (const chapter of CHAPTERS) {
      copyFileSync(join(root, chapter.file), join(work, chapter.file));
    }
    execFileSync(process.execPath, [join(root, 'tools/offline/build.mjs')], { cwd: work });
    const html = readFileSync(join(work, 'dist/HowToGetAlong.html'), 'utf8');
    for (const [relative, absolute, count] of [
      ['guide/', pages + 'guide/', 2],
      ['guide/zh/', pages + 'guide/zh/', 1],
      ['docs/术语表.md', glossary, 1],
    ]) {
      assert.equal(source.split('href="' + relative + '"').length - 1, count);
      assert.ok(!html.includes('href="' + relative + '"'), 'offline link remains relative: ' + relative);
      assert.equal(html.split('href="' + absolute + '"').length - 1, count);
      assert.equal(new URL(absolute, 'file:///Downloads/HowToGetAlong.html').protocol, 'https:');
    }
    const embedded = html.match(/<script>window\.EMBEDDED = ([\s\S]*?);<\/script>/);
    assert.ok(embedded, 'offline chapter text remains embedded');
    assert.deepEqual(JSON.parse(embedded[1]), CHAPTERS.map(c => readFileSync(join(root, c.file), 'utf8')));
    assert.equal(html, readFileSync(join(root, 'dist/HowToGetAlong.html'), 'utf8'), 'checked-in offline file matches build');
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});
