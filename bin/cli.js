#!/usr/bin/env node
const fs = require('fs');
const args = process.argv.slice(2);
const cmd = args[0];
const write = args.includes('--write') || args.includes('-w');
const check = args.includes('--check') || args.includes('-c');
const file = args.slice(1).find(a => !a.startsWith('-'));

if (!cmd || !['format', 'minify', 'sort', 'validate'].includes(cmd)) {
  console.log('Usage: qjson <format|minify|sort|validate> [file] [--write] [--check]');
  process.exit(cmd ? 1 : 0);
}

function sortKeys(v) {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === 'object') {
    return Object.keys(v).sort().reduce((a, k) => ((a[k] = sortKeys(v[k])), a), {});
  }
  return v;
}

function run(raw) {
  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    console.error('Invalid JSON:', e.message);
    process.exit(1);
  }
  if (cmd === 'validate') {
    console.log('Valid JSON');
    return;
  }
  const out =
    cmd === 'minify'
      ? JSON.stringify(data) + '\n'
      : JSON.stringify(cmd === 'sort' ? sortKeys(data) : data, null, 2) + '\n';

  if (check) {
    if (raw !== out) {
      console.error('Check failed: file is not formatted.');
      process.exit(1);
    }
    console.log('OK');
    return;
  }
  if (write && file) {
    const tmp = `${file}.tmp.${process.pid}`;
    fs.writeFileSync(tmp, out, 'utf8');
    fs.renameSync(tmp, file);
    console.log(`Updated ${file}`);
  } else {
    process.stdout.write(out);
  }
}

if (file) {
  run(fs.readFileSync(file, 'utf8'));
} else if (!process.stdin.isTTY) {
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => (buf += chunk));
  process.stdin.on('end', () => run(buf));
} else {
  console.error('Provide a file path or pipe JSON via stdin.');
  process.exit(1);
}
