import { useNavigate } from "react-router";
import { FileText, ChevronRight, CheckCircle } from "lucide-react";

export function TermsPage() {
  const navigate = useNavigate();

  const sections = [
    {
      title: "1. القبول بالشروط",
      content: "باستخدامك لخدمات Atlas souf، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام الخدمة."
    },
    {
      title: "2. الخدمات المقدمة",
      content: "Atlas souf هي منصة تربط العملاء مع حرفيين مختصين في مجال الحدادة والنجارة. نحن نوفر خدمات متنوعة تشمل: أعمال الحدادة العامة، أعمال النجارة العامة، تركيب الأبواب والدرابزين، صناعة الأثاث المخصص، وخدمات الطوارئ."
    },
    {
      title: "3. الحجز والدفع",
      content: "يتم الحجز من خلال التطبيق بتحديد نوع الخدمة والتاريخ والمدة المطلوبة. السعر النهائي يشمل الأدوات والمواد الأساسية وضريبة القيمة المضافة 15%. الدفع يتم نقداً عند بدء الخدمة أو بعد الانتهاء منها حسب الاتفاق."
    },
    {
      title: "4. سياسة الإلغاء",
      content: "يمكنك إلغاء الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم. الإلغاء خلال 24 ساعة قد يتطلب دفع 25% من قيمة الحجز. عدم الحضور في الموعد المحدد يتطلب دفع 50% من قيمة الحجز."
    },
    {
      title: "5. المسؤولية والضمان",
      content: "جميع الحرفيين لدينا معتمدون ومؤمنون ضد الحوادث. نحن نضمن جودة العمل المنجز، ولكن لا نتحمل مسؤولية الأضرار الناتجة عن سوء استخدام المنتج النهائي أو إهمال العميل في الصيانة الدورية."
    },
    {
      title: "6. حماية البيانات",
      content: "نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية وفقاً لقوانين حماية البيانات في المملكة العربية السعودية. لن يتم مشاركة بياناتك مع أي طرف ثالث دون موافقتك."
    },
    {
      title: "7. السلوك والاستخدام المقبول",
      content: "يجب على المستخدمين التعامل بأدب واحترام مع الحرفيين. أي سلوك غير لائق أو مسيء سيؤدي إلى إيقاف الحساب بشكل فوري. كما يجب توفير عنوان دقيق ومعلومات صحيحة عند الحجز."
    },
    {
      title: "8. حقوق الملكية الفكرية",
      content: "جميع المحتويات والعلامات التجارية والشعارات الموجودة في التطبيق هي ملك لشركة Atlas souf ولا يجوز استخدامها دون إذن كتابي مسبق."
    },
    {
      title: "9. تعديل الشروط",
      content: "نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق."
    },
    {
      title: "10. القانون الواجب التطبيق",
      content: "تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية، وأي نزاع ينشأ عنها يخضع للاختصاص القضائي للمحاكم السعودية."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/profile")}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">الشروط والأحكام</h1>
              <p className="text-emerald-100 text-sm">شروط استخدام الخدمة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 leading-relaxed">
              يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدمات Atlas souf. استخدامك للتطبيق يعني موافقتك على هذه الشروط.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-5"
            >
              <h3 className="font-bold text-gray-900 mb-3 text-lg">
                {section.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-5 text-center">
          <p className="text-sm text-gray-600 mb-2">
            آخر تحديث: 25 يناير 2026
          </p>
          <p className="text-xs text-gray-500">
            © 2026 Atlas souf. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
}
