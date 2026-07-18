import { Helmet } from "react-helmet-async";

export default function Download() {
  return (
    <main className="w-full bg-white" dir="rtl">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black overflow-x-hidden px-4 md:px-8 lg:px-16 py-12">
        <Helmet>
          <title>دانلود راویتون - اپلیکیشن خواندن و انتشار داستان</title>
          <meta name="description" content="دانلود اپلیکیشن راویتون از کافه بازار، مایکت و اپ استور. پلتفرم خواندن و انتشار داستان، کمیک و گرافیک ناول" />
        </Helmet>
        <h1 className="text-2xl font-black md:text-3xl lg:text-[48px]">دانلود راویتون</h1>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href="https://cafebazaar.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer">
            <img className="h-12 w-auto rounded border border-solid border-[#888888] object-contain" alt="Google Play" src="/14.png" />
          </a>
          <a href="https://myket.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer">
            <img className="h-12 w-auto rounded border border-solid border-[#888888] object-contain" alt="Myket" src="/15.png" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img className="h-12 w-auto rounded border border-solid border-[#888888] object-contain" alt="App Store" src="/13.png" />
          </a>
        </div>
      </div>
    </main>
  );
}
