/**
 * Nirman Bangla Studio — Zero-Account Client-Side Image Compressor & Uploader
 *
 * Resizes and compresses uploaded images in the browser (max 1200px, WebP/JPEG)
 * into compact Data URLs stored directly in Firestore — no third-party hosting
 * account or credit card required.
 *
 * Note: Firestore has a 1 MB total limit per document, so keep galleries to
 * ~3-5 compressed images per project or paste external image URLs.
 */

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_INPUT_BYTES = 8 * 1024 * 1024; // 8 MB raw input limit
const MAX_DIMENSION = 1200;
const QUALITY = 0.76;

export function validateImageFile(file) {
  if (!file) return 'No file selected.';
  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Unsupported file type. Please upload JPG, PNG, or WebP images.';
  }
  if (file.size > MAX_INPUT_BYTES) {
    return 'File size exceeds 8 MB limit. Please select a smaller image.';
  }
  return null;
}

export function compressImageToDataUrl(file, onProgress = () => {}) {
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
        let { width, height } = img;
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width >= height) {
            height = Math.round((height * MAX_DIMENSION) / width);
            width = MAX_DIMENSION;
          } else {
            width = Math.round((width * MAX_DIMENSION) / height);
            height = MAX_DIMENSION;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl = canvas.toDataURL('image/webp', QUALITY);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', QUALITY);
        }

        onProgress(100);
        resolve({ url: dataUrl, width, height });
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

// Export alias so existing admin modules work seamlessly
export const uploadImageToCloudinary = compressImageToDataUrl;
