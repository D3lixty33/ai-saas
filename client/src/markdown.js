// Minimal markdown → HTML (headings, bold/italic/code, lists, paragraphs)
export function renderMarkdown(md) {
  const escape = (s) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const formatInline = (s) =>
    s
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-stone-900">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
      .replace(
        /`(.+?)`/g,
        '<code class="rounded bg-stone-100 px-1.5 py-0.5 text-[13px] font-mono text-stone-800">$1</code>'
      );

  const lines = md.split("\n");
  const html = [];
  let inList = false;

  const flushList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();

    if (!line.trim()) {
      flushList();
      continue;
    }

    if (/^###\s+/.test(line)) {
      flushList();
      html.push(
        `<h3 class="mt-5 mb-2 text-[15px] font-semibold tracking-tight text-stone-900">${formatInline(
          escape(line.replace(/^###\s+/, ""))
        )}</h3>`
      );
      continue;
    }
    if (/^##\s+/.test(line)) {
      flushList();
      html.push(
        `<h2 class="mt-7 mb-3 text-lg font-semibold tracking-tight text-stone-900">${formatInline(
          escape(line.replace(/^##\s+/, ""))
        )}</h2>`
      );
      continue;
    }
    if (/^#\s+/.test(line)) {
      flushList();
      html.push(
        `<h1 class="mt-6 mb-3 text-xl font-bold tracking-tight text-stone-900">${formatInline(
          escape(line.replace(/^#\s+/, ""))
        )}</h1>`
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      if (!inList) {
        html.push('<ul class="my-2 space-y-1.5 list-none">');
        inList = true;
      }
      html.push(
        `<li class="flex gap-2.5 text-[15px] leading-relaxed text-stone-700"><span class="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-amber-500"></span><span>${formatInline(
          escape(line.replace(/^[-*]\s+/, ""))
        )}</span></li>`
      );
      continue;
    }

    flushList();
    html.push(
      `<p class="my-2 text-[15px] leading-relaxed text-stone-700">${formatInline(
        escape(line)
      )}</p>`
    );
  }
  flushList();
  return html.join("");
}
