import { useState, useEffect } from "react";
import { Link } from "react-router";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Package,
  Users,
  Hash,
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { getUserBookings, Booking, cancelBooking } from "../utils/booking";

const statusConfig = {
  all: {
    label: "الكل",
    icon: Package,
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
  },
  pending: {
    label: "قيد الانتظار",
    icon: Clock,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
  },
  confirmed: {
    label: "مؤكد",
    icon: CheckCircle,
    color: "text-gray-900",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
  },
  completed: {
    label: "مكتمل",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
  },
  cancelled: {
    label: "ملغي",
    icon: XCircle,
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
};

export function MyBookingsPage() {
  const user = getCurrentUser();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"all" | Booking["status"]>("all");
  
  useEffect(() => {
    if (user) {
      const userBookings = getUserBookings(user.email);
      setBookings(userBookings.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    }
  }, [user?.email]);
  
  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter(b => b.status === filter);
  
  const handleCancelBooking = (id: string) => {
    if (confirm("هل أنت متأكد من إلغاء هذا الحجز؟")) {
      cancelBooking(id);
      // Reload bookings
      if (user) {
        const userBookings = getUserBookings(user.email);
        setBookings(userBookings.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ));
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🦟</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">حجوزاتي</h1>
              <p className="text-sky-200">إدارة جميع حجوزاتك في مكان واحد</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="bg-white rounded-2xl shadow-md p-2 flex gap-2 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === "all"
                ? "bg-gray-900 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            الكل ({bookings.length})
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === "pending"
                ? "bg-gray-900 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            قيد الانتظار ({bookings.filter(b => b.status === "pending").length})
          </button>
          <button
            onClick={() => setFilter("confirmed")}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === "confirmed"
                ? "bg-gray-900 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            مؤكد ({bookings.filter(b => b.status === "confirmed").length})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === "completed"
                ? "bg-gray-900 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            مكتمل ({bookings.filter(b => b.status === "completed").length})
          </button>
        </div>
      </div>
      
      {/* Bookings List */}
      <div className="max-w-md mx-auto px-4 pb-24">
        {filteredBookings.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              لا توجد حجوزات
            </h3>
            <p className="text-gray-600 mb-6">
              {filter === "all" 
                ? "لم تقم بأي حجوزات بعد"
                : `لا توجد حجوزات ${statusConfig[filter].label}`
              }
            </p>
            <Link
              to="/booking"
              className="inline-block bg-gradient-to-r from-sky-950 via-blue-900 to-cyan-900 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
            >
              احجز الآن
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const StatusIcon = statusConfig[booking.status].icon;
              return (
                <div
                  key={booking.id}
                  className={`bg-white rounded-2xl shadow-md overflow-hidden border-2 ${statusConfig[booking.status].borderColor}`}
                >
                  {/* Header */}
                  <div className={`${statusConfig[booking.status].bgColor} p-4 border-b-2 ${statusConfig[booking.status].borderColor}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {booking.serviceTitle}
                        </h3>
                        <div className="flex items-center gap-2">
                          <StatusIcon className={`w-4 h-4 ${statusConfig[booking.status].color}`} />
                          <span className={`text-sm font-medium ${statusConfig[booking.status].color}`}>
                            {statusConfig[booking.status].label}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">رقم الحجز</p>
                        <p className="font-bold text-gray-900">{booking.id}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Details */}
                  <div className="p-4 space-y-3">
                    {/* Queue Number */}
                    <div className="flex items-center gap-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-4">
                      <Hash className="w-5 h-5" />
                      <div>
                        <p className="text-xs text-gray-300">رقم الدور</p>
                        <p className="text-2xl font-bold">{booking.queueNumber}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-700">
                      <Calendar className="w-5 h-5 text-gray-900" />
                      <div>
                        <p className="text-xs text-gray-500">التاريخ</p>
                        <p className="font-medium">{new Date(booking.date).toLocaleDateString('ar-SA')}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-700">
                      <Clock className="w-5 h-5 text-gray-900" />
                      <div>
                        <p className="text-xs text-gray-500">الوقت</p>
                        <p className="font-medium">{booking.time}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-700">
                      <MapPin className="w-5 h-5 text-gray-900" />
                      <div>
                        <p className="text-xs text-gray-500">الموقع</p>
                        <p className="font-medium">{booking.location}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-700">
                      <Users className="w-5 h-5 text-gray-900" />
                      <div>
                        <p className="text-xs text-gray-500">عدد الأشخاص</p>
                        <p className="font-medium">{booking.numberOfPeople}</p>
                      </div>
                    </div>
                    
                    {booking.notes && (
                      <div className="bg-gray-50 rounded-xl p-3">
                        <p className="text-xs text-gray-500 mb-1">ملاحظات</p>
                        <p className="text-sm text-gray-700">{booking.notes}</p>
                      </div>
                    )}
                    
                    {/* Price */}
                    <div className="flex items-center justify-between pt-3 border-t-2 border-gray-100">
                      <span className="text-gray-600">الإجمالي</span>
                      <span className="text-2xl font-bold text-gray-900">
                        {booking.totalPrice} ريال
                      </span>
                    </div>
                    
                    {/* Cancel Button */}
                    {(booking.status === "pending" || booking.status === "confirmed") && (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="w-full bg-red-50 text-red-600 py-3 rounded-xl font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                      >
                        <XCircle className="w-5 h-5" />
                        <span>إلغاء الحجز</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}