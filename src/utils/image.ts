import { translate } from "../i18n/index.ts";

export const IMAGE_ACCEPT = "image/png,image/jpeg,image/webp,image/gif",
  IMAGE_MAX_SIZE = 2 * 1024 * 1024;

export function getImageError(file: File): string | null {
  if (!IMAGE_ACCEPT.split(",").includes(file.type)) {
    return translate("image.error.format");
  }

  if (file.size > IMAGE_MAX_SIZE) {
    return translate("image.error.tooLargeLimit");
  }

  return null;
}

export function readAsDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.onerror = () => {
      reject(new Error("Impossible de lire l'image."));
    };
    reader.readAsDataURL(file);
  });
}
