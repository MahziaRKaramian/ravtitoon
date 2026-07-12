import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MailIcon,
  PhoneIcon,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Separator } from "./components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "./components/ui/toggle-group";

const navItems = [
  { label: "خانه", href: "#" },
  { label: "درباره ما", href: "#" },
  { label: "تماس با ما", href: "#" },
];

const storeBadgesHero = [
  { src: "/13.png", alt: "App Store" },
  { src: "/14.png", alt: "Google Play" },
  { src: "/15.png", alt: "Download" },
];

const publisherFields = [
  { label: "نام و نام خانوادگی", defaultValue: "مثال:علی محمدی", hasIcon: false },
  { label: "نام نشر / نام شرکت", defaultValue: "مثال:نشر نوین داستان", hasIcon: false },
  { label: "شماره تماس", defaultValue: "مثال:*********۰۹", hasIcon: false },
  { label: "صفحه انتشار آثار", defaultValue: "مثال:اینستاگرام، ایکس و...", hasIcon: true },
];

const faqTabs = Array.from({ length: 6 }, () => "راویتون چیست؟");

const footerColumns = [
  { title: "درباره ما", items: ["دوره ها", "قیمت گذاری", "درباره ما", "درباره ما"] },
  { title: "پشتیبانی", items: ["تماس با ما", "ارتباط با ما", "تیکت", "ایمیل"] },
  { title: "قوانین و مقررات", items: ["قوانین سایت", "نحوه استفاده", "تخلف", "گزارش"] },
];

const socialIcons = [
  { src: "/x.svg", alt: "X" },
  { src: "/telegram.svg", alt: "Telegram" },
  { src: "/bale.svg", alt: "Bale" },
  { src: "/instagram.svg", alt: "Instagram" },
  { src: "/linkedin.svg", alt: "LinkedIn" },
];

function App() {
  return (
    <main className="w-full bg-white" dir="rtl">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black">
        {/* Header */}
        <header className="relative px-4 pt-4 md:px-8 md:pt-6 lg:px-16 lg:pt-8">
          <div className="flex items-center justify-between gap-2">
            <img className="h-10 w-auto md:h-14 lg:h-[80px]" alt="Ravitoon Logo" src="/logo-fa-2.svg" />
            <nav className="hidden items-center gap-4 md:flex md:gap-4 lg:gap-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-['Vazirmatn',Helvetica] text-[10px] font-bold leading-none text-black md:text-xs lg:text-sm"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button className="h-auto rounded-md bg-[#FFD300] px-3 py-2 text-[10px] font-medium text-black hover:bg-[#FFD300]/90 md:px-4 md:py-2 md:text-xs lg:px-5 lg:py-3 lg:text-sm">
              <span>دانلود راویتون</span>
              <img className="h-3.5 w-3.5 mr-1 md:h-4 md:w-4 lg:h-5 lg:w-5 lg:mr-2" alt="Icon" src="/download-1.svg" />
            </Button>
          </div>

          {/* Hero */}
          <section className="relative mt-8 flex flex-col items-center gap-6 md:mt-12 md:flex-row md:items-center md:justify-between md:gap-6 lg:mt-24 lg:gap-8">
            <div className="w-full md:max-w-[400px] lg:max-w-[600px]">
              <div className="text-right font-['Vazirmatn',Helvetica] text-[28px] font-black leading-[1.3] text-black md:text-[36px] lg:text-[48px]">
                داستان‌ها
                <br />
                فقط خونده نمی‌شن،
                <br />
                انتخاب می‌شن.
              </div>
              <div className="mt-4 flex justify-end md:mt-6">
                <div className="flex items-center gap-2 md:gap-3">
                  {storeBadgesHero.map((badge) => (
                    <a key={badge.src} href="#" target="_blank" rel="noopener noreferrer">
                      <img
                        className="h-6 w-auto rounded border border-solid border-[#888888] object-contain md:h-8 lg:h-auto"
                        alt={badge.alt}
                        src={badge.src}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative w-full max-w-full md:max-w-[450px] lg:max-w-none">
              <img
                className="relative h-auto w-full object-cover md:w-auto lg:w-[800px]"
                alt="Hero illustration"
                src="/png-for-picture-1.png"
              />
            </div>
          </section>
        </header>

        {/* Promo Code Banner */}
        <section className="relative mt-6 px-4 md:mt-8 md:px-8 lg:mt-10 lg:px-16">
          <div className="relative flex justify-center overflow-hidden rounded-xl">
            <img className="h-auto w-full max-w-full object-contain md:w-auto" alt="Gift" src="/gift-2.png" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 md:flex-row md:items-center md:justify-between md:p-6 lg:p-8">
              <div className="text-center md:text-right font-['Vazirmatn',Helvetica] text-sm font-bold leading-6 text-black md:text-base lg:text-lg lg:leading-8">
                <span>با کد راویتون</span>
                <br />
                <span className="text-2xl font-black md:text-3xl lg:text-[40px]">۵۰ هزارتومان </span>
                <span>جایزه بگیر</span>
              </div>
              <div className="flex h-8 items-center overflow-hidden rounded-md bg-white shadow-sm md:h-[40px]">
                <div className="flex h-full items-center px-3 text-center font-['Vazirmatn',Helvetica] text-[8px] font-semibold leading-none text-black md:px-4 md:text-xs lg:px-5 lg:text-sm">
                  Welcom-Ravitoon
                </div>
                <div className="flex h-full w-8 items-center justify-center bg-black md:w-[40px]">
                  <img className="h-3.5 w-3.5 md:h-5 md:w-5" alt="Copy" src="/duplicate.svg" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="mt-6 flex flex-col items-center gap-4 px-4 md:mt-8 md:gap-5 md:px-8 lg:mt-10 lg:gap-6 lg:px-16">
          <img className="h-auto w-full max-w-full object-contain md:w-auto" alt="Features" src="/4-titr.png" />
          <div className="relative inline-block w-full max-w-full md:w-auto">
            <img className="h-auto w-full max-w-full object-contain md:w-auto" alt="Download" src="/download-2.png" />
            <div className="absolute bottom-2 inset-x-0 flex justify-center items-center gap-2 md:bottom-3 md:gap-3 lg:bottom-4">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="h-6 w-auto object-contain md:h-8 lg:h-auto" alt="App Store" src="/13.png" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="h-6 w-auto object-contain md:h-8 lg:h-auto" alt="Google Play" src="/14.png" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="h-6 w-auto object-contain md:h-8 lg:h-auto" alt="Download" src="/15.png" />
              </a>
            </div>
          </div>
        </section>

        {/* Publisher Signup */}
        <section className="mt-6 px-4 md:mt-8 md:px-8 lg:mt-10 lg:px-16">
          <div className="relative flex justify-center overflow-hidden rounded-[20px]">
            <img className="h-auto w-full max-w-full object-contain md:w-auto" alt="Publisher" src="/nasheran.png" />
            <div className="absolute inset-0 flex items-center p-4 md:p-6 lg:p-8">
              <div className="w-full text-right md:max-w-[500px] lg:max-w-[600px]">
                <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-black md:text-2xl lg:text-[36px]">
                  با راویتون منتشر کن!
                </h2>
                <p className="mt-1 font-['Vazirmatn',Helvetica] text-[10px] font-medium leading-5 text-black md:text-xs md:leading-6 lg:text-sm lg:leading-6">
                  کمیک، گرافیک ناول، وب ناول یا کتاب‌هات رو به جامعه ایی برسون که واقعا دنبال خوندنه
                </p>
                <form className="mt-4 grid grid-cols-1 gap-3 md:mt-5 md:grid-cols-2 md:gap-3 lg:mt-6 lg:gap-4">
                  {publisherFields.map((field, index) => (
                    <div key={`${field.label}-${index}`} className="relative">
                      <label className="absolute -top-2 right-3 z-10 bg-white px-1 text-[10px] font-normal leading-4 text-[#1a1a1a] md:-top-2.5 md:right-4 md:px-2 md:text-xs lg:text-sm">
                        {field.label}
                      </label>
                      <div className="relative">
                        <Input
                          defaultValue={field.defaultValue}
                          className="h-10 rounded-md border-[#1a1a1a] pr-3 text-right text-[10px] leading-4 text-[#1a1a1a] md:h-11 md:pr-4 md:text-xs lg:h-12 lg:text-sm"
                        />
                        {field.hasIcon ? (
                          <img
                            className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 md:left-3 md:h-5 md:w-5"
                            alt="Icon"
                            src="/icon-3.svg"
                          />
                        ) : null}
                      </div>
                    </div>
                  ))}
                </form>
                <div className="mt-4 grid grid-cols-1 gap-3 md:mt-5 md:grid-cols-2 md:gap-3 lg:mt-6 lg:gap-4">
                  <Button className="h-full w-full rounded-md bg-[#FFD300] px-4 py-2 text-[10px] font-medium text-black hover:bg-[#FFD300]/90 md:px-5 md:py-2 md:text-xs lg:px-6 lg:py-3 lg:text-sm">
                    <img className="h-4 w-4 ml-1 md:h-5 md:w-5 md:ml-2" alt="Icon" src="/send.svg" />
                    <span>ارسال درخواست</span>
                  </Button>
                  <Button className="h-full w-full rounded-md bg-black px-4 py-2 text-[10px] font-medium text-white hover:bg-black/90 md:px-5 md:py-2 md:text-xs lg:px-6 lg:py-3 lg:text-sm">
                    <img className="h-4 w-4 ml-1 md:h-5 md:w-5 md:ml-2" alt="Icon" src="/download-2-icon.svg" />
                    <span>دانلود کاتالوگ ناشران</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Sepanta Character Showcase */}
      <section className="bg-black py-8 md:py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <div className="text-center">
            <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-white md:text-2xl lg:text-[36px]">
              سپنتا
            </h2>
            <p className="mt-1 font-['Vazirmatn',Helvetica] text-xs font-medium leading-normal text-white md:text-sm lg:text-base">
              سپنتا رو از راویتون دنبال کن
            </p>
          </div>
          <div className="relative mt-6 flex flex-wrap items-end justify-center gap-4 md:mt-8 md:gap-5 lg:gap-6">
            <img className="h-24 w-10 object-cover md:h-32 md:w-14 lg:h-[180px] lg:w-[80px]" alt="Character" src="/mask-group.png" />
            <img className="h-24 w-10 object-cover md:h-32 md:w-14 lg:h-[180px] lg:w-[80px]" alt="Character" src="/group-12.png" />
            <div className="relative shrink-0 overflow-hidden rounded-[16px] bg-[url(/mask-group-blue.png)] bg-cover bg-center bg-no-repeat md:rounded-[20px] lg:rounded-[28px]">
              <img className="relative z-10 block h-32 w-auto object-contain md:h-48 lg:h-auto" alt="iPhone 14" src="/iphone-14.png" />
            </div>
            <img className="h-24 w-10 object-cover md:h-32 md:w-14 lg:h-[180px] lg:w-[80px]" alt="Character" src="/group-10.png" />
            <img className="h-24 w-10 object-cover md:h-32 md:w-14 lg:h-[180px] lg:w-[80px]" alt="Character" src="/group-11.png" />
          </div>
          <div className="mt-6 flex items-center justify-center gap-4 md:mt-7 md:gap-6 lg:mt-8 lg:gap-8">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-[#FFD300] text-black hover:bg-[#FFD300]/90 md:h-10 md:w-10 lg:h-[48px] lg:w-[48px]">
              <ChevronRightIcon className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-[#FFD300] text-black hover:bg-[#FFD300]/90 md:h-10 md:w-10 lg:h-[48px] lg:w-[48px]">
              <ChevronLeftIcon className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
        <section className="mt-8 lg:mt-10">
          <div className="text-center">
            <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-black md:text-2xl lg:text-[36px]">
              سوالات پر تکرار
            </h2>
            <p className="mt-1 font-['Vazirmatn',Helvetica] text-xs font-medium leading-normal text-black md:text-sm lg:text-base">
              سوالات متداول کاربران
            </p>
          </div>
          <div className="mt-6 flex flex-col items-center gap-6 md:mt-8 md:grid md:grid-cols-[1fr_auto] md:gap-6 lg:items-stretch">
            <div className="flex w-full flex-col items-center gap-4 md:grid md:grid-cols-[331px_1fr] md:gap-4 lg:grid-cols-[331px_659px]">
              <ToggleGroup
                type="single"
                defaultValue="0"
                orientation="vertical"
                className="flex w-full flex-row flex-wrap justify-center gap-2 md:w-auto md:flex-col"
              >
                {faqTabs.map((label, index) => (
                  <ToggleGroupItem
                    key={`${label}-${index}`}
                    value={String(index)}
                    className="h-10 w-auto justify-center rounded-md border border-black bg-white px-3 py-2 text-center text-[10px] font-medium leading-4 text-[#1a1a1a] data-[state=on]:bg-[#FFD300] data-[state=on]:text-black md:h-[60px] md:w-[331px] md:text-sm"
                  >
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <Card className="w-full rounded-xl border-2 border-black bg-white shadow-none md:h-[456px] md:w-auto lg:w-[659px]">
                <CardContent className="p-4 md:p-5 lg:p-6">
                  <p className="font-['Vazirmatn',Helvetica] text-[10px] font-medium leading-6 text-black md:text-xs md:leading-7 lg:text-sm lg:leading-8">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="flex items-start justify-center md:justify-start">
              <img className="h-auto w-20 object-contain md:w-[100px] lg:w-[140px]" alt="FAQ" src="/cd-1.png" />
            </div>
          </div>
        </section>

        {/* Ravitoon Story */}
        <section className="mt-8 pb-8 md:mt-10 md:pb-10 lg:pb-12">
          <div className="text-center">
            <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-black md:text-2xl lg:text-[36px]">
              داستان راویتون
            </h2>
            <p className="mt-1 font-['Vazirmatn',Helvetica] text-xs font-medium leading-normal text-black md:text-sm lg:text-base">
              راویتون از کجا اومده به کجا میره
            </p>
          </div>
          <div className="mt-6 flex flex-col items-center gap-4 md:mt-8 md:grid md:grid-cols-[240px_1fr] md:gap-5 lg:grid-cols-[240px_965px] lg:gap-6 lg:items-end">
            <img className="h-auto w-32 object-cover md:w-full lg:w-auto" alt="Story illustration" src="/ravi.png" />
            <Card className="w-full rounded-xl border-[3px] border-white bg-black shadow-[0_0_0_2px_#000] md:h-auto md:border-[3px] lg:h-[401px] lg:border-[4px] lg:shadow-[0_0_0_3px_#000]">
              <CardContent className="p-4 md:p-5 lg:p-6">
                <p className="font-['Vazirmatn',Helvetica] text-[10px] font-medium leading-6 text-white md:text-xs md:leading-7 lg:text-sm lg:leading-8">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-black py-6 md:py-7 lg:py-8">
        <div className="mx-auto max-w-[1440px] px-4 text-white md:px-8 lg:px-16">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-start md:justify-between">
            <img className="h-10 w-auto md:h-14 lg:h-[80px]" alt="Enamad" src="/logo-fa.svg" />
            <img className="h-10 w-auto md:h-14 lg:h-[80px]" alt="Ravitoon Logo" src="/logo-en.svg" />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 md:mt-4 md:gap-3">
            <a href="#" target="_blank" rel="noopener noreferrer"><img className="h-5 w-auto rounded border border-solid border-[#888888] object-contain md:h-6 lg:h-auto" alt="App Store" src="/13.png" /></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><img className="h-5 w-auto rounded border border-solid border-[#888888] object-contain md:h-6 lg:h-auto" alt="Google Play" src="/14.png" /></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><img className="h-5 w-auto rounded border border-solid border-[#888888] object-contain md:h-6 lg:h-auto" alt="Download" src="/15.png" /></a>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 md:mt-5 md:gap-3 lg:mt-6 lg:gap-4">
            {socialIcons.map((icon) => (
              <img key={icon.src} className="h-4 w-4 object-cover md:h-5 md:w-5 lg:h-[24px] lg:w-[24px]" alt={icon.alt} src={icon.src} />
            ))}
          </div>
          <div className="mt-4 flex flex-col items-start gap-3 md:mt-5 md:flex-row md:items-center md:justify-end md:gap-6 lg:mt-6 lg:gap-8">
            <div className="flex items-center gap-2">
              <a href="mailto:info@ravitoon.ir" rel="noopener noreferrer" className="text-[10px] font-medium leading-normal text-white underline md:text-xs lg:text-sm">
                info@ravitoon.ir
              </a>
              <MailIcon className="h-3.5 w-3.5 md:h-4 md:w-4 lg:h-5 lg:w-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-medium leading-normal text-white md:text-xs lg:text-sm">۰۹۱۰۹۴۲۰۹۷۱</span>
              <PhoneIcon className="h-3.5 w-3.5 md:h-4 md:w-4 lg:h-5 lg:w-5" />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:mt-7 md:grid-cols-3 md:gap-6 lg:mt-8 lg:gap-8">
            {footerColumns.map((column) => (
              <section key={column.title} className="text-right">
                <h3 className="font-['Vazirmatn',Helvetica] text-sm font-black leading-normal text-white md:text-base lg:text-lg">
                  {column.title}
                </h3>
                <ul className="mt-2 space-y-1 md:mt-3 md:space-y-2 lg:mt-4 lg:space-y-3">
                  {column.items.map((item) => (
                    <li key={item} className="font-['Vazirmatn',Helvetica] text-[10px] font-light leading-normal text-white md:text-xs lg:text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <Separator className="mt-6 bg-white/10 md:mt-7 lg:mt-8" />
          <div className="mt-4 text-center md:mt-5 lg:mt-6">
            <p className="text-[10px] font-normal leading-normal text-[#858385] md:text-xs lg:text-sm">ساخته شده مطابق قوانین جمهوری اسلامی ایران</p>
            <p className="mt-1 text-[10px] font-medium leading-normal text-[#858385] md:mt-2 md:text-xs lg:text-sm">.Ravitoon Inc 2026</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
