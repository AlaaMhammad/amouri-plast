import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "BK1001",
      serviceId: "home-pests",
      serviceTitle: "مكافحة الحشرات المنزلية",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "10:00",
      numberOfPeople: 1,
      location: "حي النخيل - الرياض",
      notes: "رش صراصير ونمل",
      totalPrice: 350,
      status: "confirmed",
      queueNumber: 23,
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1002",
      serviceId: "rodents",
      serviceTitle: "مكافحة الفئران والقوارض",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "14:30",
      numberOfPeople: 1,
      location: "حي العليا - الرياض",
      notes: "مشكلة فئران في المخزن",
      totalPrice: 450,
      status: "pending",
      queueNumber: 45,
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1003",
      serviceId: "termites",
      serviceTitle: "مكافحة النمل الأبيض",
      userId: userId,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "09:00",
      numberOfPeople: 1,
      location: "حي السليمانية - جدة",
      notes: "معالجة النمل الأبيض - تم بنجاح",
      totalPrice: 700,
      status: "completed",
      queueNumber: 12,
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1004",
      serviceId: "bed-bugs",
      serviceTitle: "مكافحة البق والقراد",
      userId: userId,
      date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "11:00",
      numberOfPeople: 1,
      location: "حي السلام - الدمام",
      notes: "معالجة غرف النوم",
      totalPrice: 550,
      status: "confirmed",
      queueNumber: 8,
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1005",
      serviceId: "emergency",
      serviceTitle: "خدمة الطوارئ السريعة",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "22:30",
      numberOfPeople: 1,
      location: "حي الملز - الرياض",
      notes: "خدمة سريعة وممتازة - حشرات مفاجئة",
      totalPrice: 850,
      status: "completed",
      queueNumber: 1,
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1006",
      serviceId: "home-pests",
      serviceTitle: "مكافحة الحشرات المنزلية",
      userId: userId,
      date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "13:00",
      numberOfPeople: 1,
      location: "حي القدس - الرياض",
      notes: "رش بعوض وذباب",
      totalPrice: 350,
      status: "pending",
      queueNumber: 34,
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1007",
      serviceId: "rodents",
      serviceTitle: "مكافحة الفئران والقوارض",
      userId: userId,
      date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "16:00",
      numberOfPeople: 1,
      location: "حي النسيم - جدة",
      notes: "تركيب طاردات وفخاخ",
      totalPrice: 450,
      status: "confirmed",
      queueNumber: 18,
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1008",
      serviceId: "home-pests",
      serviceTitle: "مكافحة الحشرات المنزلية",
      userId: userId,
      date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "10:30",
      numberOfPeople: 1,
      location: "حي الياسمين - الرياض",
      notes: "مكافحة النمل",
      totalPrice: 350,
      status: "confirmed",
      queueNumber: 7,
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1009",
      serviceId: "termites",
      serviceTitle: "مكافحة النمل الأبيض",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "08:30",
      numberOfPeople: 1,
      location: "حي الربيع - الدمام",
      notes: "فحص وعلاج - تم بنجاح",
      totalPrice: 700,
      status: "completed",
      queueNumber: 15,
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1010",
      serviceId: "bed-bugs",
      serviceTitle: "مكافحة البق والقراد",
      userId: userId,
      date: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "15:00",
      numberOfPeople: 1,
      location: "حي المروج - الخبر",
      notes: "معالجة شاملة",
      totalPrice: 550,
      status: "pending",
      queueNumber: 28,
      createdAt: new Date().toISOString(),
    },
  ];

  return bookings;
};

export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@amouriplast.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  } else {
    // For new users, check if bookings exist
    const existingBookings = localStorage.getItem("bookings");
    if (!existingBookings || existingBookings === "[]") {
      const demoBookings = createDemoBookings(userId);
      localStorage.setItem("bookings", JSON.stringify(demoBookings));
    }
  }
};
