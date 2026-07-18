import { Outlet, Link } from "react-router-dom";

const headerNavItems = [
  { label: "خانه", href: "/" },
  { label: "ناشران", href: "/#publisher" },
  { label: "سپنتا", href: "/#sepanta" },
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];

export default function Layout() {
  return (
    <>
      <nav className="hidden items-center gap-4 md:flex md:gap-4 lg:gap-6 bg-black px-4 md:px-8 lg:px-16 py-2">
        {headerNavItems.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className="font-['Vazirmatn',Helvetica] text-[10px] font-bold leading-none text-white md:text-xs lg:text-sm"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Outlet />
    </>
  );
}
