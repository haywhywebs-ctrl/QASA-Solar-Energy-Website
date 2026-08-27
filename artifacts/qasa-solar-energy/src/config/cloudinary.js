export const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "",
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "",
  folder: import.meta.env.VITE_CLOUDINARY_FOLDER || "qasa-solar-energy",
};

export const isCloudinaryConfigured =
  Boolean(cloudinaryConfig.cloudName) && Boolean(cloudinaryConfig.uploadPreset);