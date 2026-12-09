import { useNavigate } from "react-router";
import { Shield, Lock, Eye, Database, Bell, UserX, ChevronRight } from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();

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

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">سياسة الخصوصية</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white rounded-2xl p-5 mb-6 shadow-lg">
          <div className="flex items-start gap-3">
            <Lock className="w-6 h-6 text-white flex-shrink-0 mt-0.5" />
            <p className="text-sm text-sky-100 leading-relaxed">
              نحن في AMOURI PLAST ملتزمون بحماية خصوصيتك وأمن بياناتك الشخصية. هذه السياسة توضح كيف نجمع ونستخدم ونحمي معلوماتك.
            </p>
          </div>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-4">
          {/* Data Collection */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                <Database className="w-5 h-5 text-sky-900" />
              </div>
              <h2 className="text-lg font-bold text-sky-900">البيانات التي نجمعها</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الجوال</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>معلومات الحجز: العنوان، نوع الخدمة، تاريخ ووقت الخدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>بيانات الاستخدام: كيفية تفاعلك مع التطبيق</span>
              </li>
            </ul>
          </div>

          {/* Data Usage */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                <Eye className="w-5 h-5 text-sky-900" />
              </div>
              <h2 className="text-lg font-bold text-sky-900">كيف نستخدم بياناتك</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>تقديم خدمات مكافحة الآفات المطلوبة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>التواصل معك بشأن حجوزاتك ومواعيد الخدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>تحسين جودة الخدمات المقدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>إرسال التحديثات والعروض الخاصة (يمكنك إلغاء الاشتراك)</span>
              </li>
            </ul>
          </div>

          {/* Data Protection */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-sky-900" />
              </div>
              <h2 className="text-lg font-bold text-sky-900">حماية البيانات</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>تخزين آمن باستخدام تقنيات التشفير المتقدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>عدم مشاركة بياناتك مع أطراف ثالثة دون موافقتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>فريق مدرب على أمن المعلومات</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>مراجعة دورية لإجراءات الأمن</span>
              </li>
            </ul>
          </div>

          {/* Your Rights */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                <UserX className="w-5 h-5 text-sky-900" />
              </div>
              <h2 className="text-lg font-bold text-sky-900">حقوقك</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>الوصول إلى بياناتك الشخصية وتحديثها</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>طلب حذف حسابك وبياناتك نهائياً</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>إلغاء الاشتراك في الرسائل التسويقية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-900 font-bold">•</span>
                <span>الاعتراض على معالجة بياناتك في حالات معينة</span>
              </li>
            </ul>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-sky-900" />
              </div>
              <h2 className="text-lg font-bold text-sky-900">الإشعارات</h2>
            </div>
            <p className="text-gray-700 text-sm mr-13">
              نرسل لك إشعارات مهمة حول حجوزاتك ومواعيد الخدمة. يمكنك التحكم في تفضيلات الإشعارات من إعدادات التطبيق.
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-6 bg-sky-50 rounded-2xl p-5 border-2 border-sky-200">
          <h3 className="font-bold text-sky-900 mb-2">لديك أسئلة حول الخصوصية؟</h3>
          <p className="text-sm text-gray-700 mb-3">
            تواصل معنا عبر البريد الإلكتروني:{" "}
            <a href="mailto:privacy@amouriplast.shop" className="text-sky-900 font-bold underline">
              privacy@amouriplast.shop
            </a>
          </p>
          <p className="text-xs text-gray-500">
            آخر تحديث: فبراير 2026
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            © 2026 AMOURI PLAST. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
}
