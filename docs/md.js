// Chuyển đề (Markdown rút gọn) sang HTML. Mọi thẻ đều bị vô hiệu, chỉ cho lại <sub>, <sup> và ảnh nội bộ.
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\\([*_[\]<>\\`#~|{}()+.!-])/g, (_, c) => String.fromCharCode(0xE000 + c.charCodeAt(0))))
  .replace(/&lt;(\/?)(sub|sup)&gt;/g, '<$1$2>')
  .replace(/!\[[^\]]*\]\((images\/[\w.-]+)\)/g, '<img src="data/$1" alt="Hình minh họa">')
  .replace(/`([^`]+)`/g, (_, c) => '<code>' + c.replace(/\*/g, '&#42;') + '</code>')
  .replace(/\*\*(?=\S)(.+?)\*\*/g, '<b>$1</b>')
  .replace(/(?<![\w*\])])\*(?=[^\s*])([^*]+?)(?<=\S)\*(?![\w*])/g, '<i>$1</i>')
  .replace(/[\uE000-\uE07F]/g, c => esc(String.fromCharCode(c.charCodeAt(0) - 0xE000)));
export function md(src) {
  const out = []; let para = [], list = null, table = [];
  const flush = () => {
    if (para.length) out.push('<p>' + para.map(inline).join('<br>') + '</p>');
    if (list) out.push(`<${list.t}${list.n > 1 ? ` start="${list.n}"` : ''}>` + list.i.map(x => `<li>${inline(x.s)}${x.sub ? `<ul>${x.sub.map(y => `<li>${inline(y)}</li>`).join('')}</ul>` : ''}</li>`).join('') + `</${list.t}>`);
    if (table.length) out.push('<table>' + table.filter(r => !/^[\s|:-]+$/.test(r)).map(r => '<tr>' + r.replace(/^\s*\||\|\s*$/g, '').split('|').map(c => `<td>${inline(c.trim())}</td>`).join('') + '</tr>').join('') + '</table>');
    para = []; list = null; table = [];
  };
  const L = src.split('\n');
  for (let k = 0; k < L.length; k++) {
    const l = L[k]; let m;
    if (/^\s*```/.test(l)) { flush(); const b = []; while (++k < L.length && !/^\s*```/.test(L[k])) b.push(L[k]); out.push('<pre>' + esc(b.join('\n')) + '</pre>'); }
    else if (!l.trim()) flush();
    else if (/^\s*\|/.test(l)) { if (!table.length) flush(); table.push(l); }
    else if ((m = l.match(/^\s*(?:[-•·+]|\*(?!\*)|(\d+)\.)\s+(.*)/))) { const t = m[1] ? 'ol' : 'ul'; if (list && /^\s{2,}/.test(l)) { (list.i.at(-1).sub ??= []).push(m[2]); continue; } if (list?.t !== t) { flush(); list = { t, n: +m[1], i: [] }; } list.i.push({ s: m[2] }); }
    else if (list && /^\s{2,}\S/.test(l)) { const x = list.i.at(-1); if (x.sub) x.sub[x.sub.length - 1] += ' ' + l.trim(); else x.s += ' ' + l.trim(); }
    else { if (list || table.length) flush(); para.push(l.trim()); }
  }
  flush(); return out.join('\n');
}

// Riêng cho đề bài: tách "Mỗi bộ test gồm: dòng thứ nhất…; dòng tiếp theo…" thành từng ý, Input/Output thành tiêu đề, mảng A[i][j] viết bằng chữ code cho rõ ngoặc
const LINE = '(?:mỗi )?(?:\\|?[\\p{L}\\d]+\\|?(?:[-+]1)? )?(?:dòng|phần)(?![\\p{L}])', CUT = new RegExp(`(?:[;.]|,(?= dòng (?:thứ|tiếp|cuối))) (?=${LINE})`, 'iu'), HEAD = new RegExp(`^${LINE}`, 'iu');
const steps = src => src.replace(/^- (.*?[Mm]ỗi (?:bộ )?test [^.:\n]*?(?:gồm|có)[^.:\n]*:) +(.+)$/gm, (all, lead, rest) => {
  const a = rest.split(CUT).map(x => x.trim()); if (a.length < 2 || !a.every(x => HEAD.test(x))) return all;
  return `- ${lead}\n` + a.map(x => '  - ' + x[0].toUpperCase() + x.slice(1).replace(/[;,.]?$/, '.')).join('\n');
});
export const de = src => md(steps(src))
  .replace(/<p><b>(Input|Output|Ràng buộc|Giới hạn):?<\/b>:?(?:<br>|\s)*/g, '<h3>$1</h3><p>').replace(/<p><\/p>/g, '').replace(/<li>(?=<b>Ràng buộc:)/g, '<li class="rb">')
  .replace(/(<pre>[\s\S]*?<\/pre>|<code>.*?<\/code>|<[^>]+>)|([A-Za-z]\w*)((?:\[[^\][<>]{0,20}\])+)| (≤|≥|≠|×|&lt;|&gt;) /g, (_, skip, n, b, op) => skip || (op ? `&nbsp;${op}&nbsp;` : `<span class="ar">${n}${b.replace(/\[\]/g, '[<s></s>]')}</span>`)); // "1 ≤ N" không bị ngắt giữa dòng
