import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="مؤسسه دکتر دیدگر — انجام پروژه‌های دانشگاهی" description="پشتیبانی کامل پروژه‌های دانشگاهی: پروپوزال، تحلیل داده، نگارش و ویرایش علمی با تضمین اصالت." slug="/" />
      <Navbar />

      <main className="container mx-auto px-6 flex-1">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h1 className="text-4xl font-extrabold mb-4">مؤسسه دکتر دیدگر</h1>
            <p className="text-lg text-slate-600 mb-6">ما ایده‌ها را به پروژه‌های دانشگاهی دقیق و قابل ارائه تبدیل می‌کنیم — از پروپوزال تا تحویل نهایی و آمادهٔ دفاع یا انتشار.</p>
            <div className="flex gap-4">
              <a href="https://wa.me/989124067596?text=سلام%20امکان%20مرات%20را%20دارم" target="_blank" rel="noreferrer" className="px-5 py-3 rounded btn-gradient font-semibold">مشاوره رایگان</a>
              <a href="/about" className="px-5 py-3 rounded border font-medium">دربارهٔ ما</a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <img src="/hero-illustration.svg" alt="illustration" className="max-w-full h-auto rounded-lg shadow-lg" />
          </div>
        </section>

        <section className="py-8">
          <h2 className="text-2xl font-semibold mb-4">خدمات اصلی</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">پروپوزال و طراحی تحقیق</h3>
              <p className="text-sm text-slate-600">تدوین سؤال پژوهشی، اهداف و روش‌شناسی متناسب با رشته و سطح شما.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">تحلیل داده و مدل‌سازی</h3>
              <p className="text-sm text-slate-600">تحلیل آماری با SPSS, R و Python، پاک‌سازی و مدلسازی داده‌ها.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">نگارش و ویرایش علمی</h3>
              <p className="text-sm text-slate-600">نگارش فصول، مقالات و ویرایش فرمت و ارجاع‌دهی مطابق استانداردهای بین‌المللی.</p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
