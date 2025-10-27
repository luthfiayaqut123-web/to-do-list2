// components/navbar.tsx
"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full fixed top-0 flex justify-end bg-transparent px-8 py-4 text-white z-50">
            <div className="text-xl font-bold">my app</div>
            <div className="flex gap-6 text-lg font-medium">
                <Link href="/" className="hower:underline px-4">
                aboute me 
                </Link>
                <Link href="/projects" className="hower:underline px-4">
                projeck 
                </Link>
            </div>
        </nav>
    )
}

