import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  FileText,
  CheckCircle,
  Building2,
  Heart,
  UtensilsCrossed,
  Building,
  Zap,
  Users
} from "lucide-react";
import { services } from "../data/services";
import { getCurrentUser } from "../utils/auth";
import { saveBooking } from "../utils/booking";

const iconMap: Record<string, any> = {
  Building2,
  Heart,
  UtensilsCrossed,
  Building,
  Zap,
};

export function BookingDetailsPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const service = services.find(s => s.id === serviceId);
  
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    numberOfPeople: 1,
    location: "",
    notes: "",
  });
  
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>الخدمة غير موجودة</p>
      </div>
    );
  }
  
  const Icon = iconMap[service.icon];
  const totalPrice = service.basePrice + (service.pricePerSlot * formData.numberOfPeople);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    saveBooking({
      serviceId: service.id,
      serviceTitle: service.title,
      userId: user.email,
      date: formData.date,
      time: formData.time,
      numberOfPeople: formData.numberOfPeople,
      location: formData.location,
      notes: formData.notes,
      totalPrice,
      status: "pending",
      queueNumber: Math.floor(Math.random() * 100) + 1,
    });
    
    setShowConfirmation(true);
    
    setTimeout(() => {
      navigate("/my-bookings");
    }, 2000);
  };
  
  if (showConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-gray-900" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">تم الحجز بنجاح!</h2>
          <p className="text-gray-600 mb-6">
            سيتم إرسال تفاصيل حجزك ورقم الدور قريباً
          </p>
          <div className="text-sm text-gray-500">
            جاري التحويل إلى صفحة الحجوزات...
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <div className="max-w-md mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/booking")}
            className="flex items-center gap-2 text-white mb-4 hover:opacity-80"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-1">{service.title}</h1>
              <p className="text-gray-300 text-sm">{service.description}</p>
            </div>
          </div>
          
          {/* Service Info */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-sm">وقت الانتظار المتوقع</p>
                <p className="text-white font-bold text-lg">{service.waitingTime}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-300 text-sm">رسوم الحجز</p>
                <p className="text-white font-bold text-lg">{service.pricePerSlot} ريال</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Form */}
      <div className="max-w-md mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Date */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Calendar className="w-5 h-5 text-gray-900" />
              <span>تاريخ الزيارة</span>
            </label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:outline-none text-lg"
            />
          </div>
          
          {/* Time */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Clock className="w-5 h-5 text-gray-900" />
              <span>الوقت المفضل</span>
            </label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:outline-none text-lg"
            />
          </div>
          
          {/* Number of People */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Users className="w-5 h-5 text-gray-900" />
              <span>عدد الأشخاص</span>
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: num })}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.numberOfPeople === num
                      ? "bg-gray-900 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              value={formData.numberOfPeople}
              onChange={(e) => setFormData({ ...formData, numberOfPeople: Number(e.target.value) })}
              className="w-full mt-3 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:outline-none"
              placeholder="أو أدخل عدد الأشخاص"
            />
          </div>
          
          {/* Location */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <MapPin className="w-5 h-5 text-gray-900" />
              <span>الموقع أو الفرع</span>
            </label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:outline-none"
              placeholder="مثال: فرع الرياض - حي النخيل"
            />
          </div>
          
          {/* Notes */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <FileText className="w-5 h-5 text-gray-900" />
              <span>ملاحظات إضافية (اختياري)</span>
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:outline-none resize-none"
              placeholder="أي ملاحظات خاصة..."
            />
          </div>
          
          {/* Price Summary */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 border-2 border-gray-300">
            <h3 className="font-bold text-gray-900 mb-3">ملخص التكلفة</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">رسوم الحجز الأساسية</span>
                <span className="font-medium">{service.basePrice} ريال</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">رسوم لكل شخص</span>
                <span className="font-medium">{service.pricePerSlot} ريال</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">عدد الأشخاص</span>
                <span className="font-medium">{formData.numberOfPeople}</span>
              </div>
              <div className="border-t-2 border-gray-300 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">الإجمالي</span>
                  <span className="text-2xl font-bold text-gray-900">
                    {totalPrice} ريال
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
          >
            تأكيد الحجز
          </button>
        </form>
      </div>
    </div>
  );
}
