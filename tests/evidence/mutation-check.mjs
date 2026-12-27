// Mutation check: proves csvfix2-probe.mjs catches a real leaderboard bug.
// Runs the probe on the real game and on a temporary broken copy where PL1
// loses its leaderboard place. Repo files are never modified.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..', '..');
const probeRel = path.join('tests', 'evidence', 'csvfix2-probe.mjs');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const needle = "n=='PL1'||";
const hits = html.split(needle).length - 1;
if (hits !== 1) {
  console.error(`Expected 1 match for ${needle}, found ${hits}. Update this check.`);
  process.exit(1);
}

function runProbe(dir) {
  const r = spawnSync(process.execPath, [path.join(dir, probeRel)], {
    cwd: dir, encoding: 'utf8', timeout: 180000,
  });
  const out = (r.stdout || '') + (r.stderr || '');
  const m = out.match(/TOTAL: (\d+)\/(\d+)/);
  return {
    out,
    passed: m ? Number(m[1]) : null,
    total: m ? Number(m[2]) : null,
    fails: out.split('\n').filter((l) => l.startsWith('FAIL')),
  };
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hc-mutant-'));
let ok = false;
try {
  fs.mkdirSync(path.join(tmp, 'tests', 'evidence'), { recursive: true });
  fs.copyFileSync(path.join(root, probeRel), path.join(tmp, probeRel));
  fs.writeFileSync(path.join(tmp, 'index.html'), html.replace(needle, "n=='PLX'||"));
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'), 'junction');

  const real = runProbe(root);
  const mutant = runProbe(tmp);
  console.log(`Real game:   ${real.passed}/${real.total}`);
  console.log(`Broken copy: ${mutant.passed}/${mutant.total}`);
  for (const line of mutant.fails) console.log('  caught:', line);
  ok = real.passed !== null && real.passed === real.total
    && mutant.passed !== null && mutant.fails.length > 0
    && mutant.fails.every((l) => l.includes('PL1'));
} finally {
  fs.rmSync(path.join(tmp, 'node_modules'), { force: true });
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(ok ? 'PASS mutation check' : 'FAIL mutation check');
process.exit(ok ? 0 : 1);
