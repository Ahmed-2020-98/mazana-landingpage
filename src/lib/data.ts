import {
  Building2,
  Handshake,
  HardHat,
  ClipboardList,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface Value {
  id: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "development",
    title: "التطوير العقاري",
    description:
      "نقدم حلول تطوير عقاري متكاملة تشمل التخطيط والتصميم والتنفيذ لمشاريع سكنية وتجارية بأعلى معايير الجودة والابتكار.",
    icon: Building2,
  },
  {
    id: "brokerage",
    title: "الوساطة العقارية",
    description:
      "نوفر خدمات وساطة عقارية احترافية تربط بين البائعين والمشترين لتحقيق أفضل الصفقات بشفافية وموثوقية.",
    icon: Handshake,
  },
  {
    id: "construction",
    title: "البناء والترميم",
    description:
      "نتخصص في أعمال البناء والترميم باستخدام أحدث التقنيات والمواد عالية الجودة لضمان متانة واستدامة المباني.",
    icon: HardHat,
  },
  {
    id: "management",
    title: "إدارة المشاريع العقارية",
    description:
      "نقدم خدمات إدارة مشاريع متكاملة من التخطيط إلى التسليم مع الالتزام بالجداول الزمنية والميزانيات المحددة.",
    icon: ClipboardList,
  },
  {
    id: "consulting",
    title: "الاستشارات العقارية",
    description:
      "نقدم استشارات عقارية متخصصة تساعد عملاءنا في اتخاذ قرارات استثمارية مدروسة بناءً على تحليل شامل للسوق.",
    icon: MessageSquare,
  },
];

export const projects: Project[] = [
  {
    id: "project-1",
    title: "مجمع مازنة السكني",
    location: "الدمام – حي النور",
    description:
      "مجمع سكني فاخر يضم وحدات متعددة بتصاميم عصرية ومرافق متكاملة تلبي احتياجات الأسرة العصرية.",
    image: "/images/background1.webp",
    category: "سكني",
  },
  {
    id: "project-2",
    title: "أبراج النخيل التجارية",
    location: "الجبيل الصناعية",
    description:
      "مشروع تجاري متميز يوفر مساحات مكتبية حديثة ومرافق أعمال متطورة في موقع استراتيجي.",
    image: "/images/background1.webp",
    category: "تجاري",
  },
  {
    id: "project-3",
    title: "فلل الواحة",
    location: "الدمام – حي الشاطئ",
    description:
      "فلل فاخرة بتصاميم معمارية فريدة تجمع بين الأصالة والحداثة مع إطلالات بحرية خلابة.",
    image: "/images/background1.webp",
    category: "سكني",
  },
  {
    id: "project-4",
    title: "مركز مازنة للأعمال",
    location: "الخبر – حي العقربية",
    description:
      "مركز أعمال متكامل يضم مكاتب ذكية وقاعات اجتماعات ومرافق خدمية على أعلى مستوى.",
    image: "/images/background1.webp",
    category: "تجاري",
  },
  {
    id: "project-5",
    title: "حي الرياض السكني",
    location: "الجبيل – حي الفيحاء",
    description:
      "حي سكني متكامل يوفر بيئة معيشية راقية مع حدائق ومساحات خضراء ومرافق ترفيهية.",
    image: "/images/background1.webp",
    category: "سكني",
  },
  {
    id: "project-6",
    title: "مجمع الأندلس",
    location: "الدمام – حي الفيصلية",
    description:
      "مشروع متعدد الاستخدامات يجمع بين الوحدات السكنية والمحلات التجارية في تصميم معماري أنيق.",
    image: "/images/background1.webp",
    category: "متعدد",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "م. خالد العتيبي",
    role: "مستثمر عقاري",
    content:
      "تعاملت مع مازنة في عدة مشاريع وكانت التجربة استثنائية من حيث الجودة والالتزام بالمواعيد. أنصح بشدة بالتعامل معهم.",
    rating: 5,
  },
  {
    id: "t2",
    name: "أ. سارة الدوسري",
    role: "صاحبة منزل",
    content:
      "ساعدتني مازنة في إيجاد منزل أحلامي بكل سهولة واحترافية. فريق العمل كان متعاوناً ومحترفاً طوال الوقت.",
    rating: 5,
  },
  {
    id: "t3",
    name: "م. فهد الشمري",
    role: "مطور عقاري",
    content:
      "شراكتنا مع مازنة أثمرت عن مشاريع ناجحة تفوق التوقعات. التزامهم بالجودة والابتكار لا مثيل له.",
    rating: 5,
  },
];

export const stats: Stat[] = [
  { id: "s1", value: 150, suffix: "+", label: "مشروع منجز" },
  { id: "s2", value: 500, suffix: "+", label: "عميل سعيد" },
  { id: "s3", value: 10, suffix: "+", label: "سنوات خبرة" },
  { id: "s4", value: 50, suffix: "+", label: "شريك نجاح" },
];

export const whyMazna: Value[] = [
  {
    id: "w1",
    title: "جودة لا تُضاهى",
    description:
      "نلتزم بأعلى معايير الجودة في كل مرحلة من مراحل العمل لضمان رضا عملائنا.",
  },
  {
    id: "w2",
    title: "خبرة واسعة",
    description:
      "فريقنا يضم نخبة من الخبراء والمتخصصين ذوي الكفاءة العالية في القطاع العقاري.",
  },
  {
    id: "w3",
    title: "التزام بالمواعيد",
    description:
      "نحرص على تسليم مشاريعنا في الوقت المحدد دون المساومة على الجودة.",
  },
  {
    id: "w4",
    title: "حلول مبتكرة",
    description:
      "نوظف أحدث التقنيات والأساليب المبتكرة لتقديم حلول عقارية تتجاوز التوقعات.",
  },
];

export const aboutContent = {
  intro:
    "مازنة للتطوير العقاري هي شركة سعودية رائدة تأسست برؤية طموحة لإعادة تعريف معايير التطوير العقاري في المملكة. نجمع بين الخبرة المحلية العميقة والمعايير العالمية لنقدم مشاريع عقارية استثنائية تلبي تطلعات عملائنا وتساهم في تحقيق رؤية المملكة 2030.",
  vision:
    "أن نكون الشركة الرائدة والأكثر ثقة في قطاع التطوير العقاري بالمملكة العربية السعودية، من خلال تقديم مشاريع مبتكرة ومستدامة ترتقي بجودة الحياة وتساهم في بناء مستقبل عمراني متميز.",
  goals: [
    "تطوير مشاريع عقارية متكاملة بأعلى معايير الجودة والاستدامة",
    "توسيع نطاق عملياتنا لتشمل جميع مناطق المملكة",
    "تبني أحدث التقنيات في البناء والتطوير العقاري",
    "بناء شراكات استراتيجية مع أبرز الجهات المحلية والدولية",
    "المساهمة الفعالة في تحقيق أهداف رؤية المملكة 2030",
  ],
  values: [
    {
      title: "النزاهة",
      description: "نعمل بشفافية ومصداقية في جميع تعاملاتنا",
    },
    {
      title: "التميّز",
      description: "نسعى دائماً لتقديم أفضل ما لدينا وتجاوز التوقعات",
    },
    {
      title: "الابتكار",
      description: "نتبنى الحلول المبتكرة والتقنيات الحديثة في عملنا",
    },
    {
      title: "الشراكة",
      description: "نبني علاقات طويلة الأمد مبنية على الثقة المتبادلة",
    },
  ],
};

export const contactInfo = {
  phone: "0596268182",
  email: "Maznaksa37@gmail.com",
  offices: [
    { label: "المقر الرئيسي", address: "الدمام – حي النور" },
    { label: "الفرع", address: "الجبيل الصناعية – حي الفيحاء" },
  ],
  whatsapp: "https://wa.me/966596268182",
};

export const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "خدماتنا" },
  { href: "/projects", label: "مشاريعنا" },
  { href: "/contact", label: "تواصل معنا" },
];
