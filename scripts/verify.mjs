#!/usr/bin/env node
// 复验：下载并解析 tvbox-lite.json 的多仓条目、tvbox-common.json 的 JAR / 解析 / 直播。
// 用法：node scripts/verify.mjs
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const ex = promisify(execFile);
const CURL = process.platform === 'win32' ? 'curl.exe' : 'curl';
const UA = 'okhttp/3.12.13';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tvbox-verify-'));

function curl(args, timeout = 60000) {
  return ex(CURL, ['-sS', '-L', '--compressed', '--connect-timeout', '8', '--retry', '2', '--retry-delay', '1', '--retry-all-errors', ...args], { timeout, maxBuffer: 8 * 1024 * 1024 });
}
async function download(url, file, extra = [], timeout = 60000) {
  try {
    const { stdout } = await curl(['-o', file, '-w', '%{http_code}|%{size_download}', ...extra, url], timeout);
    const [code, size] = stdout.split('|').map(Number);
    return { code, size, ok: code >= 200 && code < 300 };
  } catch (e) {
    return { code: 0, size: 0, ok: false, err: (e.stderr || e.message || '').toString().slice(0, 100) };
  }
}

// TVBox 配置常见宽松 JSON：注释、尾逗号、单引号、未加引号的键/值
function parseLoose(text) {
  let s = text.replace(/^\uFEFF/, '');
  let out = '', i = 0, q = null, lineStart = true;
  const idStart = c => /[A-Za-z_$\u00C0-\uFFFF]/.test(c);
  const idChar = c => /[A-Za-z0-9_$\u00C0-\uFFFF\-]/.test(c);
  while (i < s.length) {
    const ch = s[i], nx = s[i + 1];
    if (q === '"') {
      if (ch === '\\') { out += ch + (nx ?? ''); i += 2; continue; }
      if (ch === '"') { out += ch; q = null; i++; continue; }
      if (ch === '\n') { out += '\\n'; i++; continue; }
      if (ch === '\r') { out += '\\r'; i++; continue; }
      if (ch === '\t') { out += '\\t'; i++; continue; }
      out += ch; i++; continue;
    }
    if (q === "'") {
      if (ch === '\\') { if (nx === "'") { out += "'"; i += 2; continue; } out += ch + (nx ?? ''); i += 2; continue; }
      if (ch === "'") { out += '"'; q = null; i++; continue; }
      if (ch === '"') { out += '\\"'; i++; continue; }
      if (ch === '\n') { out += '\\n'; i++; continue; }
      out += ch; i++; continue;
    }
    if (ch === '\n') { out += ch; i++; lineStart = true; continue; }
    if (lineStart && (ch === ' ' || ch === '\t' || ch === '\r')) { out += ch; i++; continue; }
    if (lineStart && ch === '#') { while (i < s.length && s[i] !== '\n') i++; continue; }
    if (ch === '/' && nx === '/') { while (i < s.length && s[i] !== '\n') i++; continue; }
    if (ch === '/' && nx === '*') { i += 2; while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i++; i += 2; continue; }
    if (ch === '"') { out += ch; q = '"'; i++; lineStart = false; continue; }
    if (ch === "'") { out += '"'; q = "'"; i++; lineStart = false; continue; }
    if ('{}[],:'.includes(ch)) { out += ch; i++; lineStart = false; continue; }
    if (idStart(ch)) {
      let j = i + 1; while (j < s.length && idChar(s[j])) j++;
      const word = s.slice(i, j);
      let k = j; while (k < s.length && /\s/.test(s[k])) k++;
      let p = out.length - 1; while (p >= 0 && /\s/.test(out[p])) p--;
      const keyPos = p < 0 || out[p] === '{' || out[p] === ',';
      if (s[k] === ':') { out += (keyPos ? '"' + word + '"' : word); i = j; continue; }
      if (['true', 'false', 'null', 'NaN', 'Infinity', 'undefined'].includes(word)) out += word === 'undefined' ? 'null' : word;
      else out += '"' + word.replace(/"/g, '\\"') + '"';
      i = j; continue;
    }
    out += ch; i++; lineStart = false;
  }
  let res = '', q2 = null;
  for (let k = 0; k < out.length; k++) {
    const ch = out[k];
    if (q2) { res += ch; if (ch === '\\') { res += out[++k] ?? ''; continue; } if (ch === q2) q2 = null; continue; }
    if (ch === '"') { q2 = ch; res += ch; continue; }
    if (ch === ',') { let m = k + 1; while (m < out.length && /\s/.test(out[m])) m++; if (out[m] === '}' || out[m] === ']') continue; }
    res += ch;
  }
  return JSON.parse(res);
}

function parseChannels(text) {
  const out = [];
  const t = text.replace(/^\uFEFF/, '');
  if (/#EXTINF/i.test(t)) {
    const lines = t.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i].trim();
      if (!l.startsWith('#EXTINF')) continue;
      const name = (l.split(',').pop() || '').trim();
      for (let j = i + 1; j < Math.min(lines.length, i + 5); j++) {
        const m = lines[j].trim();
        if (m && !m.startsWith('#')) { if (/^https?:\/\//.test(m)) out.push({ name, url: m }); break; }
      }
    }
  } else {
    for (const line of t.split(/\r?\n/)) {
      const l = line.trim(); if (!l || l.startsWith('#')) continue;
      const i = l.indexOf(','); if (i < 0) continue;
      const name = l.slice(0, i).trim();
      for (const u of l.slice(i + 1).split('#').map(x => x.trim())) if (/^https?:\/\//.test(u)) out.push({ name, url: u });
    }
  }
  return out;
}

async function pool(items, limit, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}

const RAW_BASE = 'https://raw.githubusercontent.com/GGBoomAI/video-sources/main/';
const commonLocal = path.join(root, 'tvbox-common.json');
const lite = JSON.parse(fs.readFileSync(path.join(root, 'tvbox-lite.json'), 'utf8'));
const common = JSON.parse(fs.readFileSync(commonLocal, 'utf8'));

console.log('== 多仓条目（tvbox-lite.json, ' + lite.urls.length + ' 项） ==');
const repoRes = await pool(lite.urls, 6, async (e, idx) => {
  if (e.url === RAW_BASE + 'tvbox-common.json') {
    const o = common;
    return { name: e.name, url: e.url, ok: true, sites: o.sites.length, t1: 0, t3: o.sites.filter(s => s.type === 3).length, lives: o.lives?.length || 0, local: true };
  }
  const f = path.join(tmp, 'repo_' + idx + '.json');
  const d = await download(e.url, f, ['-A', UA, '--max-time', '25'], 35000);
  if (!d.ok) return { name: e.name, url: e.url, ok: false, code: d.code, err: d.err };
  try {
    const o = parseLoose(fs.readFileSync(f, 'utf8'));
    const s = Array.isArray(o.sites) ? o.sites : [];
    return { name: e.name, url: e.url, ok: s.length > 0 || Array.isArray(o.urls), sites: s.length, t1: s.filter(x => x.type === 1).length, t3: s.filter(x => x.type === 3).length, lives: o.lives?.length || 0 };
  } catch (err) { return { name: e.name, url: e.url, ok: false, err: '解析失败: ' + err.message.slice(0, 60) }; }
});
for (const r of repoRes) {
  if (r.ok) console.log(`  OK  ${String(r.sites).padStart(4)} 站点 (t1=${r.t1} t3=${r.t3}) 直播${String(r.lives).padStart(3)}  ${r.name}${r.local ? '  [本地文件]' : ''}`);
  else console.log(`  BAD code=${r.code ?? '-'} ${r.name}  ${r.err || ''}`);
}

console.log('\n== 自建单仓 sites（JAR 可下载 + MD5 + 类名） ==');
for (const s of common.sites) {
  const [jarUrl, , md5] = String(s.jar).split(';');
  const ext = jarUrl.split('?')[0].split('.').pop().slice(0, 4);
  const f = path.join(tmp, 'jar_' + s.key + '.' + ext);
  const d = await download(jarUrl, f, ['-A', UA, '--max-time', '60'], 90000);
  let md5ok = null, cls = null;
  if (d.ok) {
    const buf = fs.readFileSync(f);
    if (md5) md5ok = crypto.createHash('md5').update(buf).digest('hex') === md5;
    try {
      const { stdout } = await ex('tar', ['-xOf', f, 'classes.dex'], { timeout: 20000, maxBuffer: 32 * 1024 * 1024, encoding: 'latin1' });
      cls = stdout.includes(s.api.replace('csp_', '')) || stdout.includes('Lcom/github/catvod/spider/' + s.api.replace('csp_', '') + ';');
    } catch { cls = null; }
  }
  console.log(`  ${d.ok && md5ok !== false && cls !== false ? 'OK ' : 'BAD'} code=${d.code} size=${d.size} md5=${md5ok} class=${cls}  ${s.name}`);
}

console.log('\n== tvbox-common.json parses（' + common.parses.length + ' 条） ==');
const parseRes = await pool(common.parses, 4, async (p) => {
  const f = path.join(tmp, 'parse_' + Math.random().toString(16).slice(2) + '.html');
  const d = await download(p.url + 'https%3A%2F%2Fwww.iqiyi.com%2F', f, ['-A', UA, '--max-time', '20'], 30000);
  return { ...p, ...d };
});
for (const p of parseRes) console.log(`  ${p.ok ? 'OK ' : 'BAD'} code=${p.code} size=${p.size}  ${p.name} ${p.url}`);

console.log('\n== tvbox-common.json lives（' + common.lives.length + ' 组） ==');
const liveRes = await pool(common.lives, 4, async (l, idx) => {
  const f = path.join(tmp, 'live_' + idx + '.txt');
  const d = await download(l.url, f, ['-A', UA, '--max-time', '25'], 40000);
  if (!d.ok) return { ...l, ok: false, code: d.code };
  const chans = parseChannels(fs.readFileSync(f, 'utf8'));
  return { ...l, ok: chans.length > 0, channels: chans.length, sample: chans.slice(0, 2) };
});
const streamJobs = [];
liveRes.forEach((l, i) => (l.sample || []).forEach((c, ci) => streamJobs.push({ i, ci, ...c })));
const streamRes = await pool(streamJobs, 6, async (x) => {
  const f = path.join(tmp, 'stream_' + x.i + '_' + x.ci + '.bin');
  const d = await download(x.url, f, ['-r', '0-2047', '-A', UA, '--max-time', '12'], 20000);
  return { i: x.i, ...d };
});
for (const [i, l] of liveRes.entries()) {
  const sr = streamRes.filter(s => s.i === i);
  console.log(`  ${l.ok ? 'OK ' : 'BAD'} ${String(l.channels ?? 0).padStart(5)} 频道  抽查流 ${sr.filter(s => s.ok).length}/${sr.length}  ${l.name}`);
}
const repoOk = repoRes.filter(r => r.ok).length;
const liveStreamOk = streamRes.filter(s => s.ok).length;
console.log(`\n汇总：多仓 ${repoOk}/${repoRes.length} 可解析；直播清单 ${liveRes.filter(l => l.ok).length}/${liveRes.length} 有频道；抽查直播流 ${liveStreamOk}/${streamRes.length} 可达；4K 三条 JAR 逐一检查见上。`);
fs.rmSync(tmp, { recursive: true, force: true });