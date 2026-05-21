/**
 * Upload an image file to imgbb and return the hosted URL.
 * Requires VITE_IMGBB_API_KEY in env.
 */
export const uploadImage = async (file) => {
  const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
  if (!apiKey) {
    throw new Error("Image upload not configured. Set VITE_IMGBB_API_KEY.");
  }

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${apiKey}`,
    { method: "POST", body: formData }
  );

  if (!response.ok) throw new Error("Image upload failed");
  const data = await response.json();
  return data?.data?.display_url || data?.data?.url;
};
