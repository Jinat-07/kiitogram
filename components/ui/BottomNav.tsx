'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, PlusSquare, User } from 'lucide-react'

export function BottomNav() {
  const pathname = usePathname()

  // লগিন পেজে আমরা নিচের নেভিগেশন বার দেখাব না
  if (pathname === '/login') return null

  return (
    <nav className="fixed bottom-0 w-full bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 z-50">
      <div className="flex justify-around items-center h-14 max-w-xl mx-auto px-4">
        
        {/* Home Button */}
        <Link href="/" className="p-2 transition-transform active:scale-95">
          <Home className={`h-6 w-6 ${pathname === '/' ? 'text-black dark:text-white stroke-[2.5px]' : 'text-zinc-400'}`} />
        </Link>
        
        {/* Create Post Button */}
        <Link href="/create" className="p-2 transition-transform active:scale-95">
          <PlusSquare className={`h-6 w-6 ${pathname === '/create' ? 'text-black dark:text-white stroke-[2.5px]' : 'text-zinc-400'}`} />
        </Link>
        
        {/* Profile Button (এর পেজ আমরা নেক্সট ধাপে বানাব) */}
        <Link href="/profile" className="p-2 transition-transform active:scale-95">
          <User className={`h-6 w-6 ${pathname === '/profile' ? 'text-black dark:text-white stroke-[2.5px]' : 'text-zinc-400'}`} />
        </Link>

      </div>
    </nav>
  )
}