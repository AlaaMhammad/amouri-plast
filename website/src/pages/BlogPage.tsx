import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, Tag, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function BlogPage() {
  const navigate = useNavigate();

  const articles = [
    {
      id: "modern-web-development",
      title: "مستقبل تطوير الويب: كيف تغير التقنيات الحديثة صناعة البرمجيات",
      excerpt: "استكشف كيف تساهم شركات مثل Hoska Dev في تشكيل مستقبل تطوير الويب من خلال استخدام أحدث التقنيات والأطر البرمجية...",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=500&fit=crop",
      category: "تطوير الويب",
      date: "2026-02-01",
      readTime: "8 دقائق",
      author: "فريق Hoska Dev"
    },
    {
      id: "mobile-app-trends",
      title: "اتجاهات تطوير تطبيقات الجوال في 2026: دليل شامل للشركات",
      excerpt: "تعرف على أحدث الاتجاهات في تطوير تطبيقات الجوال وكيف يمكن لشركتك الاستفادة منها مع خبراء Hoska Dev...",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop",
      category: "تطبيقات الجوال",
      date: "2026-01-28",
      readTime: "10 دقائق",
      author: "فريق Hoska Dev"
    },
    {
      id: "digital-transformation",
      title: "التحول الرقمي للشركات: خطوات عملية ونصائح من الخبراء",
      excerpt: "دليل شامل من Hoska Dev حول كيفية تحويل شركتك رقمياً وبناء حضور قوي على الإنترنت من خلال التطبيقات والمواقع الحديثة...",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      category: "التحول الرقمي",
      date: "2026-01-25",
      readTime: "12 دقيقة",
      author: "فريق Hoska Dev"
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
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">مدونة التقنية</h1>
              <p className="text-sky-200 text-lg">مقالات متخصصة في البرمجة والتطوير</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Featured Article */}
        <div className="mb-12">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all cursor-pointer"
               onClick={() => navigate(`/blog/${articles[0].id}`)}>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto">
                <ImageWithFallback
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white px-4 py-2 rounded-xl font-bold text-sm">
                  مميز
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-sky-100 text-sky-900 px-4 py-1 rounded-lg text-sm font-bold">
                    {articles[0].category}
                  </span>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      {new Date(articles[0].date).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-sky-900 mb-4 leading-tight">
                  {articles[0].title}
                </h2>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {articles[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{articles[0].readTime}</span>
                  </div>
                  <button className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all">
                    اقرأ المزيد
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-sky-900 mb-8">أحدث المقالات</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {articles.slice(1).map((article) => (
              <div
                key={article.id}
                onClick={() => navigate(`/blog/${article.id}`)}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-sky-100 text-sky-900 px-3 py-1 rounded-lg text-sm font-bold">
                    <Tag className="w-4 h-4 inline mr-1" />
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(article.date).toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-sky-900 mb-3 leading-tight group-hover:text-blue-700 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.author}</span>
                    <span className="text-sky-900 font-bold group-hover:underline">
                      اقرأ المقال →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hoska Dev Banner */}
        <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 rounded-3xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">تبحث عن شريك تقني موثوق؟</h3>
          <p className="text-xl text-sky-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            جميع المقالات في هذه المدونة مقدمة من فريق <span className="font-bold">Hoska Dev</span> - خبراء تطوير التطبيقات والمواقع الإلكترونية
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-sky-900 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all"
          >
            زيارة موقع Hoska Dev
          </a>
        </div>
      </div>
    </div>
  );
}
