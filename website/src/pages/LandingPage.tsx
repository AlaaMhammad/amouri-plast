import { useNavigate } from "react-router";
import { 
  Shield, 
  Clock, 
  Award, 
  Phone, 
  Mail,
  MapPin,
  Star,
  CheckCircle,
  Smartphone,
  Globe,
  ChevronLeft,
  Bug,
  Rat,
  Droplet,
  Zap
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function LandingPage() {
  const navigate = useNavigate();

  const services = [
    {
      icon: Bug,
      title: "مكافحة الحشرات المنزلية",
      description: "حلول فعالة للقضاء على جميع أنواع الحشرات المنزلية",
      price: "299 ريال"
    },
    {
      icon: Rat,
      title: "مكافحة الفئران والقوارض",
      description: "خدمات متخصصة للتخلص من القوارض بطرق آمنة",
      price: "449 ريال"
    },
    {
      icon: Droplet,
      title: "مكافحة النمل الأبيض",
      description: "معالجة احترافية لحماية منزلك من النمل الأبيض",
      price: "699 ريال"
    },
    {
      icon: Zap,
      title: "خدمة الطوارئ السريعة",
      description: "استجابة فورية متاحة 24/7 لحالات الطوارئ",
      price: "599 ريال"
    }
  ];

  const testimonials = [
    {
      name: "أحمد المالكي",
      rating: 5,
      comment: "خدمة ممتازة وسريعة! تخلصت من مشكلة الصراصير نهائياً. الفريق محترف جداً ويستخدمون مواد آمنة على الأطفال.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      date: "منذ أسبوعين"
    },
    {
      name: "فاطمة العتيبي",
      rating: 5,
      comment: "تطبيق سهل الاستخدام والحجز كان في غاية السهولة. الفنيين جاؤوا في الموعد المحدد تماماً والنتيجة رائعة.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      date: "منذ 3 أيام"
    },
    {
      name: "محمد السعيد",
      rating: 5,
      comment: "أفضل شركة مكافحة حشرات تعاملت معها. الأسعار معقولة والنتائج مضمونة. أنصح الجميع بالتعامل معهم.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      date: "منذ شهر"
    },
    {
      name: "نورة القحطاني",
      rating: 5,
      comment: "شكراً لفريق العمل المحترم. تعاملهم راقي ج��اً والخدمة ممتازة. تم القضاء على النمل الأبيض بشكل نهائي.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      date: "منذ أسبوع"
    }
  ];

  const stats = [
    { number: "10,000+", label: "عميل راضٍ" },
    { number: "15+", label: "سنة خبرة" },
    { number: "98%", label: "نسبة النجاح" },
    { number: "24/7", label: "دعم متواصل" }
  ];

  const features = [
    {
      icon: Shield,
      title: "مواد آمنة ومرخصة",
      description: "نستخدم مواد معتمدة من وزارة الصحة آمنة للأطفال والحيوانات الأليفة"
    },
    {
      icon: Clock,
      title: "خدمة سريعة",
      description: "نصل إليك في أقل من ساعة في حالات الطوارئ"
    },
    {
      icon: Award,
      title: "ضمان الجودة",
      description: "نقدم ضمان لمدة 6 أشهر على جميع خدماتنا"
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🦟</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-sky-900">AMOURI PLAST</h1>
                <p className="text-xs text-gray-600">مكافحة الآفات المحترفة</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-gray-700 hover:text-sky-900 font-medium transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-sky-900 font-medium transition-colors">آراء العملاء</a>
              <a href="#blog" onClick={(e) => { e.preventDefault(); navigate("/blog"); }} className="text-gray-700 hover:text-sky-900 font-medium transition-colors">المدونة</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); navigate("/contact"); }} className="text-gray-700 hover:text-sky-900 font-medium transition-colors">اتصل بنا</a>
              <button 
                onClick={() => navigate("/login")}
                className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white px-6 py-2 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg"
              >
                تسجيل الدخول
              </button>
            </nav>

            <button 
              onClick={() => navigate("/login")}
              className="md:hidden bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white px-4 py-2 rounded-xl font-bold text-sm"
            >
              دخول
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                حلول احترافية
                <br />
                <span className="text-cyan-300">لمكافحة الآفات</span>
              </h2>
              <p className="text-xl text-sky-100 mb-8 leading-relaxed">
                نوفر لك بيئة نظيفة وآمنة خالية من الحشرات والآفات باستخدام أحدث التقنيات والمواد المعتمدة عالمياً
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={() => navigate("/login")}
                  className="bg-white text-sky-900 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all flex items-center justify-center gap-2"
                >
                  <span>احجز الآن</span>
                  <ChevronLeft className="w-5 h-5 transform rotate-180" />
                </button>
                <button 
                  onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                >
                  حمّل التطبيق
                </button>
              </div>

              <div className="flex items-center gap-8">
                {stats.slice(0, 3).map((stat, index) => (
                  <div key={index}>
                    <p className="text-3xl font-bold text-cyan-300">{stat.number}</p>
                    <p className="text-sm text-sky-200">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="relative z-10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=800&fit=crop"
                  alt="خدمات مكافحة الحشرات"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-full h-full bg-cyan-400 rounded-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-sky-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-sky-900 mb-4">خدماتنا المتميزة</h2>
            <p className="text-xl text-gray-600">حلول شاملة لجميع مشاكل الآفات</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-sky-900 hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-gradient-to-br group-hover:from-sky-950 group-hover:via-blue-900 group-hover:to-cyan-900 transition-all">
                  <service.icon className="w-8 h-8 text-sky-900 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-sky-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-sky-900">{service.price}</p>
                  <button 
                    onClick={() => navigate("/login")}
                    className="text-sky-900 font-bold hover:underline"
                  >
                    احجز الآن
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-sky-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عن خدماتنا</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-sky-900 text-lg">{testimonial.name}</h4>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">{testimonial.date}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App */}
      <section id="download" className="py-20 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">حمّل التطبيق الآن</h2>
              <p className="text-xl text-sky-100 mb-8 leading-relaxed">
                احجز خدماتك بسهولة من خلال تطبيقنا المتوفر على جميع الأجهزة. تتبع حجوزاتك واحصل على عروض حصرية.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="https://play.google.com/store" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-sky-900 px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-2xl transition-all"
                >
                  <Smartphone className="w-6 h-6" />
                  <div className="text-right">
                    <p className="text-xs">متوفر على</p>
                    <p className="text-lg">Google Play</p>
                  </div>
                </a>
                <a 
                  href="https://apps.apple.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-sky-900 px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-2xl transition-all"
                >
                  <Smartphone className="w-6 h-6" />
                  <div className="text-right">
                    <p className="text-xs">متوفر على</p>
                    <p className="text-lg">App Store</p>
                  </div>
                </a>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-300" />
                  <span className="text-sky-100">سهل الاستخدام</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-300" />
                  <span className="text-sky-100">آمن ومحمي</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-300" />
                  <span className="text-sky-100">تتبع فوري</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=600&fit=crop"
                alt="تطبيق الجوال"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Partner Section */}
      <section className="py-16 bg-white border-t-2 border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-sky-900 mb-4">تطوير وتصميم بواسطة</h3>
                <p className="text-xl text-gray-700 mb-6">
                  فريق <span className="font-bold text-sky-900">Hoska Dev</span> - شريكنا التقني المتخصص في تطوير التطبيقات والحلول الرقمية المبتكرة
                </p>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg"
                >
                  <Globe className="w-5 h-5" />
                  <span>زيارة موقع Hoska Dev</span>
                </a>
              </div>
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <Globe className="w-16 h-16 text-sky-900" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">🦟</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">AMOURI PLAST</h3>
                  <p className="text-sm text-gray-400">amouriplast.shop</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                رواد مكافحة الآفات في المملكة. نقدم خدمات احترافية بأعلى معايير الجودة والسلامة.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="text-gray-400 hover:text-white transition-colors">آراء العملاء</a></li>
                <li><button onClick={() => navigate("/blog")} className="text-gray-400 hover:text-white transition-colors">المدونة</button></li>
                <li><button onClick={() => navigate("/contact")} className="text-gray-400 hover:text-white transition-colors">اتصل بنا</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">+966 50 555 1234</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">info@amouriplast.shop</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">الشريك التقني</h4>
              <p className="text-gray-400 mb-4">تم التطوير بواسطة</p>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-white text-sky-900 px-4 py-2 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                Hoska Dev
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2026 AMOURI PLAST. جميع الحقوق محفوظة. | تطوير 
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline mx-1">
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
