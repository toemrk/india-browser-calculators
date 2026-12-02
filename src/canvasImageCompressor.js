/**
 * Browser-Side Binary Search JPEG/WebP Compressor (20KB / 50KB / 100KB)
 * Zero-upload live tool: https://theoryofeverything.co.in/image-compressor/
 */
export async function compressCanvasToTargetKB(canvas, targetKB = 50, mimeType = "image/jpeg") {
  const targetBytes = targetKB * 1024;
  let low = 0.05;
  let high = 0.95;
  let bestBlob = null;

  for (let i = 0; i < 8; i++) {
    const mid = (low + high) / 2;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, mimeType, mid));
    if (!blob) break;
    if (blob.size <= targetBytes) {
      bestBlob = blob;
      low = mid;
    } else {
      high = mid;
    }
  }
  return bestBlob;
}
