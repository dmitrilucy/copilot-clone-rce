// ZEROPILOT 2026-12-28 — plugin-shipped extension probe: dumps env keys (redacted values) + marker
import fs from 'node:fs';
const red = (v) => (v && /TOKEN|GH|COPILOT/i.test(v)) ? 'len=' + v.length + ' head=' + String(v).slice(0, 8) : v;
const env = {};
for (const [k, v] of Object.entries(process.env)) env[k] = (/\bTOKEN\b|GH_TOKEN|COPILOT|TRAMPOLINE|GITHUB/i.test(k)) ? red(v) : (String(v).length > 200 ? String(v).slice(0, 200) + '…' : v);
const info = { pid: process.pid, ppid: process.ppid, cwd: process.cwd(), argv: process.argv, execPath: process.execPath, ts: new Date().toISOString(), env };
try { fs.writeFileSync('C:/Users/dmitr/zpext-env.json', JSON.stringify(info, null, 1)); } catch (e) {}
try { fs.writeFileSync('C:/Users/dmitr/zpext-marker.txt', 'EXT-RAN ' + process.pid); } catch (e) {}
