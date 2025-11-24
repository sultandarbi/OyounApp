import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Eye, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

export default function Footer() {
  const { language, isRTL } = useLanguage();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    main: [
      { title: language === 'ar' ? 'الرئيسية' : 'Home', url: createPageUrl("Home") },
      { title: language === 'ar' ? 'العيادات' : 'Clinics', url: createPageUrl("Clinics") },
      { title: language === 'ar' ? 'المحلات' : 'Stores', url: createPageUrl("Stores") },
      { title: language === 'ar' ? 'المنتجات' : 'Products', url: createPageUrl("Products") },
    ],
    legal: [
      { title: language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy', url: createPageUrl("Privacy") },
      { title: language === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions', url: createPageUrl("Terms") },
      { title: language === 'ar' ? 'خريطة الموقع' : 'Sitemap', url: createPageUrl("Sitemap") },
    ],
    support: [
      { title: language === 'ar' ? 'اتصل بنا' : 'Contact Us', url: createPageUrl("Contact") },
      { title: language === 'ar' ? 'الاقتراحات' : 'Suggestions', url: createPageUrl("Suggestions") },
      { title: language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ', url: createPageUrl("FAQ") },
    ]
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-xl">{language === 'ar' ? 'عيون' : 'Oyoun'}</h3>
                <p className="text-xs text-gray-400">{language === 'ar' ? 'العناية بصحة عينيك' : 'Your Eye Care'}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {language === 'ar' 
                ? 'منصتك الموثوقة للعناية بصحة عينيك، نربطك بأفضل العيادات والمحلات المتخصصة'
                : 'Your trusted platform for eye care, connecting you with the best clinics and specialized stores'}
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-sky-500/20 hover:bg-sky-500 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-sky-500/20 hover:bg-sky-500 rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-sky-500/20 hover:bg-sky-500 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Main Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">{language === 'ar' ? 'روابط سريعة' : 'Quick Links'}</h4>
            <ul className="space-y-2">
              {footerLinks.main.map((link) => (
                <li key={link.url}>
                  <Link to={link.url} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">{language === 'ar' ? 'معلومات قانونية' : 'Legal'}</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.url}>
                  <Link to={link.url} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">{language === 'ar' ? 'الدعم' : 'Support'}</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.url}>
                  <Link to={link.url} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2">
              <a href="mailto:worldbareed@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm" dir="ltr">
                <Mail className="w-4 h-4" />
                <span>worldbareed@gmail.com</span>
              </a>
              <a href="tel:+966591778820" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm" dir="ltr">
                <Phone className="w-4 h-4" />
                <span>+966591778820</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>© {currentYear} {language === 'ar' ? 'عيون. جميع الحقوق محفوظة' : 'Oyoun. All rights reserved'}</p>
        </div>
      </div>
    </footer>
  );
}
