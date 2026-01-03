'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'

// ✅ Theme + Icons
import { useTheme } from 'next-themes'
import { Sun, Moon, Menu, X } from 'lucide-react'

// ✅ ShadCN UI Components
import { Button } from '@/app/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { setTheme } = useTheme()

 const linkClass = (path: string) =>
    `text-base transition-colors ${
      pathname === path
        ? 'text-black dark:text-white font-medium'
        : 'text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white'
    }`

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full px-4 sm:px-6 lg:px-20 py-3 flex justify-between items-center bg-white dark:bg-gray-900 shadow text-black dark:text-white"
      >
        <div className="flex items-center">
          {/* Mobile menu button */}
          <button
            className="md:hidden mr-4"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link
            href="/"
            className="text-xl sm:text-2xl font-medium transition-colors flex items-center gap-2"
          >
            <Image
              src="/logo.png"
              alt="Logo"
              width={40}
              height={40}
              priority
              className="rounded-lg shadow-2xl sm:ml-0 md:ml-2 lg:ml-2 xl:ml-4"
            />
            <span className="hidden sm:inline">Prerit Nagpal</span>
            <span className="sm:hidden">PN</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center font-medium space-x-4 lg:space-x-6">
          <Link href="/" className={linkClass('/')}>
            Home
          </Link>
          <Link href="/project" className={linkClass('/project')}>
            Projects
          </Link>
          <Link href="/skills" className={linkClass('/skills')}>
            Skills
          </Link>
          <Link href="/experience" className={linkClass('/experience')}>
            Experience
          </Link>
          <Link href="/certificates" className={linkClass('/certificates')}>
            Certificates
          </Link>
          {/* <Link href="/buy" className={linkClass('/buy')}>
            Get Template
          </Link> */}


          {/* Theme Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="focus:outline-none focus:ring-0 border-none shadow-none cursor-pointer"
              >
                <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme('light')}>
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('dark')}>
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('system')}>
                System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Theme Toggle (shown only on mobile) */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="focus:outline-none focus:ring-0 border-none shadow-none cursor-pointer"
              >
                <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme('light')}>
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('dark')}>
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('system')}>
                System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg">
          <div className="px-4 py-2 flex flex-col space-y-3">
            <Link 
              href="/" 
              className={linkClass('/') + ' py-2'}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/project" 
              className={linkClass('/project') + ' py-2'}
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </Link>
            <Link 
              href="/skills" 
              className={linkClass('/skills') + ' py-2'}
              onClick={() => setMobileMenuOpen(false)}
            >
              Skills
            </Link>
            <Link 
              href="/experience" 
              className={linkClass('/experience') + ' py-2'}
              onClick={() => setMobileMenuOpen(false)}
            >
              Experience
            </Link>
            <Link 
              href="/certificates" 
              className={linkClass('/certificates') + ' py-2'}
              onClick={() => setMobileMenuOpen(false)}
            >
              Certificates
            </Link>
          </div>
        </div>
      )}
    </>
  )
}