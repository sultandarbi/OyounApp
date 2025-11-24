import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Hospital, MapPin, Phone, Mail, Clock, Star, Calendar, ArrowRight } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ClinicDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const clinicId = urlParams.get('id');

  const { data: clinic, isLoading } = useQuery({
    queryKey: ['clinic', clinicId],
    queryFn: async () => {
      const clinics = await base44.entities.Clinic.filter({ id: clinicId });
      return clinics[0];
    },
    enabled: !!clinicId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-sky-600"></div>
      </div>
    );
  }

  if (!clinic) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 flex items-center justify-center p-6">
        <Card className="border-0 shadow-2xl max-w-md w-full">
          <CardContent className="p-10 text-center">
            <Hospital className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">العيادة غير موجودة</h3>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="relative h-96 rounded-3xl overflow-hidden mb-8 shadow-2xl">
          {clinic.image_url ? (
            <img src={clinic.image_url} alt={clinic.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
              <Hospital className="w-32 h-32 text-white/30" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-white/20 backdrop-blur-sm text-white border-0 text-base px-4 py-2">
                {clinic.type === 'hospital' ? 'مستشفى' : clinic.type === 'clinic' ? 'عيادة' : 'مركز عيون'}
              </Badge>
              {clinic.rating && (
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-lg">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="text-lg font-bold">{clinic.rating}</span>
                </div>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{clinic.name}</h1>
            <div className="flex items-center gap-2 text-lg">
              <MapPin className="w-5 h-5" />
              <span>{clinic.city || clinic.location}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            {clinic.description && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">نبذة عن العيادة</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed text-lg">{clinic.description}</p>
                </CardContent>
              </Card>
            )}

            {/* Services */}
            {clinic.services && clinic.services.length > 0 && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">الخدمات المتوفرة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {clinic.services.map((service, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-sky-50 rounded-xl">
                        <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center">
                          <Hospital className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-medium text-gray-900">{service}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Gallery */}
            {clinic.images && clinic.images.length > 0 && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">معرض الصور</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {clinic.images.map((image, index) => (
                      <div key={index} className="relative h-48 rounded-xl overflow-hidden group">
                        <img src={image} alt={`${clinic.name} ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Map */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">الموقع على الخريطة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 rounded-xl overflow-hidden">
                  <MapContainer center={[24.7136, 46.6753]} zoom={13} className="h-full w-full">
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' />
                    <Marker position={[24.7136, 46.6753]}>
                      <Popup>{clinic.name}</Popup>
                    </Marker>
                  </MapContainer>
                </div>
                <p className="text-gray-600 mt-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {clinic.location}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card className="border-0 shadow-lg sticky top-6">
              <CardHeader className="bg-gradient-to-br from-sky-500 to-blue-600 text-white rounded-t-xl">
                <CardTitle className="text-xl">معلومات التواصل</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-sky-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">رقم الهاتف</p>
                    <a href={`tel:${clinic.phone}`} className="text-lg font-semibold text-gray-900 hover:text-sky-600">
                      {clinic.phone}
                    </a>
                  </div>
                </div>

                {clinic.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-sky-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500 mb-1">البريد الإلكتروني</p>
                      <a href={`mailto:${clinic.email}`} className="text-lg font-semibold text-gray-900 hover:text-sky-600">
                        {clinic.email}
                      </a>
                    </div>
                  </div>
                )}

                {clinic.working_hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-sky-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500 mb-1">ساعات العمل</p>
                      <p className="text-lg font-semibold text-gray-900">{clinic.working_hours}</p>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t">
                  <Link to={`${createPageUrl("MyAppointments")}?clinic=${clinic.id}`}>
                    <Button className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 py-6 text-lg rounded-xl shadow-lg">
                      <Calendar className="w-5 h-5 ml-2" />
                      احجز موعد الآن
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}