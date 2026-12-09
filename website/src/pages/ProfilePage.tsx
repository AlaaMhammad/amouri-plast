import { useNavigate } from "react-router";
import { 
  User, 
  Mail, 
  LogOut, 
  Shield, 
  Phone,
  MapPin,
  HelpCircle,
  FileText,
  ChevronLeft,
  Trash2,
  Award,
  Calendar,
  Star
} from "lucide-react";
import { getCurrentUser, logout, deleteAccount } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function ProfilePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };
  
  const confirmDelete = () => {
    const success = deleteAccount();
    if (success) {
      navigate("/login");
    }
  };
  
  if (!user) {
    return null;
  }
  
  const menuItems = [
    {
      icon: User,
      label: "معلومات الحساب",
      description: "عرض وتعديل البيانات الشخصية",
      action: () => navigate("/account-info"),
      color: "bg-sky-100",
      iconColor: "text-sky-900"
    },
    {
      icon: Shield,
      label: "سياسة الخصوصية",
      description: "كيف نحمي بياناتك ونستخدمها",
      action: () => navigate("/privacy"),
      color: "bg-sky-100",
      iconColor: "text-sky-900"
    },
    {
      icon: HelpCircle,
      label: "المساعدة والدعم",
      description: "تواصل معنا للحصول على المساعدة",
      action: () => navigate("/support"),
      color: "bg-sky-100",
      iconColor: "text-sky-900"
    },
    {
      icon: FileText,
      label: "الشروط والأحكام",
      description: "اطلع على شروط الخدمة",
      action: () => navigate("/terms"),
      color: "bg-sky-100",
      iconColor: "text-sky-900"
    },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🦟</span>
            </div>
            <h1 className="text-3xl font-bold">حسابي</h1>
          </div>
        </div>
      </div>

      {/* Profile Card - Overlapping */}
      <div className="max-w-md mx-auto px-4 -mt-16 mb-6">
        <div className="bg-white rounded-3xl shadow-2xl p-6">
          {/* User Info */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-sky-100 shadow-lg flex-shrink-0">
              <ImageWithFallback
                src={user.picture}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-sky-900 mb-1">{user.name}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <Mail className="w-4 h-4" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{user.phone}</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-sky-50 rounded-2xl p-4 text-center border border-sky-100">
              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-5 h-5 text-sky-900" />
              </div>
              <p className="text-2xl font-bold text-sky-900">12</p>
              <p className="text-xs text-gray-600">حجز</p>
            </div>
            <div className="bg-sky-50 rounded-2xl p-4 text-center border border-sky-100">
              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Star className="w-5 h-5 text-sky-900" />
              </div>
              <p className="text-2xl font-bold text-sky-900">4.9</p>
              <p className="text-xs text-gray-600">التقييم</p>
            </div>
            <div className="bg-sky-50 rounded-2xl p-4 text-center border border-sky-100">
              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="w-5 h-5 text-sky-900" />
              </div>
              <p className="text-2xl font-bold text-sky-900">VIP</p>
              <p className="text-xs text-gray-600">العضوية</p>
            </div>
          </div>

          {/* Membership Badge */}
          <div className="bg-gradient-to-r from-sky-950 via-blue-900 to-cyan-900 rounded-2xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sky-200 text-sm">عضو منذ</p>
                <p className="text-white font-bold text-lg">فبراير 2026</p>
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <h2 className="text-xl font-bold text-sky-900 mb-4">الإعدادات</h2>
        <div className="space-y-3">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className="w-full bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all flex items-center gap-4 border border-transparent hover:border-sky-900"
            >
              <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <item.icon className={`w-6 h-6 ${item.iconColor}`} />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-bold text-sky-900 mb-1">{item.label}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400 transform rotate-180" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <button
          onClick={handleLogout}
          className="w-full bg-gradient-to-r from-sky-950 via-blue-900 to-cyan-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>
      </div>

      {/* Delete Account Section */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-red-900 mb-1">حذف الحساب</h3>
              <p className="text-sm text-red-700">سيتم حذف جميع بياناتك وحجوزاتك بشكل دائم</p>
            </div>
          </div>
          <button
            onClick={handleDeleteAccount}
            className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-colors"
          >
            حذف حسابي نهائياً
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-sm w-full">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">تأكيد حذف الحساب</h3>
            <p className="text-gray-600 text-center mb-6">
              هل أنت متأكد من حذف حسابك؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 bg-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-colors"
              >
                حذف نهائياً
              </button>
            </div>
          </div>
        </div>
      )}

      {/* App Branding */}
      <div className="max-w-md mx-auto px-4 mt-8 mb-6 text-center">
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-300 rounded-2xl p-4">
          <div className="w-12 h-12 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg">
            <span className="text-2xl">🦟</span>
          </div>
          <p className="text-sm font-bold text-sky-900">AMOURI PLAST</p>
          <p className="text-xs text-gray-600 mt-1">مكافحة الآفات المحترفة</p>
          <p className="text-xs text-gray-500 mt-2">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}