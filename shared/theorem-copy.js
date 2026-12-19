// Copy a theorem section as plain text with the original LaTeX.
const buttonSelector = '.theorem-copy';
const ignored = 'script,style,.equation-scroll,.equation-number,.katex-html,.proof-note-bank';
const blocks = 'p,div,section,blockquote,h3,h4,h5,h6,ul,ol';
const feedback = new WeakMap();

function plainMath(node, notes) {
  function read(n) {
    if (n.nodeType === Node.TEXT_NODE) return n.nodeValue;
    if (n.nodeType !== Node.ELEMENT_NODE || n.matches(ignored)) return '';
    if (n.matches('.katex-display,.katex')) {
      const tex = n.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
      if (tex) return n.matches('.katex-display') ? '\n$$\n' + tex + '\n$$\n' : '$' + tex + '$';
    }
    if (n.matches('.equation-target')) {
      const body = read(n.querySelector('.equation-expression')).trim();
      return '\n' + body + '\n(' + n.dataset.equationTarget + ')\n';
    }
    if (n.matches('.proof-footnote')) {
      const id = n.dataset.proofNote;
      if (id && notes) notes.add(id);
      return id ? ' [' + id + ']' : '';
    }
    if (n.matches('button:not(.equation-ref),[hidden]')) return '';
    if (n.matches('br')) return '\n';
    const body = Array.from(n.childNodes, read).join('');
    if (n.matches('li')) {
      const ordered = n.parentElement.matches('ol');
      const marker = ordered ? (Array.from(n.parentElement.children).indexOf(n) + 1) + '. ' : '- ';
      return '\n' + marker + body.trim() + '\n';
    }
    return n.matches(blocks) ? '\n' + body.trim() + '\n' : body;
  }
  return read(node);
}

function sectionText(button) {
  const section = button.closest('[data-copy-section],details');
  const notes = new Set();
  const body = Array.from(section.children)
    .filter(n => n.tagName !== 'SUMMARY' && !n.hasAttribute('data-copy-heading'))
    .map(n => plainMath(n, notes)).join('\n');
  const bank = section.querySelector('.proof-note-bank');
  const footnotes = bank ? Array.from(bank.children)
    .filter(n => notes.has(n.dataset.note))
    .map(n => '[' + n.dataset.note + '] ' + plainMath(n).trim()) : [];
  return [button.dataset.copyTitle, body, footnotes.join('\n\n')]
    .filter(s => s.trim()).map(s => s.trim()).join('\n\n')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
}

async function write(text) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return; } catch {}
  }
  const last = document.activeElement;
  const sel = getSelection();
  const ranges = Array.from({length: sel?.rangeCount ?? 0}, (_, i) => sel.getRangeAt(i).cloneRange());
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(field);
  try {
    field.select();
    field.setSelectionRange(0, text.length);
    if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
  } finally {
    field.remove();
    last?.focus({preventScroll:true});
    if (sel && ranges.length) {
      sel.removeAllRanges();
      for (const range of ranges) sel.addRange(range);
    }
  }
}

document.addEventListener('click', async event => {
  const button = event.target.closest?.(buttonSelector);
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  clearTimeout(feedback.get(button));
  let label = 'Скопировано';
  let state = 'ok';
  try { await write(sectionText(button)); } catch {
    label = 'Не скопировано';
    state = 'error';
  }
  clearTimeout(feedback.get(button));
  button.dataset.copyState = state;
  button.textContent = label;
  feedback.set(button, setTimeout(() => {
    delete button.dataset.copyState;
    button.textContent = 'Копировать';
  }, 1800));
}, true);
