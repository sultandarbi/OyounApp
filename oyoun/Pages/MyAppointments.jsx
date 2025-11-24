import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Plus, Hospital, Clock, Phone, Trash2, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { useLanguage } from "@/components/LanguageContext";

export default function MyAppointments() {
  const [user, setUser] = React.useState(null);
  const [showForm, setShowForm] = React.useState(false);
  const { t } = useLanguage();
  const [formData, setFormData] = React.useState({
    clinic_id: "",
    clinic_name: "",
    date: "",
    time: "",
    phone: "",
    notes: ""
  });

  const queryClient = useQueryClient();

  React.useEffect(() => {
    base44.auth.me().then(u => {
      setUser(u);
    }).catch(() => {
      base44.auth.redirectToLogin(window.location.pathname);
    });
  }, []);

  const { data: appointments = [], isLoading: appointmentsLoading } = useQuery({
    queryKey: ['appointments', user?.email],
    queryFn: async () => {
      if (!user) return [];
      return await base44.entities.Appointment.filter({ user_email: user.email }, '-created_date');
    },
    enabled: !!user,
    initialData: [],
  });

  const { data: clinics = [] } = useQuery({
    queryKey: ['approved-clinics'],
    queryFn: () => base44.entities.Clinic.filter({ status: "approved" }),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Appointment.create({
      ...data,
      user_email: user.email,
      user_name: user.full_name,
      status: "pending"
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      setShowForm(false);
      setFormData({
        clinic_id: "",
        clinic_name: "",
        date: "",
        time: "",
        phone: "",
        notes: ""
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Appointment.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  const handleClinicChange = (clinicId) => {
    const selectedClinic = clinics.find(c => c.id === clinicId);
    setFormData({
      ...formData,
      clinic_id: clinicId,
      clinic_name: selectedClinic?.name || ""
    });
  };

  const statusColors = {
    pending: { bg: "bg-yellow-100", text: "text-yellow-700", icon: Clock },
    confirmed: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle },
    completed: { bg: "bg-blue-100", text: "text-blue-700", icon: CheckCircle },
    cancelled: { bg: "bg-red-100", text: "text-red-700", icon: XCircle }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-6">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{t('appointments.title')}</h1>
                <p className="text-gray-600 mt-1">{t('appointments.subtitle')}</p>
              </div>
            </div>
            <Button onClick={() => setShowForm(!showForm)} className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg">
              <Plus className="w-5 h-5 ml-2" />
              {t('appointments.bookNew')}
            </Button>
          </div>
        </div>

        {showForm && (
          <Card className="border-0 shadow-2xl mb-8">
            <CardHeader className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-t-xl">
              <CardTitle className="text-xl">{t('appointments.bookNew')}</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label>{t('appointments.selectClinic')}</Label>
                  <Select value={formData.clinic_id} onValueChange={handleClinicChange} required>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder={t('appointments.selectClinic')} />
                    </SelectTrigger>
                    <SelectContent>
                      {clinics.map((clinic) => (
                        <SelectItem key={clinic.id} value={clinic.id}>
                          {clinic.name} - {clinic.city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>{t('appointments.selectDate')}</Label>
                    <Input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="rounded-xl" required />
                  </div>
                  <div>
                    <Label>{t('appointments.selectTime')}</Label>
                    <Input type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} className="rounded-xl" required />
                  </div>
                </div>

                <div>
                  <Label>{t('appointments.phone')}</Label>
                  <Input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="05xxxxxxxx" className="rounded-xl" required />
                </div>

                <div>
                  <Label>{t('appointments.additionalNotes')}</Label>
                  <Textarea value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} placeholder={t('appointments.additionalNotes')} className="rounded-xl" rows={3} />
                </div>

                <div className="flex gap-3 justify-end">
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="rounded-xl">
                    {t('common.cancel')}
                  </Button>
                  <Button type="submit" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-xl">
                    {t('appointments.bookAppointment')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {appointmentsLoading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          </div>
        ) : appointments.length === 0 ? (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-16 text-center">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('appointments.noAppointments')}</h3>
              <p className="text-gray-600 mb-6">{t('appointments.startBooking')}</p>
              <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                <Plus className="w-5 h-5 ml-2" />
                {t('appointments.bookNew')}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {appointments.map((appointment) => {
              const statusConfig = statusColors[appointment.status] || statusColors.pending;
              const StatusIcon = statusConfig.icon;
              
              return (
                <Card key={appointment.id} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Hospital className="w-5 h-5 text-green-600" />
                        <CardTitle className="text-lg">{appointment.clinic_name}</CardTitle>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(appointment.id)} className="text-red-600 hover:bg-red-100">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-semibold">{appointment.date ? format(new Date(appointment.date), 'dd/MM/yyyy') : ''}</span>
                      <Clock className="w-4 h-4 text-gray-500 ml-4" />
                      <span className="text-sm font-semibold">{appointment.time}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">{appointment.phone}</span>
                    </div>

                    {appointment.notes && (
                      <div className="pt-3 border-t">
                        <p className="text-sm text-gray-600">{appointment.notes}</p>
                      </div>
                    )}

                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${statusConfig.bg} w-fit`}>
                      <StatusIcon className={`w-4 h-4 ${statusConfig.text}`} />
                      <span className={`text-sm font-semibold ${statusConfig.text}`}>
                        {t(`appointments.${appointment.status}`)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}