const assert = require('assert');
const { execFileSync } = require('child_process');
const path = require('path');

const cli = path.join(__dirname, '..', 'bin', 'cli.js');
const run = (args, input) =>
  execFileSync(process.execPath, [cli, ...args], {
    input,
    encoding: 'utf8',
    timeout: 5000,
  });

assert.strictEqual(run(['format'], '{"b":1,"a":2}'), '{\n  "b": 1,\n  "a": 2\n}\n');
assert.strictEqual(run(['minify'], '{\n  "a": 1\n}'), '{"a":1}\n');
assert.strictEqual(
  run(['sort'], '{"z":1,"a":{"d":2,"b":3}}'),
  '{\n  "a": {\n    "b": 3,\n    "d": 2\n  },\n  "z": 1\n}\n'
);
assert.strictEqual(run(['validate'], '{"ok":true}').trim(), 'Valid JSON');

let failed = false;
try {
  run(['validate'], '{bad}');
} catch {
  failed = true;
}
assert.strictEqual(failed, true, 'Invalid JSON must exit non-zero');

console.log('All 5 tests passed.');
