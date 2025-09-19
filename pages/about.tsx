import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="دربارهٔ مؤسسه دکتر دیدگر" description="پشتیبانی جامع پروژه‌های دانشگاهی و علمی: پروپوزال، تحلیل داده، نگارش و ویرایش با تضمین اصالت." slug="/about" />
      <Navbar />
      <main className="container mx-auto px-6 py-12">
        <section dir="rtl" lang="fa" className="mb-12">
          <h1 className="text-3xl font-bold mb-4">دربارهٔ مؤسسهٔ دکتر دیدگر</h1>
          <p className="text-slate-700 leading-relaxed">
            مؤسسهٔ دکتر دیدگر همراهِ مطمئنِ دانشجویان و پژوهشگران است؛ ما ایده‌ها را به پروژه‌ها و مدارک علمیِ قابل دفاع و دانشگاهی تبدیل می‌کنیم. اگر در گوگل به دنبال «انجام پروژه دانشگاهی»، «انجام پروژه دانشجویی» یا «پشتیبانی پروژه‌های علمی" هستید، اینجا تیمی از پژوهشگران، تحلیل‌گران داده و ویراستاران علمی را یافته‌اید که هر مرحلهٔ پروژه — از طراحی سؤال پژوهشی تا تحویل نهایی — را با دقت و شفافیت پوشش می‌دهد.
          </p>

          <h2 className="mt-6 text-2xl font-semibold">خدمات کلیدی</h2>
          <ul className="list-disc mt-3 ml-6 text-slate-700">
            <li>طراحی پروپوزال و تعیین سؤال پژوهشی؛</li>
            <li>مشاورهٔ روش‌شناسی (کمی، کیفی، مختلط)؛</li>
            <li>گردآوری، پاک‌سازی و آماده‌سازی داده؛</li>
            <li>تحلیل آماری و مدل‌سازی (SPSS, R, Python, Stata, MATLAB)؛</li>
            <li>پیاده‌سازی پروژه‌های برنامه‌نویسی و شبیه‌سازی؛</li>
            <li>نگارش فصول، گزارش نهایی و مقالات؛</li>
            <li>ویرایش علمی و گزارش بررسی اصالت (Plagiarism Check).</li>
          </ul>

          <p className="mt-6 text-slate-700">برای دریافت برنامهٔ کاری و پیش‌فاکتورِ شفاف، موضوع و مهلت را ارسال کنید — ظرف ۲۴ ساعت یک برنامهٔ عملی و جدول زمان‌بندی دریافت خواهید کرد.</p>
        </section>

        <section dir="rtl" lang="ar" className="mb-12">
          <h1 className="text-2xl font-bold mb-4">من نحن — مؤسسه دکتر دیدگر</h1>
          <p className="text-slate-700 leading-relaxed">
            في مؤسسه دکتر دیدگر نرافق الطلبة والباحثين لتحويل الأفكار إلى أعمال أكاديمية متقنة ومُعتمدة. نقدم خدمات متكاملة: إعداد المقترح، منهجية البحث، جمع البيانات، التحليل والإعداد النهائي مع ضمان الأصالة وسرية المعلومات.
          </p>
          <p className="mt-4 text-slate-700">اطلب استشارة مجانية الآن وسنرسل لك خطة عمل مفصّلة ومقترح تسعير.</p>
        </section>

        <section lang="en" className="mb-12">
          <h1 className="text-2xl font-bold mb-4">About مؤسسه دکتر دیدگر</h1>
          <p className="text-slate-700 leading-relaxed">
            مؤسسه دکتر دیدگر helps students and researchers convert ideas into rigorous, university-ready deliverables. Our end-to-end services include proposal drafting, research design, data collection, statistical analysis, coding and final manuscript preparation. We deliver transparent, ethically sound and academically defensible work.
          </p>
          <p className="mt-4 text-slate-700">Send your topic and deadline to receive a practical project roadmap and fixed quote within 24 hours.</p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
