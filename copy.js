// The Copy buttons: puts a table on the clipboard the way a spreadsheet would, with a tab between cells
for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
  const text = [...document.getElementById(b.dataset.copy).rows].map(r => [...r.cells].map(c => c.textContent).join('\t')).join('\n'), was = b.dataset.was ??= b.textContent;
  let ok = true;
  try { await navigator.clipboard.writeText(text) }
  catch { const t = Object.assign(document.createElement('textarea'), { value: text }); document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); b.focus() }
  b.textContent = ok ? 'Copied' : 'Select the table and copy it'; setTimeout(() => b.textContent = was, 2500);
});

// Opened from Help, the tutorial has a window of its own. Then its links to ScottBlocks go back to the one it was opened from, not to another copy
if (window.name == 'scottblocks-tutorial') for (const a of document.querySelectorAll('.go a[href$="../index.html"],.go a[href="app/index.html"]')) {
  a.textContent = 'Go back to ScottBlocks'; a.addEventListener('click', e => {
    const w = window.open('', 'scottblocks'); if (!w) return; e.preventDefault(); w.focus();
    let blank = false; try { blank = w.location.href == 'about:blank' } catch {} if (blank) w.location.href = a.href; // it had been closed
  });
}

// The Watch how buttons: a recording loads and plays only when asked for, and the same button takes it away
for (const b of document.querySelectorAll('[data-film]')) b.addEventListener('click', () => {
  const on = b.parentElement.nextElementSibling?.matches('.film') && b.parentElement.nextElementSibling, was = b.dataset.was ??= b.textContent; b.textContent = on ? was : 'Close the recording'; if (on) return on.remove();
  const f = document.createElement('figure'), i = new Image; f.className = 'film'; i.alt = b.dataset.says; i.onerror = () => { f.textContent = 'The recording couldn’t be loaded. The steps below cover the same thing.' }; i.src = b.dataset.film; f.append(i); b.parentElement.after(f);
});
