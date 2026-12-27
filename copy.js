// The Copy buttons: puts a table on the clipboard the way a spreadsheet would, with a tab between cells
for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
  const text = [...document.getElementById(b.dataset.copy).rows].map(r => [...r.cells].map(c => c.textContent).join('\t')).join('\n'), was = b.dataset.was ??= b.textContent;
  let ok = true;
  try { await navigator.clipboard.writeText(text) }
  catch { const t = Object.assign(document.createElement('textarea'), { value: text }); document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); b.focus() }
  b.textContent = ok ? 'Copied' : 'Select the table and copy it'; setTimeout(() => b.textContent = was, 2500);
});
