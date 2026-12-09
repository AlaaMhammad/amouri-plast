export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerSlot: number;
  image: string;
  features: string[];
  waitingTime: string;
}

export const services: Service[] = [
  {
    id: "home-pests",
    title: "مكافحة الحشرات المنزلية",
    description: "القضاء على الصراصير، النمل، الذباب والحشرات المنزلية الأخرى",
    icon: "Bug",
    basePrice: 150,
    pricePerSlot: 200,
    image: "pest control home insects spray",
    waitingTime: "1-2 ساعة",
    features: [
      "رش مبيدات آمنة ومعتمدة",
      "القضاء على الصراصير والنمل",
      "مكافحة الذباب والبعوض",
      "ضمان 3 أشهر على الخدمة",
    ],
  },
  {
    id: "rodents",
    title: "مكافحة الفئران والقوارض",
    description: "حلول فعالة وآمنة للتخلص من الفئران والجرذان",
    icon: "Home",
    basePrice: 200,
    pricePerSlot: 250,
    image: "rodent control rat mouse trap",
    waitingTime: "2-3 ساعات",
    features: [
      "تركيب أجهزة طرد القوارض",
      "استخدام طعوم آمنة",
      "سد الفتحات ونقاط الدخول",
      "ضمان 6 أشهر على الخدمة",
    ],
  },
  {
    id: "termites",
    title: "مكافحة النمل الأبيض",
    description: "حماية منزلك من أضرار النمل الأبيض والأرضة",
    icon: "Shield",
    basePrice: 300,
    pricePerSlot: 400,
    image: "termite control wood protection",
    waitingTime: "3-4 ساعات",
    features: [
      "فحص شامل للمبنى",
      "معالجة التربة والخشب",
      "حقن المبيدات المتخصصة",
      "ضمان سنة كاملة",
    ],
  },
  {
    id: "bed-bugs",
    title: "مكافحة البق والقراد",
    description: "القضاء النهائي على بق الفراش والقراد",
    icon: "Bed",
    basePrice: 250,
    pricePerSlot: 300,
    image: "bed bug treatment spray mattress",
    waitingTime: "2-3 ساعات",
    features: [
      "بخار ساخن لقتل البق",
      "رش مبيدات متخصصة",
      "معالجة الأثاث والمفروشات",
      "زيارة متابعة مجانية",
    ],
  },
  {
    id: "emergency",
    title: "خدمة الطوارئ السريعة",
    description: "استجابة فورية متاحة 24/7 لحالات الطوارئ",
    icon: "Zap",
    basePrice: 350,
    pricePerSlot: 500,
    image: "emergency pest control urgent service",
    waitingTime: "فوري",
    features: [
      "خدمة فورية على مدار الساعة",
      "استجابة خلال ساعة واحدة",
      "معدات متقدمة ومتخصصة",
      "فريق مدرب للطوارئ",
    ],
  },
];
