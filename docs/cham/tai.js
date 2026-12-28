// Tải các gói của trình chấm (docs/cham/goi, đã nén gzip). Tải xong thì nhớ lại trong trình duyệt, lần sau mở web khỏi tải nữa
const GOC = new URL('./goi/', import.meta.url), KHO = 'luyen-dsa-goi'; let ds;
export const danhSach = () => (ds ??= fetch(new URL('goi.json', GOC), { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(e => { ds = null; throw e; }));
const kho = () => caches.open(KHO).catch(() => null), dc = f => new URL(f, GOC).href; // chế độ ẩn danh của vài trình duyệt không cho nhớ, khi đó lần nào cũng tải

// bao(tên, số byte đã tải) để hiện phần trăm
export async function tai(ten, bao, kieu = 'application/octet-stream') {
  const { f, n } = (await danhSach()).goi[ten], c = await kho(); let blob = await (await c?.match(dc(f)))?.blob();
  if (blob) bao?.(ten, n);
  else {
    const r = await fetch(dc(f)); if (!r.ok) throw new Error('HTTP ' + r.status); const phan = []; let co = 0;
    for (const rd = r.body.getReader(); ;) { const { done, value } = await rd.read(); if (done) break; phan.push(value); bao?.(ten, Math.min(n, co += value.length)); }
    blob = new Blob(phan); if (blob.size === n) c?.put(dc(f), new Response(blob)).catch(() => {}); // hết chỗ thì thôi, vẫn chạy được
  }
  const d = new Uint8Array(await blob.slice(0, 2).arrayBuffer()), nen = d[0] === 0x1f && d[1] === 0x8b; // có máy chủ tự bung sẵn file .gz
  return new Response(nen ? blob.stream().pipeThrough(new DecompressionStream('gzip')) : blob, { headers: { 'Content-Type': kieu } });
}
export const byte = async (ten, bao) => new Uint8Array(await (await tai(ten, bao)).arrayBuffer());
// Cộng dồn nhiều gói thành một con số phần trăm
export async function dem(ten, gui) { const { goi } = await danhSach(), tong = ten.reduce((a, t) => a + goi[t].n, 0), da = {}; return (t, n) => { da[t] = n; gui({ tai: [Object.values(da).reduce((a, x) => a + x, 0), tong] }); }; }
// Xóa gói của bản cũ
export async function don() { try { const c = await kho(), { goi } = await danhSach(), con = new Set(Object.values(goi).map(x => dc(x.f))); for (const r of await c.keys()) if (!con.has(r.url)) await c.delete(r); } catch { /* lần sau dọn */ } }
