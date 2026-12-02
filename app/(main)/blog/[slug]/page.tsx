import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS, postBySlug } from '@/lib/data';
import { toFa } from '@/lib/format';
import { ChevronLeft, Clock, Mail, Share, Star } from '@/components/Icons';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function SinglePost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug(slug) ?? POSTS[0];
  if (!post) notFound();

  const related = POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  const toc = [
    'چرا لایه‌بندی مهم است؟',
    'لایه اول: پایه‌ی نازک',
    'لایه دوم: گرمای اضافه',
    'لایه سوم: رویه و استایل',
    'رنگ‌ها را چطور ترکیب کنیم؟',
    'اشتباهات رایج در لایه‌بندی',
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-12">
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-[10px] text-gray-400">
        <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
        <ChevronLeft className="h-3 w-3" />
        <Link href="/blog" className="hover:text-[#e06d69]">وبلاگ</Link>
        <ChevronLeft className="h-3 w-3" />
        <span className="text-gray-600">{post.category}</span>
        <ChevronLeft className="h-3 w-3" />
        <span className="line-clamp-1 text-gray-600">{post.title}</span>
      </nav>

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[10px] font-bold text-[#e06d69]">
            {post.category}
          </span>

          <h1 className="mt-3 text-xl font-black leading-[1.6] text-gray-800 md:text-2xl md:leading-[1.5]">{post.title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] text-gray-400">
            <span>{post.date}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {toFa(post.readTime)} دقیقه مطالعه
            </span>
            <span>{toFa(post.views)} بازدید</span>
          </div>

          <p className="mt-4 rounded-2xl border-r-4 border-[#e06d69] bg-white px-4 py-3 text-[12px] leading-8 text-gray-600">
            {post.excerpt}
          </p>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-gray-100 bg-white px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-white"
                style={{ background: post.avatarTone }}
              >
                {post.initial}
              </span>
              <div>
                <p className="text-[11px] font-bold text-gray-800">{post.author}</p>
                <p className="text-[9px] text-gray-400">سردبیر بخش {post.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-lg bg-[#f1f1f4] px-3 py-1.5 text-[10px] font-bold text-gray-600">ذخیره</button>
              <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f1f1f4] text-gray-500" aria-label="اشتراک‌گذاری">
                <Share className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <img src={post.img} alt={post.title} className="mt-4 h-64 w-full rounded-2xl object-cover md:h-96" />

          <div className="mt-5 space-y-4 text-[12px] leading-8 text-gray-600">
            <p>
              پاییز فصل لایه‌بندی است؛ وقتی صبح هوا خنک است، ظهر گرم می‌شود و شب دوباره سرد. کسانی که فقط یک لباس ضخیم
              می‌پوشند، در طول روز یا گرمشان می‌شود یا سردشان. راه‌حل، لایه‌بندی هوشمند است: چند قطعه نازک به‌جای یک قطعه
              ضخیم.
            </p>
            <h2 className="!mt-7 text-[14px] font-extrabold text-gray-800">لایه اول: پایه‌ی نازک</h2>
            <p>
              شروع کار با یک تی‌شرت یا بلوز نازک نخی است. این لایه باید به پوست نزدیک باشد، عرق را عبور دهد و مانع تعریق
              نشود. رنگ‌های خنثی مثل کرم، سفید و خاکستری بهترین انتخاب‌اند چون با هر لایه بعدی ست می‌شوند.
            </p>
            <blockquote className="rounded-xl bg-[#fdf1f1] px-4 py-3 text-[11px] leading-7 text-[#a34a46]">
              قاعده طلایی لایه‌بندی: هر لایه بیرونی باید کمی گشادتر از لایه داخلی باشد؛ نه خیلی تنگ، نه خیلی آزاد.
            </blockquote>
            <h2 className="!mt-7 text-[14px] font-extrabold text-gray-800">لایه دوم: گرمای اضافه</h2>
            <p>
              یک بافت نازک یا پلیور یقه‌اسکی، لایه میانی است. اینجاست که بافت و رنگ وارد بازی می‌شود: بافت درشت حس گرمی
              می‌دهد و بافت ریز رسمی‌تر است.
            </p>
            <h2 className="!mt-7 text-[14px] font-extrabold text-gray-800">لایه سوم: رویه و استایل</h2>
            <p>
              کت، پالتو یا ترنچ کت، لایه نهایی است که استایل کلی را می‌سازد. اگر دو لایه زیر را ساده انتخاب کنی، اینجا
              می‌توانی جسور باشی.
            </p>
            <h2 className="!mt-7 text-[14px] font-extrabold text-gray-800">اشتباهات رایج در لایه‌بندی</h2>
            <ul className="space-y-2">
              {[
                'پوشیدن سه لایه ضخیم که حجم بدن را زیاد می‌کند',
                'استفاده از سه رنگ متفاوت و پرکنتراست در یک استایل',
                'نادیده گرفتن تناسب طول لایه‌ها (لایه بیرونی باید بلندتر باشد)',
                'انتخاب پارچه‌های پلاستیکی که هوا را عبور نمی‌دهند',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-[11px] leading-7">
                  <Star className="mt-1.5 h-3 w-3 shrink-0 text-[#e06d69]" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* برچسب‌ها */}
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-gray-500">
                #{t}
              </span>
            ))}
          </div>

          {/* نظرات */}
          <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5">
            <h3 className="mb-3 flex items-center justify-between text-[12px] font-extrabold text-gray-800">
              نظرات ({toFa(post.comments)})
              <span className="text-[10px] font-normal text-gray-400">در انتظار تایید: ۲</span>
            </h3>
            <div className="space-y-3">
              {[
                { n: 'سارا ب.', t: 'خیلی کاربردی بود، مخصوصاً بخش رنگ‌ها. ممنون از این مقاله!' },
                { n: 'محمد ک.', t: 'من همیشه یک پالتو ضخیم می‌پوشیدم و ظهرها اذیت می‌شدم؛ این روش خیلی بهتره.' },
              ].map((c) => (
                <div key={c.n} className="rounded-xl bg-[#f7f7f8] p-3">
                  <p className="text-[10px] font-bold text-gray-700">{c.n}</p>
                  <p className="mt-1 text-[11px] leading-6 text-gray-600">{c.t}</p>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <textarea
                rows={3}
                placeholder="نظر خودت را بنویس…"
                className="w-full resize-none rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2 text-[11px] outline-none focus:border-[#e06d69]"
              />
              <button className="mt-2 rounded-lg bg-[#e06d69] px-4 py-2 text-[10px] font-bold text-white">ارسال نظر</button>
            </div>
          </div>
        </article>

        {/* سایدبار */}
        <aside className="space-y-3 lg:sticky lg:top-[200px] lg:self-start">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 text-[12px] font-extrabold text-gray-800">فهرست مطلب</h3>
            <ul className="space-y-1">
              {toc.map((t, i) => (
                <li key={t}>
                  <span
                    className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px] ${
                      i === 1 ? 'bg-[#e06d69]/10 font-bold text-[#e06d69]' : 'text-gray-600'
                    }`}
                  >
                    <span className="text-[9px] text-gray-300">{toFa(i + 1)}</span>
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 text-[12px] font-extrabold text-gray-800">پرمخاطب‌ترین‌ها</h3>
            <ul className="space-y-3">
              {POSTS.slice(1, 5).map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="group flex items-center gap-2.5">
                    <img src={p.img} alt="" className="h-11 w-10 rounded-lg object-cover" />
                    <p className="line-clamp-2 text-[10px] font-bold leading-5 text-gray-700 group-hover:text-[#e06d69]">{p.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-gradient-to-l from-[#e06d69] to-[#c94459] p-4 text-white">
            <Mail className="h-5 w-5" />
            <h3 className="mt-2 text-[12px] font-black">خبرنامه مجله</h3>
            <input placeholder="ایمیل شما" className="mt-2 w-full rounded-lg px-3 py-2 text-[10px] text-gray-700 outline-none" />
            <button className="mt-2 w-full rounded-lg bg-white py-2 text-[10px] font-bold text-[#e06d69]">عضویت</button>
          </div>
        </aside>
      </div>

      {/* مطالب مرتبط */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-black text-gray-800">مطالب مرتبط</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {related.map((p) => (
            <Link
              key={p.id}
              href={`/blog/${p.slug}`}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:-translate-y-1"
            >
              <img src={p.img} alt={p.title} className="h-36 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="p-3">
                <p className="text-[9px] font-bold text-[#e06d69]">{p.category}</p>
                <p className="mt-1 line-clamp-2 text-[11px] font-bold leading-5 text-gray-800">{p.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
