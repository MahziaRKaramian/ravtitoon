import { Helmet } from "react-helmet-async";
import { MailIcon, PhoneIcon } from "lucide-react";

export default function Contact() {
  return (
    <main className="w-full bg-white" dir="rtl">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col bg-white text-black overflow-x-hidden px-4 md:px-8 lg:px-16 py-12">
        <Helmet>
          <title>تماس با داستین - پشتیبانی و ارتباط</title>
          <meta name="description" content="راه‌های ارتباطی با تیم پشتیبانی داستین" />
        </Helmet>
        <h1 className="text-2xl font-black md:text-3xl lg:text-[48px]">تماس با ما</h1>
        <div className="mt-6 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <MailIcon className="h-6 w-6" />
            <a href="mailto:info@daasteen.com" className="text-sm font-medium underline md:text-base lg:text-lg">info@daasteen.com</a>
          </div>
          <div className="flex items-center gap-3">
            <PhoneIcon className="h-6 w-6" />
            <span className="text-sm font-medium md:text-base lg:text-lg">۰۹۱۰۹۴۲۰۹۷۱</span>
          </div>
        </div>
      </div>
    </main>
  );
}
