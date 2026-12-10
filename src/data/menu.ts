export interface Category {
  id: string;
  title: string;
  num: string;
}

export interface MenuItemType {
  id: number;
  category: string;
  title: string;
  price: number | null;
  description: string;
  tag?: string; // برای برچسب‌های "محبوب" یا "پرفروش"
}

export const categories: Category[] = [
  { id: "coffee", title: "قهوه و نوشیدنی گرم", num: "01" },
  { id: "tea", title: "چای و دمنوش", num: "02" },
  { id: "cold", title: "نوشیدنی سرد", num: "03" },
  { id: "protein-shake", title: "شیک پروتئین", num: "04" },
  { id: "protein-bar", title: "پروتئین بار", num: "05" },
  { id: "hot-food", title: "غذای گرم", num: "06" },
  { id: "cake", title: "کیک", num: "07" },
];

export const menuItems: MenuItemType[] = [
  {
    id: 1,
    category: "coffee",
    title: "اسپرسو",
    price: null,
    description: "دوبل، غلیظ و آماده برای جلسه تمرین",
  },
  {
    id: 2,
    category: "coffee",
    title: "کاپوچینو",
    price: null,
    description: "شیر بخار‌داده با فوم نرم",
    tag: "محبوب",
  },
  {
    id: 3,
    category: "coffee",
    title: "لاته وانیلی",
    price: null,
    description: "اسپرسو، شیر و شربت وانیل",
  },
  {
    id: 4,
    category: "coffee",
    title: "موکا",
    price: null,
    description: "شکلات تلخ، اسپرسو و شیر",
  },
  {
    id: 5,
    category: "tea",
    title: "چای سبز",
    price: null,
    description: "آنتی‌اکسیدان بالا، بدون شکر",
  },
  {
    id: 6,
    category: "tea",
    title: "دمنوش بابونه",
    price: null,
    description: "آرام‌بخش برای ریکاوری بعد از تمرین",
  },
  {
    id: 7,
    category: "tea",
    title: "دمنوش زنجبیل و لیمو",
    price: null,
    description: "گرم، تند و تازه",
  },
  {
    id: 8,
    category: "cold",
    title: "آب معدنی",
    price: null,
    description: "۵۰۰ میلی‌لیتر",
  },
  {
    id: 9,
    category: "cold",
    title: "لیموناد نعنا",
    price: null,
    description: "لیمو تازه، نعنا و یخ",
    tag: "تازه",
  },
  {
    id: 10,
    category: "cold",
    title: "آیس‌تی هلو",
    price: null,
    description: "چای سرد با طعم هلو",
  },
  {
    id: 11,
    category: "protein-shake",
    title: "شیک پروتئین شکلاتی",
    price: null,
    description: "وی پروتئین، شیر و موز",
    tag: "پرفروش",
  },
  {
    id: 12,
    category: "protein-shake",
    title: "شیک پروتئین توت‌فرنگی",
    price: null,
    description: "وی پروتئین، توت‌فرنگی و یخ",
  },
  {
    id: 13,
    category: "protein-shake",
    title: "شیک پروتئین بادام‌زمینی",
    price: null,
    description: "کره بادام‌زمینی طبیعی و شیر",
  },
  {
    id: 14,
    category: "protein-bar",
    title: "پروتئین بار بادام و شکلات",
    price: null,
    description: "۲۰ گرم پروتئین",
  },
  {
    id: 15,
    category: "protein-bar",
    title: "پروتئین بار بادام‌زمینی",
    price: null,
    description: "کم‌قند، با تکه‌های کرانچی",
  },
  {
    id: 16,
    category: "hot-food",
    title: "مرغ گریل با برنج قهوه‌ای",
    price: null,
    description: "سینه مرغ، سبزیجات بخارپز و سس لیمو",
  },
  {
    id: 17,
    category: "hot-food",
    title: "بُل گوشت کم‌چرب",
    price: null,
    description: "گوشت گوساله، کینوا و سبزیجات",
  },
  {
    id: 18,
    category: "hot-food",
    title: "تخم‌مرغ و سبزیجات",
    price: null,
    description: "سه تخم‌مرغ، اسفناج و نان سبوس‌دار",
    tag: "پروتئین بالا",
  },
  {
    id: 19,
    category: "cake",
    title: "کیک شکلاتی",
    price: null,
    description: "با کرم شکلات تلخ",
  },
  {
    id: 20,
    category: "cake",
    title: "چیزکیک توت‌فرنگی",
    price: null,
    description: "کف بیسکوئیت و روکش توت‌فرنگی",
  },
  {
    id: 21,
    category: "cake",
    title: "براونی بدون گلوتن",
    price: null,
    description: "بادام و شکلات تلخ",
  },
];
