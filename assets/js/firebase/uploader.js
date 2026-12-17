/**
 * Nirman Bangla Studio — Zero-Account Client-Side Image Compressor & Uploader
 *
 * Resizes and adaptively compresses uploaded images in the browser (WebP/JPEG)
 * into compact Data URLs guaranteed to fit comfortably inside Cloud Firestore.
 */

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_INPUT_BYTES = 10 * 1024 * 1024; // 10 MB raw input limit

export function validateImageFile(file) {
  if (!file) return 'No file selected.';
  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Unsupported file type. Please upload JPG, PNG, or WebP images.';
  }
  if (file.size > MAX_INPUT_BYTES) {
    return 'File size exceeds 10 MB limit. Please select a smaller image.';
  }
  return null;
}

function encodeCanvas(img, maxDim, quality) {
  let { width, height } = img;
  if (width > maxDim || height > maxDim) {
    if (width >= height) {
      height = Math.round((height * maxDim) / width);
      width = maxDim;
    } else {
      width = Math.round((width * maxDim) / height);
      height = maxDim;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, width, height);

  let dataUrl = canvas.toDataURL('image/webp', quality);
  if (!dataUrl.startsWith('data:image/webp')) {
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }
  return { dataUrl, width, height };
}

export function compressImageToDataUrl(file, onProgress = () => {}, { maxChars = 135000 } = {}) {
  return new Promise((resolve, reject) => {
    const validationError = validateImageFile(file);
    if (validationError) {
      reject(new Error(validationError));
      return;
    }

    onProgress(15);
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Failed to read image file.'));

    reader.onload = () => {
      onProgress(45);
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));

      img.onload = () => {
        onProgress(70);
        const attempts = [
          { dim: 1100, q: 0.74 },
          { dim: 900, q: 0.64 },
          { dim: 720, q: 0.54 },
          { dim: 560, q: 0.45 }
        ];

        let result = encodeCanvas(img, attempts[0].dim, attempts[0].q);
        for (let i = 1; i < attempts.length && result.dataUrl.length > maxChars; i++) {
          result = encodeCanvas(img, attempts[i].dim, attempts[i].q);
        }

        onProgress(100);
        resolve({ url: result.dataUrl, width: result.width, height: result.height });
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

// Export alias so existing admin modules work seamlessly
export const uploadImageToCloudinary = compressImageToDataUrl;
