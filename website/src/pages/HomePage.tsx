import { Link } from "react-router";
import { ClipboardList, Star, TrendingUp, Award, Clock, ChevronLeft, Bug, Home, AlertTriangle } from "lucide-react";
import { getCurrentUser } from "../utils/auth";

export function HomePage() {
  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">AMOURI PLAST</h1>
              <p className="text-sky-200">مكافحة الآفات المحترفة 🦟</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🦟</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <p className="text-sky-200 text-sm mb-1">مرحباً،</p>
            <p className="text-xl font-semibold">{user?.name}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-md mx-auto px-4 -mt-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-5 h-5 text-sky-900" />
            </div>
            <p className="text-2xl font-bold text-sky-900">4.9</p>
            <p className="text-xs text-gray-500">التقييم</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-sky-900" />
            </div>
            <p className="text-2xl font-bold text-sky-900">5K+</p>
            <p className="text-xs text-gray-500">عملية ناجحة</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award className="w-5 h-5 text-sky-900" />
            </div>
            <p className="text-2xl font-bold text-sky-900">100%</p>
            <p className="text-xs text-gray-500">آمن</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <h2 className="text-xl font-bold text-sky-900 mb-4">الإجراءات السريعة</h2>
        <div className="grid grid-cols-2 gap-4">
          <Link
            to="/booking"
            className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
              <ClipboardList className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-1">حجز جديد</h3>
            <p className="text-sm text-sky-200">احجز خدمة المكافحة</p>
          </Link>

          <Link
            to="/my-bookings"
            className="bg-white border-2 border-sky-200 rounded-2xl p-6 shadow-md hover:shadow-lg hover:border-sky-900 transition-all"
          >
            <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-sky-900" />
            </div>
            <h3 className="font-bold text-lg mb-1 text-sky-900">حجوزاتي</h3>
            <p className="text-sm text-gray-600">عرض الحجوزات</p>
          </Link>
        </div>
      </div>

      {/* Popular Services */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-sky-900">الخدمات الأكثر طلباً</h2>
          <Link to="/booking" className="text-sky-900 text-sm font-medium flex items-center gap-1 hover:text-sky-700">
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4 transform rotate-180" />
          </Link>
        </div>

        <div className="space-y-3">
          <Link
            to="/booking/home-pests"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-sky-900"
          >
            <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Bug className="w-6 h-6 text-sky-900" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sky-900 mb-1">مكافحة الحشرات المنزلية</h3>
              <p className="text-sm text-gray-600">صراصير، نمل، ذباب وغيرها</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs bg-sky-100 px-2 py-1 rounded-full text-sky-800">1-2 ساعة</span>
            </div>
          </Link>

          <Link
            to="/booking/rodents"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-sky-900"
          >
            <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Home className="w-6 h-6 text-sky-900" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sky-900 mb-1">مكافحة الفئران والقوارض</h3>
              <p className="text-sm text-gray-600">حلول آمنة وفعالة</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs bg-sky-100 px-2 py-1 rounded-full text-sky-800">2-3 ساعات</span>
            </div>
          </Link>

          <Link
            to="/booking/emergency"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-sky-900"
          >
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sky-900 mb-1">خدمة الطوارئ السريعة</h3>
              <p className="text-sm text-gray-600">متاح 24/7</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs bg-red-100 px-2 py-1 rounded-full text-red-700">فوري</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-md mx-auto px-4 pb-24">
        <h2 className="text-xl font-bold text-sky-900 mb-4">لماذا AMOURI PLAST؟</h2>
        <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white rounded-2xl p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-lg">🛡️</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">مواد آمنة</h3>
              <p className="text-sm text-sky-200">مبيدات معتمدة وآمنة للأطفال والحيوانات</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-lg">⚡</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">خدمة سريعة</h3>
              <p className="text-sm text-sky-200">استجابة فورية وخدمة في نفس اليوم</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-lg">✅</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">ضمان النتائج</h3>
              <p className="text-sm text-sky-200">ضمان على جميع خدماتنا</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
