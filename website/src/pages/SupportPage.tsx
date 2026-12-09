import { useNavigate } from "react-router";
import { Phone, Mail, MessageCircle, ChevronRight, HelpCircle } from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();

  const faqs = [
    {
      q: "كيف أحجز خدمة مكافحة الآفات؟",
      a: "يمكنك حجز الخدمة من خلال الضغط على زر \"حجز\" في الشريط السفلي، ثم اختيار نوع الخدمة المناسبة (مكافحة الحشرات، الفئران، النمل الأبيض، البق، أو الطوارئ السريعة) وملء التفاصيل المطلوبة."
    },
    {
      q: "ما هي خدمات المكافحة المتوفرة؟",
      a: "نوفر 5 أنواع من الخدمات: مكافحة الحشرات المنزلية، مكافحة الفئران والقوارض، مكافحة النمل الأبيض، مكافحة البق والقراد، وخدمة الطوارئ السريعة متاحة 24/7."
    },
    {
      q: "هل المبيدات آمنة للأطفال والحيوانات؟",
      a: "نعم، نستخدم مبيدات معتمدة وآمنة 100% للأطفال والحيوانات الأليفة. جميع المواد المستخدمة مطابقة للمواصفات الصحية العالمية."
    },
    {
      q: "ما هي مدة الخدمة؟",
      a: "تختلف مدة الخدمة حسب النوع: الحشرات المنزلية 1-2 ساعة، الفئران 2-3 ساعات، النمل الأبيض 3-4 ساعات، البق 2-3 ساعات، والطوارئ فورية."
    },
    {
      q: "هل يوجد ضمان على الخدمة؟",
      a: "نعم، نوفر ضمان على جميع خدماتنا: 3 أشهر للحشرات، 6 أشهر للفئران، سنة للنمل الأبيض، مع زيارة متابعة مجانية لخدمة البق."
    },
    {
      q: "هل يمكنني إلغاء الحجز؟",
      a: "نعم، يمكنك إلغاء الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة."
    },
    {
      q: "ما هي طرق الدفع المتاحة؟",
      a: "حالياً نوفر الدفع النقدي عند إتمام الخدمة. السعر يشمل المواد والعمالة مع ضمان النتائج."
    },
    {
      q: "هل التطبيق مجاني؟",
      a: "نعم، استخدام تطبيق AMOURI PLAST مجاني تماماً. احجز الخدمة واستمتع بمنزل خالٍ من الآفات."
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "اتصل بنا",
      description: "800-AMOURI (266874)",
      color: "bg-sky-100",
      iconColor: "text-sky-900"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      description: "support@amouriplast.shop",
      color: "bg-sky-100",
      iconColor: "text-sky-900"
    },
    {
      icon: MessageCircle,
      title: "الدردشة المباشرة",
      description: "متاح 24/7",
      color: "bg-sky-100",
      iconColor: "text-sky-900"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/profile")}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-1">المساعدة والدعم</h1>
              <p className="text-sky-200">نحن هنا لمساعدتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 py-6">
        <h2 className="text-xl font-bold text-sky-900 mb-4">تواصل معنا</h2>
        <div className="space-y-3">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className={`${method.color} rounded-2xl p-4 flex items-center gap-4 border-2 border-sky-200`}
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                <method.icon className={`w-6 h-6 ${method.iconColor}`} />
              </div>
              <div>
                <h3 className="font-bold text-sky-900">{method.title}</h3>
                <p className="text-sm text-gray-600">{method.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <h2 className="text-xl font-bold text-sky-900 mb-4">الأسئلة الشائعة</h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md p-4 border border-gray-100">
              <h3 className="font-bold text-sky-900 mb-2 flex items-start gap-2">
                <span className="text-sky-600 flex-shrink-0">س:</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-gray-700 text-sm mr-5">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* App Info */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="mt-8 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white rounded-2xl p-6 text-center shadow-lg">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">🦟</span>
          </div>
          <h3 className="text-xl font-bold mb-1">AMOURI PLAST</h3>
          <p className="text-sky-200 mb-2">مكافحة الآفات المحترفة</p>
          <p className="text-xs text-sky-300">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}