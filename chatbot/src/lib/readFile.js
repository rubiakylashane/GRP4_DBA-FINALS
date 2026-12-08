import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export const ACCEPT = ".txt,.md,.csv,.json,.pdf";
export const isSupported = (name) => /\.(txt|md|csv|json|pdf)$/i.test(name);

async function readPdf(file) {
  const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((it) => it.str).join(" "));
  }
  // blank line between pages so chunking splits on page breaks
  return pages.join("\n\n");
}

// Returns the plain text of a txt/md/csv/json/pdf file.
export async function readFileText(file) {
  return /\.pdf$/i.test(file.name) ? readPdf(file) : file.text();
}