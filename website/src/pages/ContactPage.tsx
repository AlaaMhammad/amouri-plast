import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  User,
  MessageSquare
} from "lucide-react";

export function ContactPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // في تطبيق حقيقي، سيتم إرسال البيانات إلى الخادم
    console.log("Form submitted:", formData);
    setSubmitted(true);
    
    // إعادة تعيين النموذج بعد 3 ثواني
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "اتصل بنا",
      details: ["+966 50 555 1234", "+966 50 555 5678"],
      color: "bg-blue-100 text-blue-900"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      details: ["info@amouriplast.shop", "support@amouriplast.shop"],
      color: "bg-cyan-100 text-cyan-900"
    },
    {
      icon: MapPin,
      title: "العنوان",
      details: ["الرياض، المملكة العربية السعودية", "حي النخيل، شارع الملك فهد"],
      color: "bg-sky-100 text-sky-900"
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      details: ["السبت - الخميس: 8 صباحاً - 8 مساءً", "الجمعة: مغلق"],
      color: "bg-indigo-100 text-indigo-900"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white mb-6 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>العودة للرئيسية</span>
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">اتصل بنا</h1>
              <p className="text-sky-200 text-lg">نحن هنا للإجابة على استفساراتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-sky-900 mb-6">أرسل رسالة</h2>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">تم إرسال رسالتك بنجاح!</h3>
                <p className="text-gray-600">سنتواصل معك في أقرب وقت ممكن</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-semibold">
                    <User className="w-5 h-5 text-sky-900" />
                    <span>الاسم الكامل</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-sky-900 focus:outline-none transition-colors"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-semibold">
                    <Mail className="w-5 h-5 text-sky-900" />
                    <span>البريد الإلكتروني</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-sky-900 focus:outline-none transition-colors"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-semibold">
                    <Phone className="w-5 h-5 text-sky-900" />
                    <span>رقم الجوال</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-sky-900 focus:outline-none transition-colors"
                    placeholder="+966 5X XXX XXXX"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-semibold">
                    <MessageSquare className="w-5 h-5 text-sky-900" />
                    <span>الموضوع</span>
                  </label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-sky-900 focus:outline-none transition-colors"
                  >
                    <option value="">اختر الموضوع</option>
                    <option value="service">استفسار عن خدمة</option>
                    <option value="booking">حجز خدمة</option>
                    <option value="complaint">شكوى</option>
                    <option value="suggestion">اقتراح</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-semibold">
                    <MessageSquare className="w-5 h-5 text-sky-900" />
                    <span>الرسالة</span>
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-sky-900 focus:outline-none transition-colors resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  <span>إرسال الرسالة</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-sky-900 mb-6">معلومات التواصل</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                يسعدنا التواصل معك! فريقنا جاهز للرد على استفساراتك ومساعدتك في الحصول على أفضل خدمات مكافحة الآفات.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                    <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <info.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600 text-sm leading-relaxed">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Response */}
            <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 rounded-3xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">استجابة سريعة</h3>
              <p className="text-sky-100 mb-6 leading-relaxed">
                نضمن الرد على جميع الاستفسارات خلال 24 ساعة. في حالات الطوارئ، نحن متاحون على مدار الساعة.
              </p>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-sky-200">خط الطوارئ 24/7</p>
                  <p className="text-xl font-bold">+966 50 555 0000</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-semibold">خريطة الموقع</p>
                  <p className="text-gray-500 text-sm">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 bg-white rounded-3xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-sky-900 mb-8 text-center">الأسئلة الشائعة</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-bold text-sky-900 mb-2 text-lg">كم يستغرق الرد على استفساري؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نرد على جميع الاستفسارات خلال 24 ساعة كحد أقصى. في أوقات العمل، عادة ما يكون الرد خلال ساعات قليلة.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-bold text-sky-900 mb-2 text-lg">هل يمكنني الحجز عبر الهاتف؟</h3>
              <p className="text-gray-600 leading-relaxed">
                بالتأكيد! يمكنك الاتصال بنا على الأرقام المذكورة أعلاه أو استخدام التطبيق للحجز الفوري.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-bold text-sky-900 mb-2 text-lg">هل تقدمون خدمة الطوارئ؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نعم، نوفر خدمة طوارئ على مدار الساعة لمعالجة الحالات العاجلة من الآفات والحشرات.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-bold text-sky-900 mb-2 text-lg">ما هي المناطق التي تخدمونها؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نقدم خدماتنا في جميع أنحاء الرياض والمناطق المحيطة. اتصل بنا للتأكد من تغطية منطقتك.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
