import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { HelpCircle, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export default function FAQ() {
  const faqs = [
    {
      question: "ما هي منصة عيون؟",
      answer: "منصة عيون هي منصة إلكترونية متخصصة في الربط بين المرضى وعيادات طب العيون ومحلات النظارات المعتمدة. نوفر خدمات حجز المواعيد، حفظ القياسات، والبحث عن أفضل الخدمات في مجال العناية بالعيون."
    },
    {
      question: "كيف يمكنني حجز موعد في عيادة؟",
      answer: "يمكنك حجز موعد بسهولة من خلال تصفح قائمة العيادات، اختيار العيادة المناسبة، ثم النقر على 'حجز موعد' واختيار التاريخ والوقت المناسب."
    },
    {
      question: "هل الخدمة مجانية؟",
      answer: "التسجيل واستخدام المنصة مجاني تماماً. تطبق رسوم الكشف حسب تعرفة كل عيادة."
    },
    {
      question: "كيف أحفظ قياسات نظري؟",
      answer: "بعد تسجيل الدخول، اذهب إلى صفحة 'مقاسات نظري' وأضف قياساتك الجديدة. ستبقى محفوظة في حسابك ويمكنك الرجوع إليها في أي وقت."
    },
    {
      question: "هل يمكنني إلغاء أو تعديل الموعد؟",
      answer: "نعم، يمكنك إلغاء الموعد من خلال صفحة 'مواعيدي'. ننصح بالإلغاء قبل 24 ساعة من الموعد على الأقل."
    },
    {
      question: "كيف أعرف أن العيادة معتمدة؟",
      answer: "جميع العيادات والمحلات المعروضة على المنصة تمر بعملية مراجعة وموافقة من فريقنا للتأكد من اعتمادها وجودة خدماتها."
    },
    {
      question: "هل بياناتي الطبية آمنة؟",
      answer: "نعم، نستخدم أعلى معايير الأمان والتشفير لحماية بياناتك الشخصية والطبية. راجع سياسة الخصوصية لمزيد من التفاصيل."
    },
    {
      question: "كيف يمكنني تسجيل عيادتي أو محلي؟",
      answer: "يمكنك التسجيل كشريك من خلال صفحة 'تسجيل عيادة/محل' من القائمة الرئيسية. سيقوم فريقنا بمراجعة طلبك والموافقة عليه."
    },
    {
      question: "ماذا أفعل إذا واجهت مشكلة تقنية؟",
      answer: "تواصل معنا من خلال صفحة 'اتصل بنا' أو راسلنا على info@oyoun.sa وسنساعدك في حل المشكلة."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <HelpCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">الأسئلة الشائعة</h1>
              <p className="text-gray-600 mt-1">إجابات على أكثر الأسئلة شيوعاً</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Collapsible key={index}>
              <Card className="border-0 shadow-lg overflow-hidden">
                <CollapsibleTrigger className="w-full">
                  <CardContent className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <h3 className="font-bold text-gray-900 text-right flex-1">{faq.question}</h3>
                    <ChevronDown className="w-5 h-5 text-gray-500 transform transition-transform" />
                  </CardContent>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          ))}
        </div>

        <Card className="border-0 shadow-lg mt-8 bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
          <CardContent className="p-8 text-center">
            <HelpCircle className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">لم تجد إجابة لسؤالك؟</h3>
            <p className="mb-4">تواصل معنا وسنكون سعداء بمساعدتك</p>
            <a href={"/Contact"} className="inline-block bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              اتصل بنا
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}