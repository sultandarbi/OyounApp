import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Upload, Activity, Calendar, Eye } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { format } from "date-fns";

export default function Profile() {
  const [user, setUser] = React.useState(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const { t } = useLanguage();
  const [formData, setFormData] = React.useState({
    full_name: "",
    phone: "",
    city: "",
    profile_image: ""
  });

  const queryClient = useQueryClient();

  React.useEffect(() => {
    base44.auth.me().then(u => {
      setUser(u);
      setFormData({
        full_name: u.full_name || "",
        phone: u.phone || "",
        city: u.city || "",
        profile_image: u.profile_image || ""
      });
    }).catch(() => {
      base44.auth.redirectToLogin(window.location.pathname);
    });
  }, []);

  const { data: visionRecords = [] } = useQuery({
    queryKey: ['user-vision-records', user?.email],
    queryFn: async () => {
      if (!user) return [];
      return await base44.entities.VisionRecord.filter({ owner_email: user.email }, '-date', 3);
    },
    enabled: !!user,
    initialData: [],
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ['user-appointments', user?.email],
    queryFn: async () => {
      if (!user) return [];
      return await base44.entities.Appointment.filter({ user_email: user.email }, '-created_date', 3);
    },
    enabled: !!user,
    initialData: [],
  });

  const updateMutation = useMutation({
    mutationFn: (data) => base44.auth.updateMe(data),
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setFormData({ ...formData, profile_image: file_url });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-6">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <User className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{t('profile.title')}</h1>
              <p className="text-gray-600 mt-1">{t('profile.subtitle')}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Info Card */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-t-xl">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{t('profile.personalInfo')}</CardTitle>
                  <Button variant="ghost" onClick={() => setIsEditing(!isEditing)} className="text-white hover:bg-white/20">
                    {isEditing ? t('common.cancel') : t('common.edit')}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {isEditing ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex flex-col items-center gap-4 mb-6">
                      <div className="relative">
                        {formData.profile_image ? (
                          <img src={formData.profile_image} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-indigo-100" />
                        ) : (
                          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
                            <User className="w-16 h-16 text-white" />
                          </div>
                        )}
                        <label className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg cursor-pointer hover:bg-gray-50">
                          <Upload className="w-5 h-5 text-indigo-600" />
                          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                      </div>
                    </div>

                    <div>
                      <Label>{t('profile.fullName')}</Label>
                      <Input value={formData.full_name} onChange={(e) => setFormData({...formData, full_name: e.target.value})} className="rounded-xl" required />
                    </div>

                    <div>
                      <Label>{t('profile.phone')}</Label>
                      <Input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="rounded-xl" placeholder="05xxxxxxxx" />
                    </div>

                    <div>
                      <Label>{t('profile.city')}</Label>
                      <Input value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="rounded-xl" placeholder={t('profile.city')} />
                    </div>

                    <Button type="submit" className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl">
                      {t('profile.updateProfile')}
                    </Button>
                  </form>
                ) : (
                  <div className="space-y-6">
                    <div className="flex flex-col items-center gap-4 mb-6">
                      {user.profile_image ? (
                        <img src={user.profile_image} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-indigo-100" />
                      ) : (
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
                          <User className="w-16 h-16 text-white" />
                        </div>
                      )}
                      <h2 className="text-2xl font-bold text-gray-900">{user.full_name}</h2>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                        <Mail className="w-5 h-5 text-indigo-600" />
                        <div>
                          <p className="text-xs text-gray-500">{t('profile.email')}</p>
                          <p className="font-semibold text-gray-900">{user.email}</p>
                        </div>
                      </div>

                      {user.phone && (
                        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                          <Phone className="w-5 h-5 text-indigo-600" />
                          <div>
                            <p className="text-xs text-gray-500">{t('profile.phone')}</p>
                            <p className="font-semibold text-gray-900">{user.phone}</p>
                          </div>
                        </div>
                      )}

                      {user.city && (
                        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                          <MapPin className="w-5 h-5 text-indigo-600" />
                          <div>
                            <p className="text-xs text-gray-500">{t('profile.city')}</p>
                            <p className="font-semibold text-gray-900">{user.city}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            {/* Vision Records */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-red-600" />
                  {t('profile.visionHistory')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {visionRecords.length === 0 ? (
                  <p className="text-sm text-gray-500">{t('profile.noHistory')}</p>
                ) : (
                  <div className="space-y-2">
                    {visionRecords.map((record) => (
                      <div key={record.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-600">{record.date ? format(new Date(record.date), 'dd/MM/yyyy') : ''}</span>
                        <Eye className="w-4 h-4 text-gray-400" />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Appointments */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  {t('profile.appointmentHistory')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {appointments.length === 0 ? (
                  <p className="text-sm text-gray-500">{t('profile.noHistory')}</p>
                ) : (
                  <div className="space-y-2">
                    {appointments.map((appointment) => (
                      <div key={appointment.id} className="p-2 bg-gray-50 rounded-lg">
                        <p className="text-sm font-semibold text-gray-900">{appointment.clinic_name}</p>
                        <p className="text-xs text-gray-500">{appointment.date ? format(new Date(appointment.date), 'dd/MM/yyyy') : ''}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}