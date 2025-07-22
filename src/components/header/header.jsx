import { useState } from 'react'
import { Button } from '../common/button'
import { Link } from 'react-router-dom'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Product', href: '#' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')

  return (
    <header id="header-section" className="relative z-50">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link to="/" className="">
            <span className="sr-only">Your Company</span>
            <img alt="" src="/logo.svg" className="h-[67px]" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md px-4 py-2.5 text-white bg-[#0e2048]"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex lg:gap-6 xl:gap-x-12 bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(255,255,255,0)] px-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setActiveLink(item.name)}
              className={`font-oxanium text-[16px] py-4 uppercase border-t-0 border-x-0
                ${activeLink === item.name
                  ? 'text-[#4BBACE] border border-b-[#4BBACE]'
                  : 'text-white border border-transparent'}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop Right Section */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <div className="flex items-center gap-3 xl:gap-6">
            <Button classes="text-base py-3 px-8 rounded-full" text="Schedule a call" />
            <img src="https://i.pravatar.cc" alt="" className="h-10 w-10 rounded-full object-cover" />
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Overlay */}
      <div
        className={`absolute top-full left-0 w-full bg-[#0e2048] px-6 py-4 transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            onClick={() => {
              setActiveLink(item.name)
              setMobileMenuOpen(false)
            }}
            className={`block uppercase font-oxanium text-[16px] py-3 transition-colors duration-200 border-t-0 border-x-0 border-b last:border-b-0 border-gray-200/30
              ${activeLink === item.name
                ? 'text-[#4BBACE] border border-b-[#4BBACE]'
                : 'text-white border border-transparent'}`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </header>
  )
}
