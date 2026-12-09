import { Link } from "react-router";
import { Bug, Home, Shield, Zap, ChevronLeft, Bed } from "lucide-react";
import { services } from "../data/services";

const iconMap: Record<string, any> = {
  Bug,
  Home,
  Shield,
  Bed,
  Zap,
};

export function BookingMainPage() {
  const serviceGradients = [
    "from-sky-600 via-blue-700 to-cyan-800", // حشرات منزلية
    "from-sky-700 via-blue-800 to-cyan-900", // فئران
    "from-blue-800 via-cyan-900 to-sky-950", // نمل أبيض
    "from-sky-600 via-cyan-800 to-blue-950", // بق
    "from-cyan-900 via-blue-900 to-sky-950", // طوارئ
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🦟</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">خدمات مكافحة الآفات</h1>
              <p className="text-sky-200 text-sm">اختر الخدمة المناسبة لك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Link
                key={service.id}
                to={`/booking/${service.id}`}
                className="block bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:scale-[1.02]"
              >
                <div className={`relative h-48 bg-gradient-to-br ${serviceGradients[index]}`}>
                  {/* Pattern Overlay */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                  }} />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                  
                  {/* Service Icon */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon className="w-7 h-7 text-sky-900" />
                  </div>

                  {/* Waiting Time Badge */}
                  <div className="absolute bottom-4 left-4 bg-gradient-to-r from-white/95 to-white/90 backdrop-blur-sm text-sky-900 px-4 py-2 rounded-xl shadow-lg border-2 border-white/50">
                    <p className="text-xs text-gray-600">مدة الخدمة</p>
                    <p className="text-xl font-bold">{service.waitingTime}</p>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-sky-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.slice(0, 3).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-sky-900 rounded-full" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-600">السعر الأساسي</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-sky-900">{service.basePrice}</span>
                        <span className="text-sm text-gray-600">ريال</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-sky-900 to-blue-900 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium shadow-md">
                      <span>احجز الآن</span>
                      <ChevronLeft className="w-4 h-4 transform rotate-180" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
