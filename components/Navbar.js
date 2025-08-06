// app/components/Navbar.jsx
'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Lake Tana Blog</h1>
        <ul className="flex gap-6 text-base">
          <li><Link href="/" className="hover:text-gray-300">Home</Link></li>
          <li><Link href="/blog" className="hover:text-gray-300">Blog</Link></li>
        </ul>
      </div>
    </nav>
  );
}