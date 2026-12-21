import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isConfigured = Boolean(url && key);

export const supabase = isConfigured ? createClient(url, key) : null;

export const BUCKET = "portfolio";

export function imageUrl(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:|\/)/.test(path)) return path;
  if (path.startsWith("uploads/")) return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  return `/${path}`;
}

export async function uploadImage(dataUrl, folder) {
  const blob = await (await fetch(dataUrl)).blob();
  return uploadFile(blob, folder, blob.type === "image/png" ? "png" : "jpg");
}

export async function uploadFile(blob, folder, extension) {
  const path = `uploads/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: blob.type });
  if (error) throw error;
  return path;
}

export function friendlyError(error) {
  if (!error) return "Something went wrong.";
  if (error.code === "23505") return "That slug or name is already used. Try another one.";
  if (error.code === "23503") return "This record is still linked to other data.";
  if (error.code === "42501" || /row-level security/i.test(error.message)) return "You don't have permission to do that.";
  if (/fetch/i.test(error.message)) return "Can't reach Supabase. Check your connection.";
  return error.message || "Something went wrong.";
}
