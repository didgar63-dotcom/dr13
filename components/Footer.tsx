import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t pt-6 pb-12">
      <div className="container mx-auto px-6 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© {new Date().getFullYear()} مؤسسه دکتر دیدگر — همهٔ حقوق محفوظ است.</div>
        <div className="flex items-center gap-4">
          <a href="tel:+989124067596" className="font-medium">09124067596</a>
          <a target="_blank" rel="noreferrer" href="https://wa.me/989124067596">واتساپ</a>
          <a target="_blank" rel="noreferrer" href="https://t.me/+989124067596">تلگرام</a>
        </div>
      </div>
    </footer>
  );
}
