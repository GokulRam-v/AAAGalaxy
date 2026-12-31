const MAX_AVATAR_DIMENSION = 320;
const JPEG_QUALITY = 0.85;

/**
 * Validates and compresses a selected user image into a lightweight data URL
 * before saving to profile or uploading to Supabase Storage.
 */
export function readResizedAvatarFile(file) {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/")) {
      resolve({
        ok: false,
        error: "Please select a valid image file (JPG, PNG, or WebP).",
      });
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      resolve({ ok: false, error: "Could not read the selected image." });
    };

    reader.onload = () => {
      const rawUrl = reader.result;
      if (typeof rawUrl !== "string") {
        resolve({ ok: false, error: "Could not read the selected image." });
        return;
      }

      if (file.type === "image/svg+xml") {
        resolve({ ok: true, dataUrl: rawUrl });
        return;
      }

      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(
            1,
            MAX_AVATAR_DIMENSION / Math.max(img.width, img.height)
          );
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ ok: true, dataUrl: rawUrl });
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
          resolve({ ok: true, dataUrl: compressed });
        } catch {
          resolve({ ok: true, dataUrl: rawUrl });
        }
      };
      img.onerror = () => {
        resolve({ ok: false, error: "Unsupported or corrupted image file." });
      };
      img.src = rawUrl;
    };

    reader.readAsDataURL(file);
  });
}
