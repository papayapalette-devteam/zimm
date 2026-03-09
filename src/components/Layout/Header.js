"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Product", href: "#", hasChevron: true },
    { label: "Resources", href: "#", hasChevron: true },
    { label: "Pricing", href: "/pricing" },
    { label: "About Us", href: "/about" },
  ];

  return (
    <header className="w-full px-4 sm:px-6 lg:px-[120px] pt-8 pb-4 relative z-50">
      <nav
        className="flex items-center justify-between bg-white rounded-[50px] px-3 pl-6"
        style={{ boxShadow: "0 10px 0 0 #151402", height: "74px" }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 flex-shrink-0">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/5fcc621392bf54efdcbf2749a627afc6a53e071d?width=62"
            alt="Zime icon"
            className="w-[31px] h-[30px]"
          />

          {/* Logo text svg */}
<svg xmlns="http://www.w3.org/2000/svg" width="70" height="26" viewBox="0 0 70 26" fill="none">
  <path d="M12.2032 18.0736H13.7694L13.4971 24.6525H0.490391V21.6653L10.5008 10.7834H5.59772C2.26093 10.7834 1.95449 10.9968 1.71615 13.4861H0.149902V7.79619H12.8842V10.7834L2.87381 21.6653H8.21948C11.1477 21.6653 11.8627 21.1675 12.2032 18.0736Z" fill="black"/>
  <path d="M18.2719 4.84456C16.978 4.84456 16.0246 3.88439 16.0246 2.49747C16.0246 1.11056 16.978 0.150391 18.2719 0.150391C19.5657 0.150391 20.5191 1.11056 20.5191 2.49747C20.5191 3.88439 19.5657 4.84456 18.2719 4.84456ZM22.2556 24.6525H14.4244V23.5857C16.4332 23.4079 16.8418 22.9456 16.8418 20.9185V12.2059C16.8418 10.1788 16.4332 9.71654 14.4244 9.71654V8.79193L18.8848 7.58282H19.8381V20.9185C19.8381 22.9456 20.2467 23.4079 22.2556 23.5857V24.6525Z" fill="black"/>
  <path d="M46.5425 13.5217V20.5629C46.5425 22.91 46.9171 23.4079 48.8579 23.5857V24.6525H41.3671V23.5857C43.2057 23.4079 43.5462 22.91 43.5462 20.5629V13.6283C43.5462 11.4235 42.5248 10.2144 40.584 10.2144C39.1539 10.2144 38.1665 10.7478 37.0429 11.9569C37.077 12.3481 37.111 12.7749 37.111 13.2016V20.5629C37.111 22.91 37.4855 23.4079 39.3242 23.5857V24.6525H31.9356V23.5857C33.7742 23.4079 34.1147 22.91 34.1147 20.5629V13.5217C34.1147 11.3879 33.1613 10.2144 31.3567 10.2144C29.8926 10.2144 28.8712 10.819 27.6454 12.277V20.9185C27.6454 22.9456 28.054 23.4079 30.0629 23.5857V24.6525H22.2316V23.5857C24.2405 23.4079 24.6491 22.9456 24.6491 20.9185V12.2059C24.6491 10.1788 24.2405 9.71654 22.2316 9.71654V8.79193L26.692 7.58282H27.6454V10.7834H27.6795C28.9393 8.50743 30.4034 7.36945 32.6166 7.36945C34.7957 7.36945 36.2598 8.54299 36.8386 10.7478C38.0984 8.50743 39.5625 7.36945 41.7757 7.36945C44.9763 7.36945 46.5425 9.43204 46.5425 13.5217Z" fill="black"/>
  <path d="M62.8878 14.4107H52.2986C52.2646 14.6952 52.2646 15.0153 52.2646 15.3353C52.2646 19.176 54.2394 21.7009 57.3379 21.7009C59.3468 21.7009 60.9811 20.634 61.6961 18.8915L62.7857 19.2116C62.0707 23.1945 60.198 25.1504 56.6909 25.1504C52.1965 25.1504 49.3704 21.772 49.3704 16.6155C49.3704 11.1034 52.0944 7.36945 56.6909 7.36945C60.7087 7.36945 62.9219 9.92991 62.8878 14.4107ZM56.3164 8.82749C54.4097 8.82749 52.9796 10.25 52.4689 12.8815H59.5511C59.5511 10.4989 58.5977 8.82749 56.3164 8.82749Z" fill="black"/>
  <path d="M66.8686 25.0081C65.5748 25.0081 64.5874 24.0124 64.5874 22.6255C64.5874 21.203 65.5748 20.1717 66.8686 20.1717C68.1625 20.1717 69.1499 21.203 69.1499 22.6255C69.1499 24.0124 68.1625 25.0081 66.8686 25.0081Z" fill="black"/>
  <path d="M12.2032 18.0736H13.7694L13.4971 24.6525H0.490391V21.6653L10.5008 10.7834H5.59772C2.26093 10.7834 1.95449 10.9968 1.71615 13.4861H0.149902V7.79619H12.8842V10.7834L2.87381 21.6653H8.21948C11.1477 21.6653 11.8627 21.1675 12.2032 18.0736Z" stroke="black" strokeWidth="0.3"/>
  <path d="M18.2719 4.84456C16.978 4.84456 16.0246 3.88439 16.0246 2.49747C16.0246 1.11056 16.978 0.150391 18.2719 0.150391C19.5657 0.150391 20.5191 1.11056 20.5191 2.49747C20.5191 3.88439 19.5657 4.84456 18.2719 4.84456ZM22.2556 24.6525H14.4244V23.5857C16.4332 23.4079 16.8418 22.9456 16.8418 20.9185V12.2059C16.8418 10.1788 16.4332 9.71654 14.4244 9.71654V8.79193L18.8848 7.58282H19.8381V20.9185C19.8381 22.9456 20.2467 23.4079 22.2556 23.5857V24.6525Z" stroke="black" strokeWidth="0.3"/>
</svg>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center h-[42px]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-0.5 px-4 py-2 text-[#292226] font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              {item.label}

              {item.hasChevron && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 6C4.75806 6.46875 7.41935 8.125 8 11C8.29032 9.69792 9.59677 6.875 12.5 6"
                    stroke="#292226"
                    strokeWidth="1.3"
                  />
                </svg>
              )}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">

          {/* Login */}
          <Link
            href="/login"
            className="hidden sm:flex items-center justify-center h-5 px-4 border-r border-[#E2E3EC] text-[#292226] font-medium text-base hover:opacity-70"
          >
            Login
          </Link>

          {/* Book demo */}
          <Link
            href="/demo"
            className="flex items-center gap-2 px-[18px] py-[13px] rounded-full bg-[#151402] text-white hover:opacity-90"
          >
            Book a demo
          </Link>

          {/* Mobile menu button */}
          <button
            className="lg:hidden flex flex-col gap-1 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-[#292226] transition-all ${mobileOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#292226] transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#292226] transition-all ${mobileOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button>

        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 bg-white rounded-3xl shadow-lg p-6 flex flex-col gap-4">

          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-left text-[#292226] font-medium text-base py-2 border-b border-gray-100 last:border-0"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/login"
            className="text-[#292226] font-medium text-base text-left py-2"
          >
            Login
          </Link>

        </div>
      )}
    </header>
  );
}