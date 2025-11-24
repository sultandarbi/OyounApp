import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Hospital, MapPin, Phone, Star, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Clinics() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const { data: clinics = [], isLoading } = useQuery({
    queryKey: ['clinics'],
    queryFn: () => base44.entities.Clinic.filter({ status: "approved" }, '-rating'),
    initialData: [],
  });

  const filteredClinics = clinics.filter(clinic => 
    clinic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    clinic.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    clinic.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Hospital className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">العيادات والمستشفيات</h1>
              <p className="text-gray-600 mt-1">اختر أفضل مركز متخصص في طب العيون</p>
            </div>
          </div>
        </div>

        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input placeholder="ابحث عن عيادة أو مدينة..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pr-12 py-6 rounded-xl" />
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <div className="text-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div></div>
        ) : filteredClinics.length === 0 ? (
          <Card className="border-0 shadow-lg"><CardContent className="p-16 text-center"><Hospital className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد نتائج</h3></CardContent></Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClinics.map((clinic) => (
              <Link key={clinic.id} to={`${createPageUrl("ClinicDetails")}?id=${clinic.id}`}>
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden h-full cursor-pointer">
                  <div className="relative h-56 bg-gradient-to-br from-sky-400 to-blue-600 overflow-hidden">
                    {clinic.image_url ? (
                      <img src={clinic.image_url} alt={clinic.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Hospital className="w-24 h-24 text-white/30" /></div>
                    )}
                    {clinic.rating && (
                      <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/95 px-3 py-1.5 rounded-full shadow-lg">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-sm font-bold text-gray-900">{clinic.rating}</span>
                      </div>
                    )}
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-gray-900">{clinic.name}</h3>
                    {clinic.description && <p className="text-sm text-gray-600 line-clamp-2">{clinic.description}</p>}
                    
                    <div className="space-y-2">
                      {clinic.city && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4 text-sky-600" />
                          <span className="text-sm">{clinic.city}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4 text-sky-600" />
                        <span className="text-sm">{clinic.phone}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}