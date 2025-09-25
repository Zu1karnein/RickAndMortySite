import Image from "next/image";
import Link from "next/link";

export function HeaderWidget() {
  return (
    <header className="py-2 shadow-md shadow-[#0000001A]">
      <div className="flex flex-row justify-between items-center w-[1200px] mx-auto">
        <a href="https://www.youtube.com/watch?v=OQUZBGWJQwc" target="_blank">
          <Image src="/logo.svg" alt="Logo" width={46} height={49} />
        </a>
        <div className="flex flex-row font-bold text-[18px] text-black ml-5 no-underline outline-none gap-6">
          <Link href="/">Characters</Link>
          <Link href="/locations">Locations</Link>
          <Link href="/episodes">Episodes</Link>
        </div>
      </div>
    </header>
  );
}
