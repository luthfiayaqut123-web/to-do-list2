"use client";

import Link from "next/link";
import Navbar from "../components/navbar";

export default function projects() {
    return (
        <main className="min-h-screen bg-black text-white flex-col items-center justify-center px-6 py-28">
            <Navbar/>
            <h1 className="text-3xl font-bold mb-8">projects</h1>

            <div className="bg-white/10 p-8 rounded-2xl shadoe-lg text-center">
            <h2 className="text-2xl font-semibold mb-5">To-Do List </h2>
            <p className="text-gray-300 mb-6 max-w-md">
                A simple SPA built using next.js and TypeScript to manage your daily tasks.
                </p>
                <Link href="/projects/todo" className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink0-500 rounded-lg font-medium hover:opacity-90 transmition">
                    open project
                </Link>
                </div>
        </main>
    );
}