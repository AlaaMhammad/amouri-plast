import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, Share2, ExternalLink, TrendingUp, Target } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function DigitalTransformation() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <button
            onClick={() => navigate("/blog")}
            className="flex items-center gap-2 text-white mb-6 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>العودة للمدونة</span>
          </button>

          <div className="mb-6">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-bold">
              التحول الرقمي
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            التحول الرقمي للشركات: خطوات عملية ونصائح من الخبراء
          </h1>

          <div className="flex items-center gap-6 text-sky-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>25 يناير 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>12 دقيقة قراءة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 -mt-16 mb-12">
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop"
            alt="التحول الرقمي"
            className="w-full h-96 object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
          <div className="prose prose-lg max-w-none text-gray-800">
            <p className="text-xl leading-relaxed mb-8 text-gray-700">
              التحول الرقمي لم يعد خياراً، بل أصبح ضرورة حتمية للشركات التي تريد البقاء والنمو في عصر التكنولوجيا. في هذا الدليل الشامل، يشارك فري�� <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a> خبرته في مساعدة الشركات على التحول الرقمي الناجح.
            </p>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">ما هو التحول الرقمي؟</h2>
            
            <p className="leading-relaxed mb-6">
              التحول الرقمي هو عملية دمج التكنولوجيا الرقمية في جميع جوانب العمل، مما يؤدي إلى تغييرات جذرية في كيفية العمل وتقديم القيمة للعملاء. إنه ليس مجرد شراء برمجيات أو أجهزة جديدة، بل هو تغيير ثقافي شامل يتطلب التحدي المستمر للوضع الراهن.
            </p>

            <p className="leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نعرّف التحول الرقمي على أنه رحلة متكاملة تشمل الأشخاص، العمليات، والتكنولوجيا. لقد ساعدنا العشرات من الشركات في هذه الرحلة، من الشركات الناشئة إلى المؤسسات الكبرى.
            </p>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">لماذا التحول الرقمي مهم الآن؟</h2>

            <p className="leading-relaxed mb-6">
              الإحصائيات تتحدث عن نفسها: 70% من الشركات إما لديها استراتيجية تحول رقمي أو تعمل على واحدة. الشركات التي تستثمر في التحول الرقمي تحقق نمواً أسرع بنسبة 26% من منافسيها.
            </p>

            <div className="bg-sky-50 border-r-4 border-sky-900 p-6 my-8 rounded-lg">
              <p className="text-lg font-semibold text-sky-900 mb-2">📊 حقيقة من Hoska Dev:</p>
              <p className="text-gray-700 leading-relaxed">
                بناءً على تجربتنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، الشركات التي أكملت تحولها الرقمي شهدت زيادة في الكفاءة التشغيلية بنسبة 40% وتحسين رضا العملاء بنسبة 35%.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 1: تقييم الوضع الحالي</h2>

            <p className="leading-relaxed mb-6">
              قبل أن تبدأ رحلة التحول الرقمي، يجب أن تعرف أين أنت الآن. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نبدأ كل مشروع بتقييم شامل للوضع الحالي للشركة.
            </p>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">ما الذي نقيّمه؟</h3>

            <ul className="space-y-4 mb-6 mr-6">
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">البنية التحتية التقنية:</strong>
                  <span className="leading-relaxed"> الأنظمة الحالية، الأجهزة، والبرمجيات المستخدمة.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">العمليات التجارية:</strong>
                  <span className="leading-relaxed"> كيف تتم العمليات حالياً وما هي نقاط الضعف.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">المهارات والكفاءات:</strong>
                  <span className="leading-relaxed"> مدى جاهزية الفريق للتحول الرقمي.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">تجربة العملاء:</strong>
                  <span className="leading-relaxed"> كيف يتفاعل العملاء مع شركتك حالياً.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">البيانات والتحليلات:</strong>
                  <span className="leading-relaxed"> كيف تجمع البيانات وتستخدمها في اتخاذ القرارات.</span>
                </div>
              </li>
            </ul>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 2: تحديد الأهداف والرؤية</h2>

            <p className="leading-relaxed mb-6">
              التحول الرقمي الناجح يبدأ برؤية واضحة. ما الذي تريد تحقيقه؟ هل تريد تحسين تجربة العملاء؟ زيادة الكفاءة؟ فتح قنوات بيع جديدة؟
            </p>

            <p className="leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نعمل مع عملائنا لتحديد أهداف SMART (محددة، قابلة للقياس، قابلة للتحقيق، ذات صلة، ومحددة زمنياً). هذا يضمن أن التحول الرقمي ليس مجرد مشروع تقني، بل استثمار استراتيجي يحقق نتائج ملموسة.
            </p>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">أمثلة على أهداف التحول الرقمي:</h3>

            <ul className="space-y-3 mb-6 mr-6">
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">زيادة المبيعات عبر الإنترنت بنسبة 50% خلال 12 شهراً</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">تقليل وقت معالجة الطلبات من 3 أيام إلى 24 ساعة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">تحسين درجة رضا العملاء (NPS) بمقدار 20 نقطة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">أتمتة 70% من العمليات اليدوية المتكررة</span>
              </li>
            </ul>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 3: بناء الحضور الرقمي</h2>

            <p className="leading-relaxed mb-6">
              الحضور الرقمي القوي هو أساس التحول الرقمي. هذا يشمل الموقع الإلكتروني، تطبيقات الجوال، ووسائل التواصل الاجتماعي.
            </p>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">موقع إلكتروني احترافي:</h3>

            <p className="leading-relaxed mb-6">
              موقعك الإلكتروني هو واجهتك الرقمية. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نبني مواقع لا تبدو جميلة فحسب، بل أيضاً تحقق النتائج. نركز على:
            </p>

            <ul className="space-y-3 mb-6 mr-6">
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>التصميم المتجاوب:</strong> يعمل بسلاسة على جميع الأجهزة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>السرعة:</strong> تحميل سريع لتجربة مستخدم أفضل</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>SEO:</strong> تحسين لمحركات البحث للظهور في النتائج الأولى</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>التحويل:</strong> تصميم يشجع الزوار على اتخاذ إجراء</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">تطبيقات الجوال:</h3>

            <p className="leading-relaxed mb-6">
              مع أكثر من 60% من التصفح يتم عبر الهواتف الذكية، تطبيق الجوال لم يعد رفاهية. فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a> متخصص في بناء تطبيقات جوال تفاعلية تربط شركتك بعملائك بطريقة فعالة.
            </p>

            <p className="leading-relaxed mb-6">
              نستخدم تقنيات حديثة مثل React Native وFlutter لبناء تطبيقات تعمل على iOS وAndroid من كود واحد، مما يوفر الوقت والتكلفة.
            </p>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 4: أتمتة العمليات</h2>

            <p className="leading-relaxed mb-6">
              الأتمتة هي قلب التحول الرقمي. من إدارة علاقات العملاء (CRM) إلى أنظمة تخطيط موارد المؤسسات (ERP)، الأتمتة تحرر فريقك للتركيز على المهام الاستراتيجية.
            </p>

            <p className="leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نساعد الشركات على اختيار وتنفيذ الأنظمة المناسبة. سواء كنت بحاجة إلى:
            </p>

            <ul className="space-y-3 mb-6 mr-6">
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">نظام CRM لإدارة العملاء</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">نظام ERP لإدارة الموارد</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">أدوات التسويق الآلي</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">أنظمة إدارة المحتوى (CMS)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">منصات التجارة الإلكترونية</span>
              </li>
            </ul>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 5: البيانات والتحليلات</h2>

            <p className="leading-relaxed mb-6">
              البيانات هي النفط الجديد، لكنها قيمة فقط إذا كنت تعرف كيف تستخدمها. التحول الرقمي يعني التحول إلى شركة مدفوعة بالبيانات.
            </p>

            <p className="leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نساعد الشركات على بناء بنية تحتية للبيانات تشمل:
            </p>

            <ul className="space-y-3 mb-6 mr-6">
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>جمع البيانات:</strong> من جميع نقاط التفاعل مع العملاء</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>تخزين البيانات:</strong> بطريقة آمنة ومنظمة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>تحليل البيانات:</strong> لاستخراج رؤى قيمة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed"><strong>التصور:</strong> لوحات معلومات تفاعلية لفهم البيانات</span>
              </li>
            </ul>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 6: تدريب الفريق وإدارة التغيير</h2>

            <p className="leading-relaxed mb-6">
              التكنولوجيا وحدها لا تكفي. التحول الرقمي الناجح يتطلب فريقاً جاهزاً ومتحمساً للتغيير. مقاومة التغيير هي أكبر عائق أمام التحول الرقمي.
            </p>

            <p className="leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، لا نقدم فقط الحلول التقنية، بل أيضاً نساعد في إدارة التغيير من خلال:
            </p>

            <ul className="space-y-3 mb-6 mr-6">
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">ورش عمل تدريبية مخصصة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">مواد تعليمية وأدلة استخدام</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">دعم مستمر بعد الإطلاق</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <span className="leading-relaxed">بناء ثقافة رقمية داخل المؤسسة</span>
              </li>
            </ul>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 7: الأمان السيبراني</h2>

            <p className="leading-relaxed mb-6">
              مع التحول الرقمي تزداد المخاطر الأمنية. حماية بيانات شركتك وعملائك يجب أن تكون أولوية قصوى.
            </p>

            <p className="leading-relaxed mb-6">
              فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a> يطبق أفضل ممارسات الأمان في كل مشروع، من التشفير إلى المصادقة متعددة العوامل والنسخ الاحتياطي التلقائي.
            </p>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخطوة 8: القياس والتحسين المستمر</h2>

            <p className="leading-relaxed mb-6">
              التحول الرقمي ليس مشروعاً لم��ة واحدة، بل هو رحلة مستمرة. يجب قياس النتائج بانتظام وإجراء تحسينات مستمرة.
            </p>

            <p className="leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نؤمن بالتحسين المستمر. نراقب الأداء، نجمع التغذية الراجعة، ونقوم بتحديثات منتظمة لضمان أن الحلول الرقمية تواصل تقديم القيمة.
            </p>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">التحديات الشائعة وكيفية التغلب عليها</h2>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">1. مقاومة التغيير</h3>
            <p className="leading-relaxed mb-6">
              <strong>الحل:</strong> التواصل الواضح، إشراك الفريق من البداية، وإظهار النتائج السريعة لكسب الثقة.
            </p>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">2. نقص المهارات التقنية</h3>
            <p className="leading-relaxed mb-6">
              <strong>الحل:</strong> التدريب المستمر والشراكة مع خبراء مثل <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a> الذين يقدمون الدعم والتدريب.
            </p>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">3. القيود المالية</h3>
            <p className="leading-relaxed mb-6">
              <strong>الحل:</strong> البدء بمشاريع صغيرة ذات تأثير كبير (Quick Wins) وتوسعة التحول تدريجياً.
            </p>

            <h3 className="text-2xl font-bold text-sky-900 mt-8 mb-4">4. الأنظمة القديمة (Legacy Systems)</h3>
            <p className="leading-relaxed mb-6">
              <strong>الحل:</strong> التحديث التدريجي والتكامل مع الأنظمة الجديدة بدلاً من الاستبدال الكامل.
            </p>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">قصص نجاح من Hoska Dev</h2>

            <p className="leading-relaxed mb-6">
              على مدار السنوات، ساعدنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a> العديد من الشركات على تحقيق تحول رقمي ناجح:
            </p>

            <ul className="space-y-4 mb-6 mr-6">
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">شركة تجزئة:</strong>
                  <span className="leading-relaxed"> زيادة المبيعات عبر الإنترنت بنسبة 200% خلال 6 أشهر من إطلاق تطبيق الجوال ومتجر إلكتروني جديد.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">مؤسسة خدمية:</strong>
                  <span className="leading-relaxed"> تقليل وقت معالجة الطلبات من 5 أيام إلى 12 ساعة من خلال أتمتة العمليات.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-900 font-bold text-xl">•</span>
                <div>
                  <strong className="text-sky-900">شركة صناعية:</strong>
                  <span className="leading-relaxed"> تحسين الكفاءة التشغيلية بنسبة 45% من خلال نظام ERP م��صص.</span>
                </div>
              </li>
            </ul>

            <h2 className="text-3xl font-bold text-sky-900 mt-12 mb-6">الخلاصة: ابدأ رحلتك الرقمية اليوم</h2>

            <p className="leading-relaxed mb-6">
              التحول الرقمي قد يبدو مهمة ضخمة، لكن مع الشريك المناسب، يصبح الأمر أسهل بكثير. لا تحتاج إلى القيام بكل شيء مرة واحدة. ابدأ صغيراً، احتفل بالانتصارات السريعة، وتوسع تدريجياً.
            </p>

            <p className="leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-sky-900 font-bold hover:underline">Hoska Dev</a>، نحن أكثر من مجرد مزود تقني. نحن شريكك في رحلة التحول الرقمي. من الاستشارة الأولية إلى التنفيذ والدعم المستمر، نحن معك في كل خطوة.
            </p>

            <div className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white rounded-2xl p-8 mt-12">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="w-8 h-8" />
                جاهز لتحويل شركتك رقمياً؟
              </h3>
              <p className="text-sky-100 mb-6 leading-relaxed text-lg">
                احجز استشارة مجانية مع فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-300 font-bold hover:underline">Hoska Dev</a> اليوم. سنساعدك على وضع خطة واضحة للتحول الرقمي تناسب احتياجات وميزانية شركتك.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-sky-900 px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
                >
                  <TrendingUp className="w-5 h-5" />
                  ابدأ التحول الآن
                  <ExternalLink className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
                >
                  تابعنا على Facebook
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Share & Back */}
        <div className="mt-8 flex items-center gap-4">
          <span className="text-gray-600 font-semibold">شارك المقال:</span>
          <button className="bg-white px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            <span>مشاركة</span>
          </button>
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => navigate("/blog")}
            className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 text-white px-8 py-4 rounded-2xl font-bold hover:opacity-90 transition-all inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            العودة إلى المدونة
          </button>
        </div>
      </article>
    </div>
  );
}
