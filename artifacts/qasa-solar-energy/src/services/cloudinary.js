import { cloudinaryConfig, isCloudinaryConfigured } from "@/config/cloudinary";

export function uploadImage(file, onProgress) {
  if (!isCloudinaryConfigured) {
    return Promise.reject(
      new Error("Cloudinary is not configured. Add the VITE_CLOUDINARY_* values first."),
    );
  }

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    const endpoint = `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", cloudinaryConfig.uploadPreset);
    if (cloudinaryConfig.folder) formData.append("folder", cloudinaryConfig.folder);

    request.open("POST", endpoint);
    request.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    });
    request.addEventListener("load", () => {
      if (request.status >= 200 && request.status < 300) {
        try {
          resolve(JSON.parse(request.responseText));
        } catch {
          reject(new Error("Cloudinary returned an unreadable response."));
        }
      } else {
        reject(new Error("Cloudinary could not upload this image."));
      }
    });
    request.addEventListener("error", () => reject(new Error("Image upload failed.")));
    request.send(formData);
  });
}