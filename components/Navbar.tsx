import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full py-4 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <img src="/logo.svg" alt="مؤسسه دکتر دیدگر" width={190} height={48} />
      </div>
      <div className="flex items-center gap-4">
        <Link href="/about" className="text-sm font-medium">درباره ما</Link>
        <a href="https://wa.me/989124067596" target="_blank" rel="noreferrer" className="px-4 py-2 rounded btn-gradient text-sm font-semibold">چت واتساپ</a>
        <a href="https://t.me/+989124067596" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded text-sm font-medium">تلگرام</a>
      </div>
    </nav>
  );
}
