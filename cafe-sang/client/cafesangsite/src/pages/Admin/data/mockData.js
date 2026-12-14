let imageIndex = 0;
const image = () => `/assets/stone-${(imageIndex++ % 6) + 1}.svg`;

export const productCategories = ['تراورتن', 'مرمریت', 'گرانیت', 'سنگ چینی', 'اونیکس'];

export const initialProducts = [
  {
    id: 'p-101', name: 'تراورتن عباس‌آباد سوپر', category: 'تراورتن', createdAt: '2026-12-11T09:30:00', updatedAt: '2026-12-12T13:10:00', views: 1284, status: 'منتشر شده', badge: 'پرفروش',
    image: image('photo-1600607687920-4e2a09cf159d'), shortDescription: 'زمینه روشن و رگه‌های طبیعی برای پروژه‌های لوکس', description: 'سنگی آرام با زمینه روشن، رگه‌های طبیعی و بافتی که در هر قطعه شخصیت خودش را دارد.', origin: 'عباس‌آباد', color: 'سفید تا کرم روشن', stoneType: 'تراورتن طبیعی', processing: ['صیقلی', 'چرمی', 'مات'], uses: 'نمای ساختمان، دیوار داخلی، محوطه‌سازی', maintenance: 'شست‌وشو با شوینده خنثی و آب ولرم', specs: [{ key: 'ضخامت', value: '۲ سانتی‌متر' }, { key: 'جذب آب', value: 'کم' }, { key: 'مقاومت', value: 'بالا' }], gallery: []
  },
  {
    id: 'p-102', name: 'مرمریت لاشتر چرمی', category: 'مرمریت', createdAt: '2026-12-09T11:10:00', updatedAt: '2026-12-10T08:45:00', views: 956, status: 'منتشر شده', badge: '',
    image: image('photo-1618220179428-22790b461013'), shortDescription: 'رنگ تیره و بافت عمیق برای فضاهای شاخص', description: 'مرمریت لاشتر با طیف خاکستری تیره، انتخابی دقیق برای طراحی داخلی معاصر.', origin: 'اصفهان', color: 'خاکستری تیره', stoneType: 'مرمریت', processing: ['چرمی', 'مات'], uses: 'کانتر، دیوار شاخص، لابی', maintenance: 'استفاده از دستمال نرم و خشک', specs: [{ key: 'ضخامت', value: '۲ سانتی‌متر' }, { key: 'سطح', value: 'چرمی' }], gallery: []
  },
  {
    id: 'p-103', name: 'گرانیت سبز جنگلی', category: 'گرانیت', createdAt: '2026-12-08T15:20:00', updatedAt: '2026-12-08T15:20:00', views: 742, status: 'پیش‌نویس', badge: '',
    image: image('photo-1615874694520-474822394e73'), shortDescription: 'گرین‌تون طبیعی با مقاومت بالا', description: 'گرانیت سبز جنگلی با شخصیت بصری پررنگ و دوام مناسب برای فضاهای پرتردد.', origin: 'نطنز', color: 'سبز زیتونی', stoneType: 'گرانیت', processing: ['صیقلی'], uses: 'کف، پله، کانتر', maintenance: 'پاک‌کردن لکه‌ها در اولین فرصت', specs: [{ key: 'مقاومت سایشی', value: 'بسیار بالا' }], gallery: []
  },
  {
    id: 'p-104', name: 'سنگ چینی الیگودرز', category: 'سنگ چینی', createdAt: '2026-12-06T10:00:00', updatedAt: '2026-12-07T10:30:00', views: 618, status: 'منتشر شده', badge: 'جدید',
    image: image('photo-1600566753190-17f0baa2a6c3'), shortDescription: 'سفید شفاف با خطوط ظریف خاکستری', description: 'چینی الیگودرز برای فضاهایی که نور و یکپارچگی متریال اهمیت دارد.', origin: 'الیگودرز', color: 'سفید با رگه خاکستری', stoneType: 'سنگ چینی', processing: ['صیقلی', 'مات'], uses: 'کف، دیوار داخلی، سرویس', maintenance: 'شوینده غیر اسیدی', specs: [{ key: 'جذب آب', value: 'بسیار کم' }, { key: 'رنگ', value: 'سفید' }], gallery: []
  },
  {
    id: 'p-105', name: 'تراورتن دره‌بخاری موج‌دار', category: 'تراورتن', createdAt: '2026-12-04T12:40:00', updatedAt: '2026-12-05T09:15:00', views: 514, status: 'منتشر شده', badge: '',
    image: image('photo-1600607687939-ce8a6c25118c'), shortDescription: 'بافت موج‌دار و تون گرم برای نمای ماندگار', description: 'گزینه‌ای خوش‌خوان با موج‌های منظم و رنگ گرم برای پروژه‌های مسکونی.', origin: 'دره‌بخاری', color: 'کرم گرم', stoneType: 'تراورتن طبیعی', processing: ['مات', 'چرمی'], uses: 'نمای بیرونی، دیوار باغ', maintenance: 'آب‌بندی دوره‌ای', specs: [{ key: 'الگو', value: 'موج‌دار' }, { key: 'ضخامت', value: '۲ سانتی‌متر' }], gallery: []
  },
  {
    id: 'p-106', name: 'اونیکس عسلی رگه‌دار', category: 'اونیکس', createdAt: '2026-12-02T14:30:00', updatedAt: '2026-12-03T11:50:00', views: 489, status: 'منتشر شده', badge: '',
    image: image('photo-1618221195710-dd6b41faaea6'), shortDescription: 'شفافیت گرم برای نورپردازی‌های معماری', description: 'اونیکس عسلی با رگه‌های طبیعی و امکان عبور نور برای جزئیات خاص.', origin: 'کرمان', color: 'عسلی و طلایی', stoneType: 'اونیکس', processing: ['صیقلی'], uses: 'لابی، دیوار دکوراتیو، بار', maintenance: 'پرهیز از مواد اسیدی', specs: [{ key: 'عبور نور', value: 'متوسط' }, { key: 'سطح', value: 'صیقلی' }], gallery: []
  },
  {
    id: 'p-107', name: 'مرمریت هرسین ممتاز', category: 'مرمریت', createdAt: '2026-11-28T09:00:00', updatedAt: '2026-11-29T16:40:00', views: 428, status: 'منتشر شده', badge: '',
    image: image('photo-1600585154340-be6161a56a0c'), shortDescription: 'زمینه روشن با خطوط نرم و مینیمال', description: 'مرمریت هرسین انتخابی متعادل برای پروژه‌هایی با پالت روشن.', origin: 'کرمانشاه', color: 'کرم روشن', stoneType: 'مرمریت', processing: ['صیقلی', 'مات'], uses: 'کف و دیوار داخلی', maintenance: 'خشک‌کردن سطح بعد از شست‌وشو', specs: [{ key: 'رنگ', value: 'کرم روشن' }], gallery: []
  },
  {
    id: 'p-108', name: 'گرانیت مشکی نطنز', category: 'گرانیت', createdAt: '2026-11-24T13:25:00', updatedAt: '2026-11-24T13:25:00', views: 390, status: 'پیش‌نویس', badge: '',
    image: image('photo-1600210492486-724fe5c67fb0'), shortDescription: 'مشکی عمیق برای کنتراست جسورانه', description: 'گرانیت مشکی نطنز با دانه‌بندی متراکم و نگهداری ساده.', origin: 'نطنز', color: 'مشکی', stoneType: 'گرانیت', processing: ['صیقلی', 'چرمی'], uses: 'کانتر، کف پرتردد', maintenance: 'تمیزکاری منظم', specs: [{ key: 'مقاومت', value: 'بسیار بالا' }], gallery: []
  },
  {
    id: 'p-109', name: 'تراورتن حاجی‌آباد کرم', category: 'تراورتن', createdAt: '2026-11-19T10:10:00', updatedAt: '2026-11-21T08:30:00', views: 355, status: 'منتشر شده', badge: '',
    image: image('photo-1600607687920-4e2a09cf159d', 'sat=-10'), shortDescription: 'کرم یکدست و خوش‌نقش برای نمای کلاسیک', description: 'تراورتن حاجی‌آباد با تخلخل کنترل‌شده و رنگ گرم.', origin: 'حاجی‌آباد', color: 'کرم', stoneType: 'تراورتن طبیعی', processing: ['مات', 'چرمی'], uses: 'نما و دیوار داخلی', maintenance: 'آب‌بندی پیش از نصب', specs: [{ key: 'الگو', value: 'بی‌موج' }], gallery: []
  },
  {
    id: 'p-110', name: 'سنگ چینی قروه', category: 'سنگ چینی', createdAt: '2026-11-15T16:00:00', updatedAt: '2026-11-17T14:20:00', views: 294, status: 'منتشر شده', badge: '',
    image: image('photo-1600566753086-00f18fb6b3ea'), shortDescription: 'سفید خنک و مقاوم برای نور بیشتر', description: 'سنگ چینی قروه با زمینه روشن و رگه‌های متعادل.', origin: 'قروه', color: 'سفید و خاکستری', stoneType: 'سنگ چینی', processing: ['صیقلی', 'مات'], uses: 'کف، پله و دیوار', maintenance: 'پاک‌کردن سریع لکه‌ها', specs: [{ key: 'جذب آب', value: 'کم' }], gallery: []
  },
  {
    id: 'p-111', name: 'مرمریت پرشین سیلک', category: 'مرمریت', createdAt: '2026-11-10T08:45:00', updatedAt: '2026-11-11T09:05:00', views: 271, status: 'منتشر شده', badge: '',
    image: image('photo-1600607688969-a5bfcd646154'), shortDescription: 'طیف خاکستری لوکس برای طراحی معاصر', description: 'پرشین سیلک با رگه‌های ابری و تناژهای خنثی.', origin: 'نی‌ریز', color: 'طوسی ابری', stoneType: 'مرمریت', processing: ['صیقلی'], uses: 'کف و دیوار شاخص', maintenance: 'شوینده خنثی', specs: [{ key: 'سطح', value: 'صیقلی' }], gallery: []
  },
  {
    id: 'p-112', name: 'تراورتن آتشکوه سفید', category: 'تراورتن', createdAt: '2026-11-05T11:30:00', updatedAt: '2026-11-06T12:10:00', views: 248, status: 'منتشر شده', badge: '',
    image: image('photo-1600566753051-f0b89df2dd90'), shortDescription: 'سفید روشن با هویت طبیعی و متعادل', description: 'تراورتن آتشکوه برای نماهایی که ظرافت و روشنایی در آن‌ها مهم است.', origin: 'محلات', color: 'سفید گرم', stoneType: 'تراورتن طبیعی', processing: ['مات', 'صیقلی'], uses: 'نمای ساختمان، قاب و ستون', maintenance: 'آب‌بندی بعد از نصب', specs: [{ key: 'رنگ', value: 'سفید گرم' }], gallery: []
  },
];

export const initialTickets = [
  { id: 'TK-2048', firstName: 'سارا', lastName: 'موسوی', phone: '۰۹۱۲ ۴۴۸ ۲۳۹۰', email: 'sara@example.com', title: 'استعلام موجودی تراورتن عباس‌آباد', description: 'سلام، برای نمای یک ویلای دوبلکس حدود ۲۸۰ متر سنگ تراورتن عباس‌آباد نیاز دارم. لطفاً درباره سورت‌های موجود و زمان آماده‌سازی راهنمایی بفرمایید.', createdAt: '2026-12-13T10:30:00', status: 'جدید' },
  { id: 'TK-2047', firstName: 'میلاد', lastName: 'یوسفی', phone: '۰۹۳۵ ۱۲۴ ۸۸۱۲', email: '', title: 'مشکل در ثبت درخواست مشاوره', description: 'در مرحله آخر فرم مشاوره پیغام خطا می‌بینم و مطمئن نیستم درخواست ثبت شده باشد. لطفاً بررسی کنید.', createdAt: '2026-12-12T14:10:00', status: 'در حال بررسی' },
  { id: 'TK-2046', firstName: 'نسترن', lastName: 'احمدی', phone: '۰۹۱۹ ۶۶۱ ۳۰۱۱', email: 'nastaran@example.com', title: 'تفاوت رنگ نمونه با تصویر سایت', description: 'برای پروژه آشپزخانه سنگ پرشین سیلک انتخاب کرده‌ام. آیا امکان دیدن تصویر سورت موجود قبل از خرید هست؟', createdAt: '2026-12-11T09:20:00', status: 'پاسخ داده شده' },
  { id: 'TK-2045', firstName: 'امیرحسین', lastName: 'کاظمی', phone: '۰۹۱۰ ۳۷۲ ۶۵۰۸', email: '', title: 'درخواست فاکتور خرید', description: 'برای خرید قبلی نیاز به نسخه فاکتور با مشخصات شرکت دارم.', createdAt: '2026-12-09T16:40:00', status: 'بسته شده' },
  { id: 'TK-2044', firstName: 'لیلا', lastName: 'رضایی', phone: '۰۹۳۶ ۵۵۰ ۷۴۲۱', email: 'leila@example.com', title: 'انتخاب سنگ برای لابی هتل', description: 'برای لابی هتل در شهر شیراز به سنگی با دوام بالا و تون روشن نیاز داریم. پیشنهاد شما چیست؟', createdAt: '2026-12-08T11:00:00', status: 'در حال بررسی' },
  { id: 'TK-2043', firstName: 'حامد', lastName: 'مرادی', phone: '۰۹۱۲ ۷۷۰ ۴۸۰۹', email: '', title: 'پیگیری سفارش نمونه', description: 'نمونه‌ای که هفته گذشته درخواست داده بودم هنوز به دستم نرسیده است.', createdAt: '2026-12-06T13:30:00', status: 'پاسخ داده شده' },
  { id: 'TK-2042', firstName: 'الهام', lastName: 'نوری', phone: '۰۹۳۸ ۲۰۱ ۷۱۹۰', email: '', title: 'راهنمای نگهداری اونیکس', description: 'برای تمیز کردن پنل اونیکس عسلی چه شوینده‌ای پیشنهاد می‌کنید؟', createdAt: '2026-12-04T08:30:00', status: 'بسته شده' },
  { id: 'TK-2041', firstName: 'پویان', lastName: 'جعفری', phone: '۰۹۱۱ ۸۶۰ ۱۹۴۳', email: 'pouyan@example.com', title: 'همکاری با کافه سنگ', description: 'در زمینه طراحی داخلی فعالیت می‌کنم و مایل به دریافت کاتالوگ همکاری هستم.', createdAt: '2026-12-01T15:15:00', status: 'جدید' },
];

export const initialConsultations = [
  { id: 'CN-781', firstName: 'رضا', lastName: 'نعمتی', phone: '۰۹۱۲ ۳۳۲ ۱۸۰۰', createdAt: '2026-12-13T12:10:00', status: 'جدید', note: '' },
  { id: 'CN-780', firstName: 'آرزو', lastName: 'شریفی', phone: '۰۹۳۵ ۸۸۱ ۴۰۲۲', createdAt: '2026-12-12T10:40:00', status: 'در انتظار تماس', note: 'پروژه مسکونی در لواسان؛ تمرکز روی تراورتن روشن.' },
  { id: 'CN-779', firstName: 'سامان', lastName: 'توکلی', phone: '۰۹۱۹ ۴۵۰ ۹۹۰۱', createdAt: '2026-12-10T15:00:00', status: 'تماس گرفته شده', note: 'تصاویر سورت برای مشتری ارسال شد.' },
  { id: 'CN-778', firstName: 'مریم', lastName: 'صادقی', phone: '۰۹۱۰ ۲۶۰ ۷۳۱۸', createdAt: '2026-12-08T09:20:00', status: 'تکمیل شده', note: 'انتخاب نهایی: پرشین سیلک.' },
  { id: 'CN-777', firstName: 'کیوان', lastName: 'حسینی', phone: '۰۹۳۶ ۴۸۸ ۵۰۱۱', createdAt: '2026-12-05T13:45:00', status: 'در انتظار تماس', note: '' },
  { id: 'CN-776', firstName: 'نگار', lastName: 'فرهمند', phone: '۰۹۱۱ ۹۰۴ ۳۶۲۰', createdAt: '2026-12-03T11:30:00', status: 'تماس گرفته شده', note: 'نیاز به متراژ و پلان پروژه.' },
  { id: 'CN-775', firstName: 'علی', lastName: 'رستگار', phone: '۰۹۱۲ ۶۱۸ ۲۷۸۱', createdAt: '2026-12-01T08:50:00', status: 'تکمیل شده', note: 'پروژه تجاری در سعادت‌آباد.' },
  { id: 'CN-774', firstName: 'پگاه', lastName: 'اکبری', phone: '۰۹۳۷ ۱۵۰ ۶۴۴۰', createdAt: '2026-11-29T16:10:00', status: 'جدید', note: '' },
];

export const initialUsers = [
  { id: 'u-1', firstName: 'آرمان', lastName: 'رضایی', phone: '۰۹۱۲ ۱۲۳ ۴۵۶۷', email: 'arman@cafesang.ir', joinedAt: '2026-08-12T10:30:00', role: 'Admin', status: 'فعال' },
  { id: 'u-2', firstName: 'سارا', lastName: 'موسوی', phone: '۰۹۱۲ ۴۴۸ ۲۳۹۰', email: 'sara@example.com', joinedAt: '2026-09-01T14:20:00', role: 'User', status: 'فعال' },
  { id: 'u-3', firstName: 'میلاد', lastName: 'یوسفی', phone: '۰۹۳۵ ۱۲۴ ۸۸۱۲', email: '', joinedAt: '2026-09-08T09:10:00', role: 'User', status: 'فعال' },
  { id: 'u-4', firstName: 'نسترن', lastName: 'احمدی', phone: '۰۹۱۹ ۶۶۱ ۳۰۱۱', email: 'nastaran@example.com', joinedAt: '2026-09-15T18:10:00', role: 'User', status: 'فعال' },
  { id: 'u-5', firstName: 'امیرحسین', lastName: 'کاظمی', phone: '۰۹۱۰ ۳۷۲ ۶۵۰۸', email: '', joinedAt: '2026-09-21T11:00:00', role: 'User', status: 'غیرفعال' },
  { id: 'u-6', firstName: 'لیلا', lastName: 'رضایی', phone: '۰۹۳۶ ۵۵۰ ۷۴۲۱', email: 'leila@example.com', joinedAt: '2026-10-02T13:40:00', role: 'Admin', status: 'فعال' },
  { id: 'u-7', firstName: 'حامد', lastName: 'مرادی', phone: '۰۹۱۲ ۷۷۰ ۴۸۰۹', email: '', joinedAt: '2026-10-09T15:20:00', role: 'User', status: 'فعال' },
  { id: 'u-8', firstName: 'الهام', lastName: 'نوری', phone: '۰۹۳۸ ۲۰۱ ۷۱۹۰', email: '', joinedAt: '2026-10-17T08:40:00', role: 'User', status: 'فعال' },
  { id: 'u-9', firstName: 'پویان', lastName: 'جعفری', phone: '۰۹۱۱ ۸۶۰ ۱۹۴۳', email: 'pouyan@example.com', joinedAt: '2026-10-24T12:00:00', role: 'User', status: 'فعال' },
  { id: 'u-10', firstName: 'رضا', lastName: 'نعمتی', phone: '۰۹۱۲ ۳۳۲ ۱۸۰۰', email: '', joinedAt: '2026-11-01T10:10:00', role: 'User', status: 'فعال' },
  { id: 'u-11', firstName: 'آرزو', lastName: 'شریفی', phone: '۰۹۳۵ ۸۸۱ ۴۰۲۲', email: '', joinedAt: '2026-11-11T16:30:00', role: 'User', status: 'فعال' },
  { id: 'u-12', firstName: 'سامان', lastName: 'توکلی', phone: '۰۹۱۹ ۴۵۰ ۹۹۰۱', email: 'saman@example.com', joinedAt: '2026-12-01T09:30:00', role: 'User', status: 'فعال' },
];

export const dashboardActivity = [
  { icon: 'package', title: 'محصول جدید ثبت شد', detail: 'تراورتن آتشکوه سفید', time: '۲۰ دقیقه پیش', tone: 'gold' },
  { icon: 'message', title: 'درخواست مشاوره جدید', detail: 'رضا نعمتی', time: '۱ ساعت پیش', tone: 'brick' },
  { icon: 'ticket', title: 'تیکت پاسخ داده شد', detail: 'تفاوت رنگ نمونه با تصویر سایت', time: '۳ ساعت پیش', tone: 'blue' },
  { icon: 'user', title: 'کاربر جدید عضو شد', detail: 'سامان توکلی', time: 'دیروز', tone: 'green' },
];

