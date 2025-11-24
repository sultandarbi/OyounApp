import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Hospital, Store } from "lucide-react";

export default function Register() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">انضم إلى منصة عيون</h1>
          <p className="text-gray-600 text-lg">اختر نوع حسابك لبدء التسجيل</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group h-full">
            <CardContent className="p-8 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-sky-400 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Hospital className="w-14 h-14 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">عيادة / مستشفى</h3>
              <p className="text-gray-600 leading-relaxed mb-6">سجل عيادتك أو مستشفاك المتخصص في طب العيون واحصل على حجوزات من العملاء</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group h-full">
            <CardContent className="p-8 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Store className="w-14 h-14 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">محل نظارات</h3>
              <p className="text-gray-600 leading-relaxed mb-6">سجل محل النظارات الخاص بك وعرض منتجاتك على آلاف العملاء</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}