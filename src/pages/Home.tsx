import { useState, useRef } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MailIcon,
  PhoneIcon,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Separator } from "../components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { Helmet } from "react-helmet-async";

const navItems = [
  { label: "خانه", href: "#" },
  { label: "ناشران", href: "#publisher" },
  { label: "سپنتا", href: "#sepanta" },
  { label: "درباره ما", href: "#footer" },
];

const storeBadgesHero = [
  { src: "/13.png", alt: "App Store", href: "#" },
  { src: "/14.png", alt: "Google Play", href: "https://cafebazaar.ir/app/net.dadehgostar.ravitoon" },
  { src: "/15.png", alt: "Myket", href: "https://myket.ir/app/net.dadehgostar.ravitoon" },
];

const publisherFields = [
  { label: "نام و نام خانوادگی", defaultValue: "مثال:علی محمدی", hasIcon: false },
  { label: "نام نشر / نام شرکت", defaultValue: "مثال:نشر نوین داستان", hasIcon: false },
  { label: "شماره تماس", defaultValue: "مثال:*********۰۹", hasIcon: false },
  { label: "صفحه انتشار آثار", defaultValue: "", hasIcon: true, isSocial: true },
];

const sepantaCharacters = [
  { src: "/aabi.png", alt: "آبی", bg: "/aabi back.png" },
  { src: "/banafsh.png", alt: "بنفش", bg: "/banafsh back.png" },
  { src: "/ghermez.png", alt: "قرمز", bg: "/ghermez back.png" },
  { src: "/fakhrizadeh.png", alt: "فخری‌زاده", bg: "/fakhrizadeh back.png" },
  { src: "/sabz.png", alt: "سبز", bg: "/sabz back.png" },
];

const socialPlatforms = [
  { value: "x", label: "ایکس", icon: "/x.svg" },
  { value: "instagram", label: "اینستاگرام", icon: "/instagram.svg" },
  { value: "telegram", label: "تلگرام", icon: "/telegram.svg" },
  { value: "bale", label: "بله", icon: "/bale.svg" },
  { value: "eita", label: "ایتا", icon: "/duplicate.svg" },
];

const faqTabs = [
  "راویتون چیست؟",
  "استفاده از راویتون رایگان است؟",
  "چطور اثرم را منتشر کنم؟",
  "اطلاعات من امن است؟",
  "چطور با پشتیبانی ارتباط بگیرم؟",
  "چرا راویتون را انتخاب کنم؟",
];

const faqContent = [
  "راویتون یک پلتفرم هوشمند برای مطالعه، کشف و انتشار داستان، کمیک، رمان تصویری و کتاب‌های تعاملی است. اینجا هم می‌توانید از خواندن آثار لذت ببرید و هم محتوای خودتان را با دیگران به اشتراک بگذارید.",
  "بله. ثبت‌نام و استفاده از بسیاری از امکانات راویتون رایگان است. برخی آثار و قابلیت‌های ویژه از طریق خرید یا کیف پول رویا در دسترس قرار می‌گیرند.",
  "اگر نویسنده، تصویرگر یا ناشر هستید، می‌توانید پس از ایجاد حساب کاربری، آثار خود را برای انتشار در راویتون ثبت کنید و آن‌ها را در اختیار هزاران مخاطب قرار دهید.",
  "حفظ امنیت و حریم خصوصی کاربران یکی از اولویت‌های اصلی راویتون است. اطلاعات حساب شما با استفاده از استانداردهای امنیتی مناسب محافظت می‌شود و بدون اجازه در اختیار شخص دیگری قرار نخواهد گرفت.",
  "در صورت بروز هرگونه مشکل یا داشتن سؤال، می‌توانید از طریق بخش پشتیبانی داخل راویتون با تیم ما در ارتباط باشید. تلاش می‌کنیم در کوتاه‌ترین زمان ممکن پاسخگوی شما باشیم.",
  "راویتون فقط یک اپلیکیشن کتاب‌خوان نیست. با ترکیب محتوای متنوع، امکانات انتشار آثار، پیشنهادهای هوشمند و قابلیت‌های مبتنی بر هوش مصنوعی، تجربه‌ای تعاملی و متفاوت از دنیای داستان و مطالعه را ارائه می‌دهد.",
];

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

export default function Home() {
  const [faqValue, setFaqValue] = useState("0");
  const [socialPlatform, setSocialPlatform] = useState("");
  const [socialUsername, setSocialUsername] = useState("");
  const [activeCharacter, setActiveCharacter] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [publisherFieldsValues, setPublisherFieldsValues] = useState<Record<string, string>>({});
  const slideDir = useRef<"right" | "left">("right");
  return (
    <>
      <Helmet>
        <title>راویتون - پلتفرم انتشار و خواندن داستان، کمیک و گرافیک ناول</title>
        <meta name="description" content="راویتون پلتفرمی برای انتشار و خواندن داستان، کمیک، گرافیک ناول و وب‌ناول. جامعه‌ای از نویسندگان و خوانندگان فارسی‌زبان." />
      </Helmet>
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black overflow-x-hidden">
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
              <img className="h-3.5 w-3.5 mr-1 md:h-4 md:w-4 lg:h-5 lg:w-5 lg:mr-2" alt="Download Ravitoon" src="/download-1.svg" />
            </Button>
          </div>

          {/* Hero */}
          <section className="relative -mt-[18px] flex flex-col items-center gap-3 md:-mt-[2px] md:flex-row md:items-center md:justify-between md:gap-6 lg:mt-[46px] lg:gap-8">
            <div className="relative z-10 w-full shrink-0 max-w-full md:max-w-[400px] lg:max-w-[600px] md:-mt-[50px] overflow-x-hidden order-2 md:order-1">
              <h1 className="text-right font-['Vazirmatn',Helvetica] text-[22px] font-black leading-[1.2] text-black md:text-[46px] lg:text-[58px]">
                راویتون؛ شبکه اجتماعی محتوایی
              </h1>
              <div className="mt-4 flex justify-end w-full md:mt-6">
                <div className="flex shrink-0 items-center gap-2 md:gap-3 md:translate-x-[94px] scale-[0.9] max-md:w-full max-md:justify-between">
                  {storeBadgesHero.map((badge) => (
                      <a key={badge.src} href={badge.href || "#"} target="_blank" rel="noopener noreferrer" className="max-md:flex-1">
                      <img
                        className="h-12 w-auto shrink-0 rounded object-contain md:h-8 lg:h-auto max-md:w-full"
                        alt={badge.alt}
                        src={badge.src}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative w-full shrink-0 md:w-[516px] lg:w-[946px] md:top-[-85px] md:translate-x-[200px] order-1 md:order-2">
              <img
                className="relative h-auto w-full object-contain"
                alt="Hero illustration"
                src="/png-for-picture-1.png"
              />
            </div>
          </section>
        </header>

        {/* Feature Cards */}
        <section className="mt-6 flex flex-col items-center gap-4 px-4 md:mt-8 md:gap-5 md:px-8 lg:mt-10 lg:gap-6 lg:px-16">
          <img className="h-auto w-full max-w-full object-contain md:w-auto" alt="Features" src="/4-titr.png" />
          <div className="relative inline-block w-full max-w-full md:w-auto">
            <img className="h-auto w-full max-w-full object-contain md:w-auto hidden md:block" alt="Download" src="/download-2.png" />
            <img className="h-auto w-full max-w-full object-contain md:w-auto md:hidden" alt="Download for mobile" src="/app download for mobile.png" />
            <div className="md:hidden absolute bottom-[58px] left-1/2 -translate-x-1/2 -translate-y-[170px] flex items-center gap-2 z-[100] scale-[1.6]">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="w-auto h-auto object-contain" alt="App Store" src="/13.png" />
              </a>
              <a href="https://cafebazaar.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer">
                <img className="w-auto h-auto object-contain" alt="Google Play" src="/14.png" />
              </a>
              <a href="https://myket.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer">
                <img className="w-auto h-auto object-contain" alt="Myket" src="/15.png" />
              </a>
            </div>
            <div className="hidden md:flex absolute bottom-[82px] right-[220px] items-center gap-3 z-[100] scale-[2.04]">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img className="h-6 w-auto object-contain" alt="App Store" src="/13.png" />
              </a>
              <a href="https://cafebazaar.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer">
                <img className="h-6 w-auto object-contain" alt="Google Play" src="/14.png" />
              </a>
              <a href="https://myket.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer">
                <img className="h-6 w-auto object-contain" alt="Myket" src="/15.png" />
              </a>
            </div>
          </div>
        </section>

        {/* Publisher Signup */}
        <section id="publisher" className="mt-6 px-4 md:mt-8 md:px-8 lg:mt-10 lg:px-16">
          <div className="relative flex justify-center overflow-hidden rounded-[20px]">
            <img className="h-auto w-full max-w-full object-contain md:w-auto hidden md:block" alt="Publisher" src="/nasheran.png" />
            <img className="h-auto w-full max-w-full object-contain md:w-auto md:hidden" alt="Publisher for mobile" src="/b1.png" />
            <div className="absolute inset-0 flex items-center p-4 md:p-6 lg:p-8">
              <div className="w-full text-right md:max-w-[550px] lg:max-w-[700px] max-md:mr-0 md:mr-[30px] max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
                <div className="max-md:-translate-y-[30px] md:-translate-y-[20px]">
                <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-black md:text-2xl lg:text-[36px]">
                  با راویتون منتشر کن!
                </h2>
                <p className="mt-1 font-['Vazirmatn',Helvetica] text-[10px] font-medium leading-5 text-black md:text-xs md:leading-6 lg:text-sm lg:leading-6">
                  کمیک، گرافیک ناول، وب ناول یا کتاب‌هات رو به جامعه ایی برسون که واقعا دنبال خوندنه
                </p>
                </div>
                <form className="mt-4 grid grid-cols-1 gap-3 md:mt-5 md:grid-cols-2 md:gap-3 lg:mt-6 lg:gap-4 max-md:w-full max-md:gap-4">
                  {publisherFields.map((field, index) => {
                    if (field.isSocial) {
                      const selectedSocial = socialPlatforms.find((p) => p.value === socialPlatform);
                      return (
                        <div key={`${field.label}-${index}`} className="relative">
                          <label className="absolute -top-2 right-3 z-10 bg-white px-1 text-[10px] font-normal leading-4 text-[#1a1a1a] md:-top-2.5 md:right-4 md:px-2 md:text-xs lg:text-sm">
                            {field.label}
                          </label>
                          {!selectedSocial ? (
                            <div className="relative">
                              <select
                                value=""
                                onChange={(e) => { if (e.target.value) setSocialPlatform(e.target.value); }}
                                className="h-10 w-full appearance-none rounded-md border border-[#1a1a1a] bg-white pl-8 pr-3 text-right text-[10px] leading-4 text-[#1a1a1a] md:h-11 md:pr-4 md:text-xs lg:h-12 lg:text-sm"
                              >
                                <option value="" disabled>انتخاب پلتفرم</option>
                                {socialPlatforms.map((p) => (
                                  <option key={p.value} value={p.value}>{p.label}</option>
                                ))}
                              </select>
                              <img
                                className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 md:left-3 md:h-4 md:w-4"
                                alt="Arrow"
                                src="/arow.svg"
                              />
                            </div>
                          ) : (
                            <div className="relative">
                              <Input
                                value={socialUsername}
                                onChange={(e) => setSocialUsername(e.target.value)}
                                placeholder={`یوزرنیم ${selectedSocial.label} را وارد کنید`}
                                className="h-10 w-full rounded-md border-[#1a1a1a] bg-white pr-8 text-right text-[10px] leading-4 text-[#1a1a1a] md:h-11 md:pr-10 md:text-xs lg:h-12 lg:text-sm"
                              />
                              <img
                                className="absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 md:right-3 md:h-5 md:w-5"
                                alt={selectedSocial.label}
                                src={selectedSocial.icon}
                              />
                              <button
                                type="button"
                                onClick={() => { setSocialPlatform(""); setSocialUsername(""); }}
                                className="absolute left-2 top-1/2 flex -translate-y-1/2 items-center justify-center md:left-3"
                              >
                                <span className="text-sm leading-none text-gray-400 hover:text-gray-600 md:text-base">✕</span>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    }
                    return (
                      <div key={`${field.label}-${index}`} className="relative">
                        <label className="absolute -top-2 right-3 z-10 bg-white px-1 text-[10px] font-normal leading-4 text-[#1a1a1a] md:-top-2.5 md:right-4 md:px-2 md:text-xs lg:text-sm">
                          {field.label}
                        </label>
                        <div className="relative">
                          <Input
                            value={publisherFieldsValues[field.label] ?? ""}
                            onChange={(e) => setPublisherFieldsValues((prev) => ({ ...prev, [field.label]: e.target.value }))}
                            placeholder={field.defaultValue}
                            className="h-10 rounded-md border-[#1a1a1a] bg-white pr-3 text-right text-[10px] leading-4 text-[#1a1a1a] md:h-11 md:pr-4 md:text-xs lg:h-12 lg:text-sm"
                          />
                        </div>
                      </div>
                    );
                  })}
                </form>
                <div className="mt-4 grid grid-cols-1 gap-3 md:mt-5 md:grid-cols-2 md:gap-3 lg:mt-6 lg:gap-4 max-md:w-full max-md:mt-8">
                  <Button className="h-full w-full rounded-md bg-[#FFD300] px-4 py-2 text-[10px] font-medium text-black hover:bg-[#FFD300]/90 md:px-5 md:py-2 md:text-xs lg:px-6 lg:py-3 lg:text-sm">
                    <img className="h-4 w-4 ml-1 md:h-5 md:w-5 md:ml-2" alt="Send request" src="/send.svg" />
                    <span>ارسال درخواست</span>
                  </Button>
                  <Button className="h-full w-full rounded-md bg-black px-4 py-2 text-[10px] font-medium text-white hover:bg-black/90 md:px-5 md:py-2 md:text-xs lg:px-6 lg:py-3 lg:text-sm">
                    <img className="h-4 w-4 ml-1 md:h-5 md:w-5 md:ml-2" alt="Download catalog" src="/download-2-icon.svg" />
                    <span>دانلود کاتالوگ ناشران</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>


      {/* Sepanta Character Showcase */}
      <section id="sepanta" className="bg-black pt-32 pb-8 md:pt-40 md:pb-10 lg:pt-52 lg:pb-12 overflow-x-hidden">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
            <div className="flex flex-col items-center gap-6 md:gap-8 lg:gap-10 max-md:-translate-y-[50px]">
            <div className="text-center space-y-1 max-md:-translate-y-[10px]">
              <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-white md:text-2xl lg:text-[36px]">
                سپنتا
              </h2>
              <p className="font-['Vazirmatn',Helvetica] text-xs font-medium leading-normal text-white md:text-sm lg:text-base">
                سپنتا رو از راویتون دنبال کن
              </p>
            </div>
            <div className="flex w-full items-center justify-center gap-5 md:gap-6 lg:gap-8">
              <div className="flex flex-1 items-center justify-end gap-3 md:gap-4 lg:gap-5 min-w-0">
                {sepantaCharacters.slice(activeCharacter + 1).map((char) => (
                  <img
                    key={char.src}
                    className="h-[240px] w-auto object-contain opacity-40 md:h-[312px] lg:h-[384px]"
                    alt={char.alt}
                    src={char.src}
                  />
                ))}
              </div>
              <div className="relative flex items-center justify-center">
                <img className="relative z-0" alt={sepantaCharacters[activeCharacter].alt} src={sepantaCharacters[activeCharacter].bg} />
                <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                  <img
                    key={animKey}
                    className={`h-auto w-auto scale-[2.25] ${slideDir.current === "right" ? "anim-right" : "anim-left"}`}
                    alt={sepantaCharacters[activeCharacter].alt}
                    src={sepantaCharacters[activeCharacter].src}
                  />
                </div>
              </div>
              <div className="flex flex-1 items-center justify-start gap-3 md:gap-4 lg:gap-5 min-w-0">
                {sepantaCharacters.slice(0, activeCharacter).map((char) => (
                  <img
                    key={char.src}
                    className="h-[240px] w-auto object-contain opacity-40 md:h-[312px] lg:h-[384px]"
                    alt={char.alt}
                    src={char.src}
                  />
                ))}
              </div>
            </div>
            </div>
            <div className="flex items-center justify-center gap-2 md:gap-3 lg:gap-4 max-md:mt-12 mt-16 md:mt-20 lg:mt-24">
              <Button
                variant="ghost"
                size="icon"
                disabled={activeCharacter === sepantaCharacters.length - 1}
                onClick={() => { slideDir.current = "right"; setActiveCharacter((prev) => prev + 1); setAnimKey((prev) => prev + 1); }}
                className="h-8 w-8 rounded-full bg-[#FFD300] text-black hover:bg-[#FFD300]/90 disabled:bg-gray-300 disabled:opacity-50 md:h-10 md:w-10 lg:h-[48px] lg:w-[48px]"
              >
                <ChevronRightIcon className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                disabled={activeCharacter === 0}
                onClick={() => { slideDir.current = "left"; setActiveCharacter((prev) => prev - 1); setAnimKey((prev) => prev + 1); }}
                className="h-8 w-8 rounded-full bg-[#FFD300] text-black hover:bg-[#FFD300]/90 disabled:bg-gray-300 disabled:opacity-50 md:h-10 md:w-10 lg:h-[48px] lg:w-[48px]"
              >
                <ChevronLeftIcon className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />
              </Button>
            </div>
        </div>
      </section>

      {/* FAQ */}
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
        <section className="mt-8 lg:mt-[160px]">
          <div className="text-center">
            <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-black md:text-2xl lg:text-[36px]">
              سوالات پر تکرار
            </h2>
            <p className="mt-[6px] font-['Vazirmatn',Helvetica] text-xs font-medium leading-normal text-black md:text-sm lg:text-base">
              سوالات متداول کاربران
            </p>
          </div>
          <div className="mt-6 flex flex-col items-center gap-6 md:mt-8 md:grid md:grid-cols-[1fr_auto] md:gap-6 lg:items-stretch">
            <div className="flex w-full flex-col items-center gap-4 md:grid md:items-start md:grid-cols-[331px_1fr] md:gap-4 lg:grid-cols-[331px_630px]">
              {/* Mobile accordion */}
              <div className="w-full md:hidden flex flex-col gap-2">
                {faqTabs.map((label, index) => (
                  <div key={`faq-${index}`} className="overflow-hidden rounded-xl border-2 border-black">
                    <button
                      onClick={() => setFaqValue(String(index))}
                      className={`w-full h-10 px-3 py-2 text-center text-[12px] font-bold leading-4 transition-colors ${
                        faqValue === String(index) ? "bg-[#FFD300] text-black" : "bg-white text-[#1a1a1a]"
                      }`}
                    >
                      {label}
                    </button>
                    {faqValue === String(index) && (
                      <div className="border-t-2 border-black bg-white p-4">
                        <p className="text-[14px] font-medium leading-6 text-black text-center">
                          {faqContent[index]}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {/* Desktop ToggleGroup */}
              <ToggleGroup
                type="single"
                value={faqValue}
                onValueChange={(v) => v && setFaqValue(v)}
                orientation="vertical"
                className="hidden md:flex md:w-auto md:flex-col md:-translate-x-[25px]"
              >
                {faqTabs.map((label, index) => (
                  <ToggleGroupItem
                    key={`${label}-${index}`}
                    value={String(index)}
                    className="h-10 w-auto justify-center rounded-md border-2 border-black bg-white px-3 py-2 text-center text-[12px] font-bold leading-4 text-[#1a1a1a] data-[state=on]:bg-[#FFD300] data-[state=on]:text-black md:h-[60px] md:w-[331px] md:text-[16px]"
                  >
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              {/* Desktop Card */}
              <Card className="hidden md:block w-full rounded-xl border-2 border-black bg-white shadow-none md:w-auto lg:w-[600px] lg:mr-[30px]">
                <CardContent className="p-4 md:p-5 lg:p-6">
                  <p className="font-['Vazirmatn',Helvetica] text-[16px] font-bold leading-6 text-black md:text-[18px] md:leading-7 lg:text-[20px] lg:leading-8">
                    {faqContent[Number(faqValue)]}
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="hidden md:flex items-start justify-center md:justify-start -mt-[100px]">
              <img className="h-auto w-[160px] object-contain md:w-[200px] lg:w-[280px]" alt="FAQ" src="/cd-1.png" />
            </div>
          </div>
        </section>

        {/* Ravitoon Story */}
        <section className="mt-8 pb-8 md:mt-10 md:pb-10 lg:pb-12">
          <div className="text-center ml-[5px] md:mr-[395px]">
            <div className="translate-y-0 md:translate-y-[140px]">
              <h2 className="font-['Vazirmatn',Helvetica] text-xl font-black leading-normal text-black md:text-2xl lg:text-[36px]">
              داستان راویتون
            </h2>
            <p className="mt-[5px] font-['Vazirmatn',Helvetica] text-xs font-medium leading-normal text-black md:text-sm lg:text-base">
              راویتون از کجا اومده به کجا میره
            </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col items-center gap-4 md:mt-8 md:grid md:grid-cols-[345px_1fr] md:gap-5 lg:grid-cols-[483px_855px] lg:gap-6 lg:items-end">
            <img className="hidden md:block h-auto w-[276px] object-contain md:w-[345px] lg:w-[483px] lg:relative lg:top-[-70px]" alt="Story illustration" src="/ravi.png" />
            <Card className="relative w-full rounded-xl border-[3px] border-white bg-black shadow-[0_0_0_2px_#000] md:border-[3px] lg:top-[-120px] lg:left-[70px] lg:border-[4px] lg:shadow-[0_0_0_3px_#000]">
              <CardContent className="p-4 md:p-5 lg:p-6">
                <p className="font-['Vazirmatn',Helvetica] text-[12px] font-bold leading-6 text-white text-center md:text-[14px] md:leading-7 lg:text-[16px] lg:leading-8">
                  همه‌چیز با یک سؤال ساده شروع شد؛ چرا خواندن داستان‌های جذاب باید سخت، پراکنده و محدود باشد؟
                </p>
                <p className="font-['Vazirmatn',Helvetica] text-[12px] font-bold leading-6 text-white text-center md:text-[14px] md:leading-7 lg:text-[16px] lg:leading-8 mt-4">
                  ما راویتون را ساختیم تا هر کسی بتواند به دنیایی از داستان‌ها، کمیک‌ها، رمان‌های تصویری و کتاب‌های تعاملی دسترسی داشته باشد؛ جایی که کشف آثار جدید، مطالعه و حتی انتشار داستان، ساده و لذت‌بخش باشد.
                </p>
                <p className="font-['Vazirmatn',Helvetica] text-[12px] font-bold leading-6 text-white text-center md:text-[14px] md:leading-7 lg:text-[16px] lg:leading-8 mt-4">
                  امروز راویتون فقط یک کتاب‌خوان نیست؛ جامعه‌ای از خوانندگان، نویسندگان، تصویرگران و ناشرانی است که کنار هم آینده‌ی روایت را می‌سازند. ما باور داریم هر داستانی ارزش شنیده شدن دارد و فناوری، به‌ویژه هوش مصنوعی، می‌تواند این مسیر را سریع‌تر، هوشمندتر و جذاب‌تر کند.
                </p>
                <p className="font-['Vazirmatn',Helvetica] text-[12px] font-bold leading-6 text-white text-center md:text-[14px] md:leading-7 lg:text-[16px] lg:leading-8 mt-4">
                  راویتون؛ جایی که هر روایت، زندگی تازه‌ای پیدا می‌کند.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer id="footer" className="bg-black py-8 md:py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-4 text-white md:px-8 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between max-md:items-center">
            <div className="hidden md:flex items-center gap-4">
              <img className="h-10 w-auto md:h-14 lg:h-[80px]" alt="Enamad" src="/logo-fa.svg" />
              <a referrerPolicy="origin" target="_blank" href="https://trustseal.enamad.ir/?id=724019&Code=UAVCoEDo85aZ0M7jYaKxEwzW2u8EAYoU"><img referrerPolicy="origin" className="h-10 w-auto md:h-14 lg:h-[80px]" alt="Enamad Seal" src="https://trustseal.enamad.ir/logo.aspx?id=724019&Code=UAVCoEDo85aZ0M7jYaKxEwzW2u8EAYoU" /></a>
            </div>
            <img className="h-16 w-auto md:h-[73px] lg:h-[104px] -translate-y-[30px] max-md:-translate-y-[30px]" alt="Ravitoon Logo" src="/logo-en.svg" />
          </div>
          <div className="mt-4 max-md:flex max-md:flex-row max-md:items-center max-md:justify-center max-md:gap-2 md:inline-flex md:flex-col md:items-center md:gap-1 md:mt-4 md:gap-1.5 md:-translate-x-[1050px] max-md:-translate-y-[35px] md:-translate-y-[20px]">
            <a href="#" target="_blank" rel="noopener noreferrer"><img className="max-md:h-7 md:h-5 w-auto rounded border border-solid border-[#888888] object-contain md:h-6 lg:h-auto" alt="App Store" src="/13.png" /></a>
            <div className="flex items-center gap-2 md:gap-3">
              <a href="https://cafebazaar.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer"><img className="max-md:h-7 md:h-5 w-auto rounded border border-solid border-[#888888] object-contain md:h-6 lg:h-auto" alt="Google Play" src="/14.png" /></a>
              <a href="https://myket.ir/app/net.dadehgostar.ravitoon" target="_blank" rel="noopener noreferrer"><img className="max-md:h-7 md:h-5 w-auto rounded border border-solid border-[#888888] object-contain md:h-6 lg:h-auto" alt="Myket" src="/15.png" /></a>
            </div>
          </div>
          <div className="mt-4 flex items-center max-md:justify-center justify-start gap-3 md:gap-4 lg:gap-5 max-md:-translate-y-[15px] md:-translate-x-[1090px]">
            {socialIcons.map((icon) => (
              <img key={icon.src} className="h-6 w-6 object-cover md:h-7 md:w-7 lg:h-8 lg:w-8" alt={icon.alt} src={icon.src} />
            ))}
          </div>
          <div className="mt-10 flex flex-row items-center max-md:justify-center justify-start gap-4 md:gap-4 max-md:-translate-y-[20px] md:-translate-x-[1065px]">
            <div className="flex items-center gap-2">
              <a href="mailto:info@ravitoon.ir" rel="noopener noreferrer" className="text-sm font-medium leading-normal text-white underline md:text-base lg:text-lg">
                info@ravitoon.ir
              </a>
              <MailIcon className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium leading-normal text-white md:text-base lg:text-lg">۰۹۱۰۹۴۲۰۹۷۱</span>
              <PhoneIcon className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7" />
            </div>
          </div>
          <div className="hidden md:flex -mt-[200px] flex-col md:-mt-[200px] md:flex-row md:gap-[150px]">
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
          <div className="max-md:flex max-md:items-center max-md:justify-center max-md:gap-4 md:hidden">
            <img className="h-10 w-auto max-md:hidden" alt="Enamad" src="/logo-fa.svg" />
            <a referrerPolicy="origin" target="_blank" href="https://trustseal.enamad.ir/?id=724019&Code=UAVCoEDo85aZ0M7jYaKxEwzW2u8EAYoU"><img referrerPolicy="origin" className="h-10 w-auto" alt="Enamad Seal" src="https://trustseal.enamad.ir/logo.aspx?id=724019&Code=UAVCoEDo85aZ0M7jYaKxEwzW2u8EAYoU" /></a>
          </div>
          <Separator className="mt-6 bg-white/10 md:mt-7 lg:mt-8" />
          <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between md:mt-10 lg:mt-12 max-md:items-center max-md:gap-2">
            <p className="text-[10px] font-medium leading-relaxed text-white md:text-xs lg:text-sm max-md:text-center">
              تهران، ایوانک، خیابان گل افشان جنوبی، کوچه قائم، پلاک ۴، مجتمع تجاری و مسکونی گل افشان، طبقه ۳، واحد ۴۰۱ | ۰۲۱-۴۴۲۳۱۷۹۷
            </p>
            <p className="text-[10px] font-normal leading-normal text-[#858385] md:text-xs lg:text-sm max-md:text-center">ساخته شده مطابق قوانین جمهوری اسلامی ایران | .Ravitoon Inc 2026</p>
          </div>
        </div>
      </footer>
    </>
  );
}
