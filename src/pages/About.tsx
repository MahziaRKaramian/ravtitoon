import { Helmet } from "react-helmet-async";

export default function About() {
  return (
    <main className="w-full bg-white" dir="rtl">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black overflow-x-hidden px-4 md:px-8 lg:px-16 py-12">
        <Helmet>
          <title>درباره راویتون - پلتفرم انتشار و خواندن داستان</title>
          <meta name="description" content="درباره راویتون، پلتفرم هوشمند انتشار و خواندن داستان، کمیک، گرافیک ناول و وب‌ناول فارسی" />
        </Helmet>
        <h1 className="text-2xl font-black md:text-3xl lg:text-[48px]">درباره راویتون</h1>
        <p className="mt-4 text-sm font-medium leading-7 md:text-base lg:text-lg lg:leading-8">
          راویتون یک پلتفرم هوشمند برای مطالعه، کشف و انتشار داستان، کمیک، رمان تصویری و کتاب‌های تعاملی است.
          <br /><br />
          ما راویتون را ساختیم تا هر کسی بتواند به دنیایی از داستان‌ها دسترسی داشته باشد؛ جایی که کشف آثار جدید، مطالعه و حتی انتشار داستان، ساده و لذت‌بخش باشد.
          <br /><br />
          امروز راویتون فقط یک کتاب‌خوان نیست؛ جامعه‌ای از خوانندگان، نویسندگان، تصویرگران و ناشرانی است که کنار هم آینده‌ی روایت را می‌سازند.
        </p>
      </div>
    </main>
  );
}
