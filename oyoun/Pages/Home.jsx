import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { useLanguage } from "@/components/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Hospital, Store, Calendar, Activity, Bell, ArrowLeft, ArrowRight, Star, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { t, isRTL } = useLanguage();
  
  const { data: clinics = [] } = useQuery({
    queryKey: ['clinics'],
    queryFn: () => base44.entities.Clinic.filter({ status: "approved" }, '-created_date', 3),
    initialData: [],
  });

  const services = [
    { title: t('services.clinics'), description: t('services.clinicsDesc'), icon: Hospital, color: "from-sky-500 to-blue-600", url: createPageUrl("Clinics") },
    { title: t('services.stores'), description: t('services.storesDesc'), icon: Store, color: "from-purple-500 to-pink-600", url: createPageUrl("Stores") },
    { title: t('services.products'), description: t('services.productsDesc'), icon: Eye, color: "from-amber-500 to-orange-600", url: createPageUrl("Products") },
    { title: t('services.appointments'), description: t('services.appointmentsDesc'), icon: Calendar, color: "from-green-500 to-emerald-600", url: createPageUrl("MyAppointments") },
    { title: t('services.vision'), description: t('services.visionDesc'), icon: Activity, color: "from-red-500 to-rose-600", url: createPageUrl("MyVision") },
    { title: t('services.news'), description: t('services.newsDesc'), icon: Bell, color: "from-indigo-500 to-violet-600", url: createPageUrl("Announcements") }
  ];

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700">
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full">
              <Eye className="w-6 h-6" />
              <span className="font-semibold">{isRTL ? 'تطبيق عيون للعناية بصحة العيون' : 'Oyoun Eye Care Application'}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{t('home.title')}<br />{t('home.subtitle')}</h1>
            <p className="text-xl md:text-2xl mb-10 text-sky-100 max-w-3xl mx-auto leading-relaxed">{t('home.description')}</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to={createPageUrl("Clinics")}>
                <Button size="lg" className="bg-white text-sky-700 hover:bg-sky-50 font-bold px-8 py-6 text-lg rounded-2xl shadow-2xl">
                  {t('home.exploreClinic')}
                  <ArrowIcon className={`${isRTL ? 'mr-2' : 'ml-2'} w-5 h-5`} />
                </Button>
              </Link>
              <Link to={createPageUrl("MyAppointments")}>
                <Button size="lg" variant="outline" className="border-2 border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 font-bold px-8 py-6 text-lg rounded-2xl">
                  {t('home.bookAppointment')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-sky-50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Services Grid */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('home.ourServices')}</h2>
            <p className="text-lg text-gray-600">{t('home.servicesSubtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {services.map((service, index) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }}>
                <Link to={service.url}>
                  <Card className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden h-full bg-white">
                    <CardContent className="p-8">
                      <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Partner Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mb-20">
          <Card className="border-0 shadow-2xl overflow-hidden bg-gradient-to-br from-green-500 via-emerald-600 to-teal-700">
            <CardContent className="p-12 text-center text-white">
              <div className="max-w-3xl mx-auto">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Hospital className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.partnersTitle')}</h2>
                <p className="text-xl text-green-50 mb-8 leading-relaxed">{t('home.partnersDescription')}</p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-10">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold">{step}</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2">{t(`home.step${step}`)}</h3>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 justify-center">
                  <Link to={createPageUrl("Register")}>
                    <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 font-bold px-10 py-7 text-lg rounded-2xl shadow-2xl">
                      <Hospital className={`w-5 h-5 ${isRTL ? 'ml-3' : 'mr-3'}`} />
                      {t('home.registerClinic')}
                    </Button>
                  </Link>
                  <Link to={createPageUrl("Register")}>
                    <Button size="lg" variant="outline" className="border-2 border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 font-bold px-10 py-7 text-lg rounded-2xl">
                      <Store className={`w-5 h-5 ${isRTL ? 'ml-3' : 'mr-3'}`} />
                      {t('home.registerStore')}
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Featured Clinics */}
        {clinics.length > 0 && (
          <div className="mb-20">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('home.featuredClinics')}</h2>
              </div>
              <Link to={createPageUrl("Clinics")}>
                <Button variant="outline" className="rounded-xl">
                  {t('common.viewAll')}
                  <ArrowIcon className={`${isRTL ? 'mr-2' : 'ml-2'} w-4 h-4`} />
                </Button>
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clinics.map((clinic) => (
                <Card key={clinic.id} className="group hover:shadow-xl transition-all duration-500 border-0 overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-sky-400 to-blue-600 overflow-hidden">
                    {clinic.image_url ? (
                      <img src={clinic.image_url} alt={clinic.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Hospital className="w-20 h-20 text-white/50" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{clinic.name}</h3>
                      {clinic.rating && (
                        <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="text-sm font-semibold text-amber-700">{clinic.rating}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{clinic.city || clinic.location}</span>
                    </div>
                    <Link to={createPageUrl("Clinics")}>
                      <Button className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 rounded-xl">
                        {isRTL ? 'عرض التفاصيل' : 'View Details'}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}