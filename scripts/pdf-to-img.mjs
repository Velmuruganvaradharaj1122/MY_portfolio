import { createCanvas, loadImage, Image } from 'canvas';
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Use pdfjs-dist with node canvas factory
const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');

class NodeCanvasFactory {
  create(width, height) {
    const canvas = createCanvas(width, height);
    const context = canvas.getContext('2d');
    return { canvas, context };
  }
  reset(canvasAndContext, width, height) {
    canvasAndContext.canvas.width = width;
    canvasAndContext.canvas.height = height;
  }
  destroy(canvasAndContext) {
    // Nothing to do for node-canvas
  }
}

const pdfPath = resolve(__dirname, '../src/assets/certificates/Obeject Dection web application.pdf');
const outPath = resolve(__dirname, '../src/assets/certificates/images/ObjectDetection.png');

const data = new Uint8Array(readFileSync(pdfPath));
const loadingTask = pdfjsLib.getDocument({
  data,
  useSystemFonts: true,
});

const pdfDoc = await loadingTask.promise;
const page = await pdfDoc.getPage(1);

const scale = 2.0;
const viewport = page.getViewport({ scale });

const canvasFactory = new NodeCanvasFactory();
const { canvas, context } = canvasFactory.create(viewport.width, viewport.height);

await page.render({
  canvasContext: context,
  viewport,
  canvasFactory,
}).promise;

const buffer = canvas.toBuffer('image/png');
writeFileSync(outPath, buffer);
console.log('Done! Saved to:', outPath);
