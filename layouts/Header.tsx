"use client";

import { Button } from "@/components/ui/button";
import { useSearch } from "@/provider/SearchProvider";
import { cn } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const { openModal } = useSearch();

  return <header>
    <div className="main-container inner">
      <Link href="/" className="logo flex items-center gap-3">
        <Image src="/assets/logo.png" alt="CryptoNerve logo" width={45} height={45} />
        <span className="text-xl font-bold bg-clip-text text-transparent 
           bg-gradient-to-r 
           from-purple-700 to-cyan-500 max-sm:hidden">
          CryptoNerve
        </span>
      </Link>

      <nav>
        <Link href="/" className={cn('nav-link', {
          'is-active': pathname === '/',
          'is-home': true
        })}>Home</Link>

        <Link href="/coins" className={cn('nav-link', {
          'is-active': pathname === '/coins'
        })}>All Coins</Link>

        <Button
          className="nav-link text-[16px] bg-transparent hover:bg-transparent! hover:text-gray-300"
          variant='ghost'
          onClick={openModal}
        >Search Coin</Button>
      </nav>
    </div>
  </header >;
};

export default Header;
