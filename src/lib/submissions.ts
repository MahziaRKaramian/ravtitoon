import { supabase } from "./supabase";

export type Submission = {
  id: string;
  created_at: string;
  name: string;
  company: string;
  phone: string;
  platform: string;
  platform_username: string;
};

const LOCAL_KEY = "dustin-publisher-requests";
const SHEET_URL = import.meta.env.VITE_GSHEET_WEBAPP_URL as string | undefined;

export async function saveSubmission(
  data: Omit<Submission, "id" | "created_at">,
): Promise<{ ok: boolean; error?: string }> {
  if (SHEET_URL) {
    try {
      const res = await fetch(SHEET_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      return json.ok ? { ok: true } : { ok: false, error: json.error };
    } catch (e) {
      return { ok: false, error: String(e) };
    }
  }
  if (supabase) {
    const { error } = await supabase.from("publisher_requests").insert(data);
    return error ? { ok: false, error: error.message } : { ok: true };
  }
  try {
    const list = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]") as Submission[];
    list.unshift({
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      ...data,
    });
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e) };
  }
}

export async function loadSubmissions(): Promise<{
  ok: boolean;
  data?: Submission[];
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from("publisher_requests")
      .select("*")
      .order("created_at", { ascending: false });
    return error
      ? { ok: false, error: error.message }
      : { ok: true, data: (data as Submission[] | null) ?? [] };
  }
  try {
    const list = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]") as Submission[];
    return { ok: true, data: list };
  } catch (e) {
    return { ok: false, error: String(e) };
  }
}