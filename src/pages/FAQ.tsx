import { Helmet } from "react-helmet-async";

export default function FAQ() {
  return (
    <main className="w-full bg-white" dir="rtl">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black overflow-x-hidden px-4 md:px-8 lg:px-16 py-12">
        <Helmet>
          <title>سوالات متداول راویتون - پرسش و پاسخ</title>
          <meta name="description" content="پاسخ به سوالات متداول درباره راویتون، نحوه انتشار آثار، ثبت‌نام و استفاده از امکانات" />
        </Helmet>
        <h1 className="text-2xl font-black md:text-3xl lg:text-[48px]">سوالات متداول</h1>
        <p className="mt-4 text-sm font-medium leading-7 md:text-base lg:text-lg lg:leading-8">
          صفحه سوالات متداول راویتون. برای مشاهده سوالات بیشتر به صفحه اصلی مراجعه کنید.
        </p>
      </div>
    </main>
  );
}
