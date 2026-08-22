import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { loadSubmissions, type Submission } from "../lib/submissions";
import { supabase } from "../lib/supabase";

const ADMIN_USER = "admin";
const ADMIN_PASS = "dustin1401";

export default function Panel() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(
    () => sessionStorage.getItem("dustin-panel-auth") === "1",
  );
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (loggedIn) doLoad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function doLoad() {
    setLoading(true);
    setError("");
    const res = await loadSubmissions();
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "خطا در دریافت اطلاعات");
      return;
    }
    setSubmissions(res.data ?? []);
    if (!supabase) {
      setNote("حالت محلی: فرم‌ها روی همین مرورگر ذخیره می‌شوند.");
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem("dustin-panel-auth", "1");
      setLoggedIn(true);
      setError("");
      doLoad();
    } else {
      setError("یوزرنیم یا پسورد اشتباه است.");
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("dustin-panel-auth");
    setLoggedIn(false);
    setSubmissions([]);
  }

  return (
    <main className="w-full bg-white" dir="rtl">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black overflow-x-hidden px-4 md:px-8 lg:px-16 py-12">
        <Helmet>
          <title>پنل ناشران - داستین</title>
        </Helmet>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black md:text-3xl lg:text-[36px]">پنل ناشران</h1>
          <a href="/" className="text-sm font-medium underline md:text-base lg:text-lg">
            بازگشت به صفحه اصلی
          </a>
        </div>

        {!loggedIn ? (
          <form
            onSubmit={handleLogin}
            className="mx-auto mt-16 w-full max-w-md rounded-xl border-2 border-black bg-white p-6 md:p-8"
          >
            <h2 className="text-center font-['Vazirmatn',Helvetica] text-lg font-black md:text-xl lg:text-2xl">
              ورود به پنل
            </h2>
            <div className="mt-6 flex flex-col gap-4">
              <div className="relative">
                <label className="absolute -top-2 right-3 z-10 bg-white px-1 text-[10px] font-normal leading-4 text-[#1a1a1a] md:px-2 md:text-xs">
                  یوزرنیم
                </label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="h-11 w-full rounded-md border border-[#1a1a1a] bg-white pr-3 text-right text-sm leading-4 text-[#1a1a1a] md:h-12"
                />
              </div>
              <div className="relative">
                <label className="absolute -top-2 right-3 z-10 bg-white px-1 text-[10px] font-normal leading-4 text-[#1a1a1a] md:px-2 md:text-xs">
                  پسورد
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-md border border-[#1a1a1a] bg-white pr-3 text-right text-sm leading-4 text-[#1a1a1a] md:h-12"
                />
              </div>
              {error && <p className="text-center text-xs font-medium text-red-600">{error}</p>}
              <button
                type="submit"
                className="h-11 rounded-md bg-[#FFD300] px-4 py-2 text-sm font-medium text-black hover:bg-[#FFD300]/90 md:h-12"
              >
                ورود
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black md:text-xl lg:text-2xl">
                فرم‌های «با داستین منتشر کن» ({submissions.length})
              </h2>
              <button
                onClick={handleLogout}
                className="h-9 rounded-md bg-black px-4 py-2 text-xs font-medium text-white hover:bg-black/90 md:h-10 md:text-sm"
              >
                خروج
              </button>
            </div>

            {note && (
              <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-800 md:text-sm">
                {note}
              </p>
            )}

            {error && <p className="mt-4 text-xs font-medium text-red-600 md:text-sm">{error}</p>}

            {loading && <p className="mt-6 text-sm">در حال دریافت اطلاعات...</p>}

            {!loading && submissions.length === 0 && !error && (
              <p className="mt-6 text-sm">هنوز درخواستی ثبت نشده است.</p>
            )}

            {!loading && submissions.length > 0 && (
              <div className="mt-6 overflow-x-auto rounded-xl border-2 border-black">
                <table className="w-full min-w-[700px] border-collapse bg-white text-right">
                  <thead>
                    <tr className="bg-black text-white">
                      <th className="px-4 py-3 text-xs font-bold md:text-sm">نام و نام خانوادگی</th>
                      <th className="px-4 py-3 text-xs font-bold md:text-sm">نام نشر / شرکت</th>
                      <th className="px-4 py-3 text-xs font-bold md:text-sm">شماره تماس</th>
                      <th className="px-4 py-3 text-xs font-bold md:text-sm">صفحه انتشار آثار</th>
                      <th className="px-4 py-3 text-xs font-bold md:text-sm">یوزرنیم</th>
                      <th className="px-4 py-3 text-xs font-bold md:text-sm">تاریخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.map((item) => (
                      <tr key={item.id} className="border-b border-gray-200">
                        <td className="px-4 py-3 text-xs md:text-sm">{item.name}</td>
                        <td className="px-4 py-3 text-xs md:text-sm">{item.company}</td>
                        <td className="px-4 py-3 text-xs md:text-sm" dir="ltr">{item.phone}</td>
                        <td className="px-4 py-3 text-xs md:text-sm">{item.platform}</td>
                        <td className="px-4 py-3 text-xs md:text-sm" dir="ltr">{item.platform_username}</td>
                        <td className="px-4 py-3 text-xs md:text-sm" dir="ltr">
                          {new Date(item.created_at).toLocaleString("fa-IR")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}