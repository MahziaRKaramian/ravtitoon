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
        <header className="relative px-16 pt-8">
          <div className="flex items-center justify-between">
            <img className="h-[80px] w-auto" alt="Ravitoon Logo" src="/logo-fa-2.svg" />
            <nav className="flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-['Vazirmatn',Helvetica] text-sm font-bold leading-none text-black"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button className="h-auto rounded-md bg-[#FFD300] px-5 py-3 text-sm font-medium text-black hover:bg-[#FFD300]/90">
              <span>دانلود راویتون</span>
              <img className="h-5 w-5 mr-2" alt="Icon" src="/download-1.svg" />
            </Button>
          </div>

          {/* Hero */}
          <section className="relative mt-24 flex items-center justify-between gap-8">
            <div className="max-w-[600px]">
              <div className="text-right font-['Vazirmatn',Helvetica] text-[48px] font-black leading-[1.3] text-black">
                داستان‌ها
                <br />
                فقط خونده نمی‌شن،
                <br />
                انتخاب می‌شن.
              </div>
              <div className="mt-6 flex justify-end">
                <div className="flex items-center gap-3">
                  {storeBadgesHero.map((badge) => (
                    <a key={badge.src} href="#" target="_blank" rel="noopener noreferrer">
                      <img
                        className="h-auto w-auto rounded border border-solid border-[#888888] object-contain"
                        alt={badge.alt}
                        src={badge.src}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                className="relative h-auto w-[800px] object-cover"
                alt="Hero illustration"
                src="/png-for-picture-1.png"
              />
            </div>
          </section>
        </header>

        {/* Promo Code Banner */}
        <section className="relative mt-10 px-16">
          <div className="relative flex justify-center overflow-hidden rounded-xl">
            <img className="h-auto w-auto object-contain" alt="Gift" src="/gift-2.png" />
            <div className="absolute inset-0 flex items-center justify-between p-8">
              <div className="text-right font-['Vazirmatn',Helvetica] text-lg font-bold leading-8 text-black">
                <span>با کد راویتون</span>
                <br />
                <span className="text-[40px] font-black">۵۰ هزارتومان </span>
                <span>جایزه بگیر</span>
              </div>
              <div className="flex h-[40px] items-center overflow-hidden rounded-md bg-white shadow-sm">
                <div className="flex h-full items-center px-5 text-center font-['Vazirmatn',Helvetica] text-sm font-semibold leading-none text-black">
                  Welcom-Ravitoon
                </div>
                <div className="flex h-full w-[40px] items-center justify-center bg-black">
                  <img className="h-5 w-5" alt="Copy" src="/duplicate.svg" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="mt-10 flex flex-col items-center gap-6 px-16">
          <img className="h-auto w-auto object-contain" alt="Features" src="/4-titr.png" />
          <div className="relative inline-block">
            <img className="h-auto w-auto object-contain" alt="Download" src="/download-2.png" />
            <div className="absolute bottom-4 inset-x-0 flex justify-center items-center gap-3">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="h-auto w-auto object-contain" alt="App Store" src="/13.png" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="h-auto w-auto object-contain" alt="Google Play" src="/14.png" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="h-auto w-auto object-contain" alt="Download" src="/15.png" />
              </a>
            </div>
          </div>
        </section>



        {/* Publisher Signup */}
        <section className="mt-10 px-16">
          <div className="relative flex justify-center overflow-hidden rounded-[20px]">
            <img className="h-auto w-auto object-contain" alt="Publisher" src="/nasheran.png" />
            <div className="absolute inset-0 flex items-center p-8">
              <div className="w-full max-w-[600px] text-right">
                <h2 className="font-['Vazirmatn',Helvetica] text-[36px] font-black leading-normal text-black">
                  با راویتون منتشر کن!
                </h2>
                <p className="mt-2 font-['Vazirmatn',Helvetica] text-sm font-medium leading-6 text-black">
                  کمیک، گرافیک ناول، وب ناول یا کتاب‌هات رو به جامعه ایی برسون که واقعا دنبال خوندنه
                </p>
                <form className="mt-6 grid grid-cols-2 gap-4">
                  {publisherFields.map((field, index) => (
                    <div key={`${field.label}-${index}`} className="relative">
                      <label className="absolute -top-2.5 right-4 z-10 bg-white px-2 text-sm font-normal leading-4 text-[#1a1a1a]">
                        {field.label}
                      </label>
                      <div className="relative">
                        <Input
                          defaultValue={field.defaultValue}
                          className="h-12 rounded-md border-[#1a1a1a] pr-4 text-right text-sm leading-4 text-[#1a1a1a]"
                        />
                        {field.hasIcon ? (
                          <img
                            className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2"
                            alt="Icon"
                            src="/icon-3.svg"
                          />
                        ) : null}
                      </div>
                    </div>
                  ))}
                </form>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <Button className="h-full w-full rounded-md bg-[#FFD300] px-6 py-3 text-sm font-medium text-black hover:bg-[#FFD300]/90">
                    <img className="h-5 w-5 ml-2" alt="Icon" src="/send.svg" />
                    <span>ارسال درخواست</span>
                  </Button>
                  <Button className="h-full w-full rounded-md bg-black px-6 py-3 text-sm font-medium text-white hover:bg-black/90">
                    <img className="h-5 w-5 ml-2" alt="Icon" src="/download-2-icon.svg" />
                    <span>دانلود کاتالوگ ناشران</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

        {/* Sepanta Character Showcase */}
        <section className="bg-black py-12">
          <div className="mx-auto max-w-[1440px] px-16">
            <div className="text-center">
              <h2 className="font-['Vazirmatn',Helvetica] text-[36px] font-black leading-normal text-white">
                سپنتا
              </h2>
              <p className="mt-2 font-['Vazirmatn',Helvetica] text-base font-medium leading-normal text-white">
                سپنتا رو از راویتون دنبال کن
              </p>
            </div>
            <div className="relative mt-8 flex items-end justify-center gap-6">
              <img className="h-[180px] w-[80px] object-cover" alt="Character" src="/mask-group.png" />
              <img className="h-[180px] w-[80px] object-cover" alt="Character" src="/group-12.png" />
              <div className="relative shrink-0 overflow-hidden rounded-[28px] bg-[url(/mask-group-blue.png)] bg-cover bg-center bg-no-repeat">
                <img className="relative z-10 block h-auto w-auto object-contain" alt="iPhone 14" src="/iphone-14.png" />
              </div>
              <img className="h-[180px] w-[80px] object-cover" alt="Character" src="/group-10.png" />
              <img className="h-[180px] w-[80px] object-cover" alt="Character" src="/group-11.png" />
            </div>
            <div className="mt-8 flex items-center justify-center gap-8">
              <Button variant="ghost" size="icon" className="h-[48px] w-[48px] rounded-full bg-[#FFD300] text-black hover:bg-[#FFD300]/90">
                <ChevronRightIcon className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="h-[48px] w-[48px] rounded-full bg-[#FFD300] text-black hover:bg-[#FFD300]/90">
                <ChevronLeftIcon className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <div className="mx-auto max-w-[1440px] px-16">
        <section className="mt-10 px-16">
          <div className="text-center">
            <h2 className="font-['Vazirmatn',Helvetica] text-[36px] font-black leading-normal text-black">
              سوالات پر تکرار
            </h2>
            <p className="mt-2 font-['Vazirmatn',Helvetica] text-base font-medium leading-normal text-black">
              سوالات متداول کاربران
            </p>
          </div>
          <div className="mt-8 grid grid-cols-[1fr_auto] gap-6 items-stretch">
            <div className="grid grid-cols-[331px_659px] gap-4">
              <ToggleGroup
                type="single"
                defaultValue="0"
                orientation="vertical"
                className="flex flex-col gap-2"
              >
                {faqTabs.map((label, index) => (
                  <ToggleGroupItem
                    key={`${label}-${index}`}
                    value={String(index)}
                    className="h-[60px] w-[331px] justify-center rounded-md border border-black bg-white px-3 py-2 text-center text-sm font-medium leading-4 text-[#1a1a1a] data-[state=on]:bg-[#FFD300] data-[state=on]:text-black"
                  >
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <Card className="h-[456px] w-[659px] rounded-xl border-2 border-black bg-white shadow-none">
                <CardContent className="p-6">
                  <p className="font-['Vazirmatn',Helvetica] text-sm font-medium leading-8 text-black">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="flex items-start">
              <img className="h-auto w-[140px] object-contain" alt="FAQ" src="/cd-1.png" />
            </div>
          </div>
        </section>

        {/* Ravitoon Story */}
        <section className="mt-10 px-16 pb-12">
          <div className="text-center">
            <h2 className="font-['Vazirmatn',Helvetica] text-[36px] font-black leading-normal text-black">
              داستان راویتون
            </h2>
            <p className="mt-2 font-['Vazirmatn',Helvetica] text-base font-medium leading-normal text-black">
              راویتون از کجا اومده به کجا میره
            </p>
          </div>
          <div className="mt-8 grid grid-cols-[240px_965px] items-end gap-6">
            <img className="h-auto w-full object-cover" alt="Story illustration" src="/ravi.png" />
            <Card className="h-[401px] rounded-xl border-[4px] border-white bg-black shadow-[0_0_0_3px_#000]">
              <CardContent className="p-6">
                <p className="font-['Vazirmatn',Helvetica] text-sm font-medium leading-8 text-white">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

        {/* Footer */}
        <footer className="bg-black py-8">
          <div className="mx-auto max-w-[1440px] px-16 text-white">
            <div className="flex items-start justify-between">
              <img className="h-[80px] w-auto" alt="Enamad" src="/logo-fa.svg" />
              <img className="h-[80px] w-auto" alt="Ravitoon Logo" src="/logo-en.svg" />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <a href="#" target="_blank" rel="noopener noreferrer"><img className="h-auto w-auto rounded border border-solid border-[#888888] object-contain" alt="App Store" src="/13.png" /></a>
              <a href="#" target="_blank" rel="noopener noreferrer"><img className="h-auto w-auto rounded border border-solid border-[#888888] object-contain" alt="Google Play" src="/14.png" /></a>
              <a href="#" target="_blank" rel="noopener noreferrer"><img className="h-auto w-auto rounded border border-solid border-[#888888] object-contain" alt="Download" src="/15.png" /></a>
            </div>
            <div className="mt-6 flex items-center gap-4">
              {socialIcons.map((icon) => (
                <img key={icon.src} className="h-[24px] w-[24px] object-cover" alt={icon.alt} src={icon.src} />
              ))}
            </div>
            <div className="mt-6 flex items-center justify-end gap-8">
              <div className="flex items-center gap-2">
                <a href="mailto:info@ravitoon.ir" rel="noopener noreferrer" className="text-sm font-medium leading-normal text-white underline">
                  info@ravitoon.ir
                </a>
                <MailIcon className="h-5 w-5" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium leading-normal text-white">۰۹۱۰۹۴۲۰۹۷۱</span>
                <PhoneIcon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-8">
              {footerColumns.map((column) => (
                <section key={column.title} className="text-right">
                  <h3 className="font-['Vazirmatn',Helvetica] text-lg font-black leading-normal text-white">
                    {column.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {column.items.map((item) => (
                      <li key={item} className="font-['Vazirmatn',Helvetica] text-sm font-light leading-normal text-white">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <Separator className="mt-8 bg-white/10" />
            <div className="mt-6 text-center">
              <p className="text-sm font-normal leading-normal text-[#858385]">ساخته شده مطابق قوانین جمهوری اسلامی ایران</p>
              <p className="mt-2 text-sm font-medium leading-normal text-[#858385]">.Ravitoon Inc 2026</p>
            </div>
          </div>
        </footer>
    </main>
  );
}

export default App;
