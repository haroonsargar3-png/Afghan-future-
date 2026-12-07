import Link from 'next/link';
import { notFound } from 'next/navigation';

type Lang = 'ps' | 'fa' | 'en';
const sections = {
  scholarships: {
    icon: '🎓',
    en: { title: 'Education & Scholarships', intro: 'Find a clear path to your next learning opportunity.', items: ['Scholarship opportunities','University admission guides','Application document checklist','Deadline and eligibility guidance'], note: 'We will publish opportunities only after checking their official source and deadline.' },
    ps: { title: 'زده کړې او بورسونه', intro: 'د خپلو راتلونکو زده کړو لپاره روښانه لاره ومومئ.', items: ['د بورسونو فرصتونه','د پوهنتونونو د داخلې لارښودونه','د غوښتنلیک د اسنادو لېست','د نېټو او شرایطو لارښوونې'], note: 'فرصتونه به د رسمي سرچینې او وروستۍ نېټې له کتلو وروسته خپرېږي.' },
    fa: { title: 'آموزش و بورسیه‌ها', intro: 'برای فرصت آموزشی بعدی خود مسیر روشن پیدا کنید.', items: ['فرصت‌های بورسیه','راهنمای پذیرش دانشگاه‌ها','فهرست اسناد درخواست','راهنمای شرایط و مهلت‌ها'], note: 'فرصت‌ها پس از بررسی منبع رسمی و مهلت درخواست نشر می‌شوند.' }
  },
  academy: {
    icon: '📚',
    en: { title: 'Learning Academy', intro: 'Build useful skills through structured, practical learning.', items: ['English language','Computer and IT fundamentals','Networking and cybersecurity','Programming and web development','Graphic design and AI skills'], note: 'Courses will be added in stages, with beginner-friendly lessons and practice.' },
    ps: { title: 'د زده کړې اکاډمي', intro: 'د منظمې او عملي زده کړې له لارې ګټور مهارتونه جوړ کړئ.', items: ['انګلیسي ژبه','د کمپیوټر او IT بنسټونه','شبکې او سایبري امنیت','پروګرامنګ او وېب جوړونه','ګرافیک ډیزاین او AI مهارتونه'], note: 'کورسونه به پړاو په پړاو، له اسانه درسونو او تمرینونو سره زیاتېږي.' },
    fa: { title: 'آکادمی یادگیری', intro: 'با آموزش منظم و کاربردی مهارت‌های مفید بسازید.', items: ['زبان انگلیسی','مبانی کمپیوتر و IT','شبکه و امنیت سایبری','برنامه‌نویسی و توسعه وب','طراحی گرافیک و مهارت‌های هوش مصنوعی'], note: 'دوره‌ها به‌تدریج همراه با درس‌های ساده و تمرین افزوده می‌شوند.' }
  },
  jobs: {
    icon: '💼',
    en: { title: 'Jobs & Freelancing', intro: 'Prepare for work and learn how to find legitimate opportunities.', items: ['Local and remote job listings','Freelancing platform guides','CV and application support','Practical digital income skills'], note: 'Listings will include source links and clear location or remote-work details.' },
    ps: { title: 'دندې او فریلانس', intro: 'د کار لپاره چمتو شئ او د باوري فرصتونو موندل زده کړئ.', items: ['کورني او لرې انلاین کارونه','د فریلانس پلاتفورمونو لارښودونه','د CV او غوښتنلیک مرسته','د ډیجیټلي عاید عملي مهارتونه'], note: 'د دندو اعلانونه به د سرچینې لینک او د ځای یا لرې کار روښانه معلومات ولري.' },
    fa: { title: 'کار و فریلنسری', intro: 'برای کار آماده شوید و یافتن فرصت‌های معتبر را بیاموزید.', items: ['فرصت‌های کاری داخلی و دورکاری','راهنمای پلتفرم‌های فریلنسری','کمک برای رزومه و درخواست کار','مهارت‌های کاربردی درآمد دیجیتال'], note: 'آگهی‌ها همراه با منبع و جزئیات روشن محل یا دورکاری نشر می‌شوند.' }
  },
  'ai-tools': {
    icon: '🤖',
    en: { title: 'AI & Technology Hub', intro: 'Discover digital tools and understand how to use them well.', items: ['Useful free AI tools','Prompt-writing basics','Digital safety and privacy','Technology explainers and updates'], note: 'Tool recommendations will identify free features and any important limitations.' },
    ps: { title: 'د AI او ټکنالوژۍ مرکز', intro: 'ډیجیټلي وسایل ومومئ او د سم کارولو لارې یې زده کړئ.', items: ['ګټور وړیا AI وسایل','د پرامپټ لیکلو بنسټونه','ډیجیټلي خوندیتوب او محرمیت','د ټکنالوژۍ تشریحات او تازه معلومات'], note: 'د وسایلو په سپارښتنو کې به وړیا ځانګړنې او مهم محدودیتونه روښانه وي.' },
    fa: { title: 'مرکز هوش مصنوعی و فناوری', intro: 'ابزارهای دیجیتال را کشف کنید و روش استفاده درست را بیاموزید.', items: ['ابزارهای مفید رایگان هوش مصنوعی','مبانی نوشتن پرامپت','امنیت و حریم خصوصی دیجیتال','توضیحات و تازه‌های فناوری'], note: 'در معرفی ابزارها، امکانات رایگان و محدودیت‌های مهم مشخص می‌شود.' }
  },
  career: {
    icon: '🧭',
    en: { title: 'Career Center', intro: 'Present your skills clearly and prepare for your next step.', items: ['CV and résumé builder','Cover letter guidance','Interview practice','Professional profile checklist'], note: 'Career tools will be designed to work in Pashto, Dari and English.' },
    ps: { title: 'د مسلک مرکز', intro: 'خپل مهارتونه په روښانه ډول وړاندې کړئ او راتلونکي ګام ته چمتو شئ.', items: ['د CV جوړولو وسیله','د پوښښ لیک لارښود','د مرکې تمرین','د مسلکي پروفایل لېست'], note: 'د مسلک وسایل به په پښتو، دري او انګلیسي ژبو برابرېږي.' },
    fa: { title: 'مرکز کاریابی', intro: 'مهارت‌های خود را روشن معرفی کنید و برای گام بعدی آماده شوید.', items: ['ابزار ساخت رزومه','راهنمای نامه درخواست','تمرین مصاحبه','فهرست پروفایل حرفه‌ای'], note: 'ابزارهای شغلی به زبان‌های پشتو، دری و انگلیسی آماده می‌شوند.' }
  },
  growth: {
    icon: '🌱',
    en: { title: 'Personal Growth', intro: 'Turn your goals into small actions and steady progress.', items: ['Personal goal planning','Study timetable ideas','Daily habit tracking','Progress reflection'], note: 'Personal planning features will be added after the learning and account foundations.' },
    ps: { title: 'شخصي پرمختګ', intro: 'خپل هدفونه په کوچنیو کارونو او دوامدار پرمختګ بدل کړئ.', items: ['د شخصي هدفونو پلان','د مطالعې د مهال‌وېش نظریې','د ورځنیو عادتونو تعقیب','د پرمختګ ارزونه'], note: 'د شخصي پلان ځانګړنې به د زده کړې او حسابونو له بنسټ وروسته ورزیاتې شي.' },
    fa: { title: 'رشد شخصی', intro: 'هدف‌های خود را به کارهای کوچک و پیشرفت پیوسته تبدیل کنید.', items: ['برنامه‌ریزی هدف‌های شخصی','ایده‌های برنامه مطالعه','پیگیری عادت‌های روزانه','ارزیابی پیشرفت'], note: 'امکانات برنامه‌ریزی شخصی پس از آماده‌شدن بخش آموزش و حساب کاربری افزوده می‌شود.' }
  }
} as const;

export function generateStaticParams() {
  return Object.keys(sections).map(section => ({ section }));
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!(section in sections)) notFound();
  const data = sections[section as keyof typeof sections];
  return <main className="detail-page">
    <header className="detail-top"><Link className="brand" href="/"><span className="brand-mark">AF</span><span>AFGHAN<span className="brand-blue"> FUTURE</span><small>LEARN TODAY. BUILD TOMORROW.</small></span></Link><Link className="detail-back" href="/">← Home</Link></header>
    <section className="detail-hero">
      <div className="detail-icon">{data.icon}</div>
      <p className="detail-kicker">AFGHAN FUTURE / EXPLORE</p>
      <h1>{data.en.title}</h1>
      <p className="detail-intro">{data.en.intro}</p>
      <div className="detail-languages">
        <details><summary>پښتو</summary><h2>{data.ps.title}</h2><p>{data.ps.intro}</p><ul>{data.ps.items.map(item => <li key={item}>{item}</li>)}</ul><p className="detail-note">{data.ps.note}</p></details>
        <details><summary>دری</summary><h2>{data.fa.title}</h2><p>{data.fa.intro}</p><ul>{data.fa.items.map(item => <li key={item}>{item}</li>)}</ul><p className="detail-note">{data.fa.note}</p></details>
      </div>
    </section>
    <section className="detail-content"><div className="detail-list"><h2>Explore this section</h2>{data.en.items.map((item, i) => <div className="detail-item" key={item}><span>{String(i + 1).padStart(2, '0')}</span><strong>{item}</strong><span>↗</span></div>)}</div><aside className="detail-aside"><span className="aside-mark">✦</span><h3>Built for Afghan learners</h3><p>{data.en.note}</p><Link href="/#explore">Explore other sections <span>↗</span></Link></aside></section>
    <footer className="detail-footer"><span>© 2026 Afghan Future</span><span>Learn Today. Build Tomorrow.</span></footer>
  </main>;
}
