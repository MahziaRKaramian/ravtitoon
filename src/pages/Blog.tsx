import { Helmet } from "react-helmet-async";

export default function Blog() {
  return (
    <main className="w-full bg-white" dir="rtl">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black overflow-x-hidden px-4 md:px-8 lg:px-16 py-12">
        <Helmet>
          <title>بلاگ راویتون - مقالات و اخبار</title>
          <meta name="description" content="بلاگ رسمی راویتون با جدیدترین مقالات، اخبار و داستان‌های خواندنی" />
        </Helmet>
        <h1 className="text-2xl font-black md:text-3xl lg:text-[48px]">بلاگ راویتون</h1>
        <p className="mt-4 text-sm font-medium leading-7 md:text-base lg:text-lg lg:leading-8">
          به زودی مقاله‌ها و اخبار راویتون در این بخش منتشر خواهد شد.
        </p>
      </div>
    </main>
  );
}
