import { useState } from "react";
import { Link } from "react-router";
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import { resetPassword } from "../utils/auth";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const success = resetPassword(email);

    if (success) {
      setSubmitted(true);
    } else {
      setError("البريد الإلكتروني غير مسجل");
    }

    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-sky-900" />
            </div>
            
            <h2 className="text-2xl font-bold text-sky-900 mb-2">
              تم إرسال الرابط!
            </h2>
            
            <p className="text-gray-600 mb-6">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني
            </p>
            
            <div className="bg-sky-50 border-2 border-sky-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-sky-900 font-medium">
                {email}
              </p>
            </div>
            
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-950 via-blue-900 to-cyan-900 text-white px-6 py-3 rounded-xl font-medium hover:shadow-xl transition-all transform hover:scale-105"
            >
              <ArrowLeft className="w-5 h-5" />
              العودة لتسجيل الدخول
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-900 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl border-4 border-sky-300 transform hover:scale-105 transition-transform">
            <span className="text-5xl">🦟</span>
          </div>
          <h1 className="text-4xl font-bold text-sky-900 mb-2 drop-shadow-sm">AMOURI PLAST</h1>
          <p className="text-lg text-sky-700 font-medium">مكافحة الآفات المحترفة</p>
        </div>

        {/* Reset Password Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-sky-900 mb-2 text-center">
            نسيت كلمة المرور؟
          </h2>
          
          <p className="text-gray-600 text-center mb-6">
            سنرسل لك رابط لإعادة تعيين كلمة المرور
          </p>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Mail className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-sky-900 focus:outline-none transition-colors"
                  placeholder="example@email.com"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-sky-950 via-blue-900 to-cyan-900 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 transform hover:scale-[1.02]"
            >
              {loading ? "جاري الإرسال..." : "إرسال رابط إعادة التعيين"}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-gray-600 hover:text-sky-900 text-sm transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>العودة لتسجيل الدخول</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
