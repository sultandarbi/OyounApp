import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity, Plus, Eye, Calendar, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { useLanguage } from "@/components/LanguageContext";

export default function MyVision() {
  const [user, setUser] = React.useState(null);
  const [showForm, setShowForm] = React.useState(false);
  const { t } = useLanguage();
  const [formData, setFormData] = React.useState({
    right_eye_sph: "",
    right_eye_cyl: "",
    right_eye_axis: "",
    left_eye_sph: "",
    left_eye_cyl: "",
    left_eye_axis: "",
    pd: "",
    date: new Date().toISOString().split('T')[0],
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

  const { data: visionRecords = [], isLoading } = useQuery({
    queryKey: ['vision-records', user?.email],
    queryFn: async () => {
      if (!user) return [];
      return await base44.entities.VisionRecord.filter({ owner_email: user.email }, '-date');
    },
    enabled: !!user,
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.VisionRecord.create({
      ...data,
      owner_email: user.email
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vision-records'] });
      setShowForm(false);
      setFormData({
        right_eye_sph: "",
        right_eye_cyl: "",
        right_eye_axis: "",
        left_eye_sph: "",
        left_eye_cyl: "",
        left_eye_axis: "",
        pd: "",
        date: new Date().toISOString().split('T')[0],
        notes: ""
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.VisionRecord.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vision-records'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 flex items-center justify-center p-6">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Activity className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{t('vision.title')}</h1>
                <p className="text-gray-600 mt-1">{t('vision.subtitle')}</p>
              </div>
            </div>
            <Button onClick={() => setShowForm(!showForm)} className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 shadow-lg">
              <Plus className="w-5 h-5 ml-2" />
              {t('vision.addNew')}
            </Button>
          </div>
        </div>

        {showForm && (
          <Card className="border-0 shadow-2xl mb-8">
            <CardHeader className="bg-gradient-to-br from-red-500 to-rose-600 text-white rounded-t-xl">
              <CardTitle className="text-xl">{t('vision.newMeasurement')}</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                      <Eye className="w-5 h-5 text-red-600" />
                      {t('vision.rightEye')}
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <Label>{t('vision.sph')}</Label>
                        <Input type="number" step="0.25" value={formData.right_eye_sph} onChange={(e) => setFormData({...formData, right_eye_sph: e.target.value})} placeholder="+2.00" className="rounded-xl" />
                      </div>
                      <div>
                        <Label>{t('vision.cyl')}</Label>
                        <Input type="number" step="0.25" value={formData.right_eye_cyl} onChange={(e) => setFormData({...formData, right_eye_cyl: e.target.value})} placeholder="-1.50" className="rounded-xl" />
                      </div>
                      <div>
                        <Label>{t('vision.axis')}</Label>
                        <Input type="number" min="0" max="180" value={formData.right_eye_axis} onChange={(e) => setFormData({...formData, right_eye_axis: e.target.value})} placeholder="90" className="rounded-xl" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                      <Eye className="w-5 h-5 text-red-600" />
                      {t('vision.leftEye')}
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <Label>{t('vision.sph')}</Label>
                        <Input type="number" step="0.25" value={formData.left_eye_sph} onChange={(e) => setFormData({...formData, left_eye_sph: e.target.value})} placeholder="+2.00" className="rounded-xl" />
                      </div>
                      <div>
                        <Label>{t('vision.cyl')}</Label>
                        <Input type="number" step="0.25" value={formData.left_eye_cyl} onChange={(e) => setFormData({...formData, left_eye_cyl: e.target.value})} placeholder="-1.50" className="rounded-xl" />
                      </div>
                      <div>
                        <Label>{t('vision.axis')}</Label>
                        <Input type="number" min="0" max="180" value={formData.left_eye_axis} onChange={(e) => setFormData({...formData, left_eye_axis: e.target.value})} placeholder="90" className="rounded-xl" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>{t('vision.pd')}</Label>
                    <Input type="number" step="0.5" value={formData.pd} onChange={(e) => setFormData({...formData, pd: e.target.value})} placeholder="63" className="rounded-xl" />
                  </div>
                  <div>
                    <Label>{t('vision.date')}</Label>
                    <Input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="rounded-xl" required />
                  </div>
                </div>

                <div>
                  <Label>{t('vision.notes')}</Label>
                  <Input value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} placeholder={t('vision.notes')} className="rounded-xl" />
                </div>

                <div className="flex gap-3 justify-end">
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="rounded-xl">
                    {t('common.cancel')}
                  </Button>
                  <Button type="submit" className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 rounded-xl">
                    {t('vision.saveMeasurement')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          </div>
        ) : visionRecords.length === 0 ? (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-16 text-center">
              <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('vision.noRecords')}</h3>
              <p className="text-gray-600 mb-6">{t('vision.startAdding')}</p>
              <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700">
                <Plus className="w-5 h-5 ml-2" />
                {t('vision.addNew')}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {visionRecords.map((record) => (
              <Card key={record.id} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-br from-red-50 to-rose-50 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-red-600" />
                      <CardTitle className="text-lg">{record.date ? format(new Date(record.date), 'dd/MM/yyyy') : t('vision.date')}</CardTitle>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(record.id)} className="text-red-600 hover:bg-red-100">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Eye className="w-4 h-4 text-red-600" />
                        {t('vision.rightEye')}
                      </h4>
                      <div className="space-y-2 text-sm">
                        {record.right_eye_sph && <p><span className="text-gray-500">SPH:</span> <span className="font-semibold">{record.right_eye_sph}</span></p>}
                        {record.right_eye_cyl && <p><span className="text-gray-500">CYL:</span> <span className="font-semibold">{record.right_eye_cyl}</span></p>}
                        {record.right_eye_axis && <p><span className="text-gray-500">AXIS:</span> <span className="font-semibold">{record.right_eye_axis}°</span></p>}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Eye className="w-4 h-4 text-red-600" />
                        {t('vision.leftEye')}
                      </h4>
                      <div className="space-y-2 text-sm">
                        {record.left_eye_sph && <p><span className="text-gray-500">SPH:</span> <span className="font-semibold">{record.left_eye_sph}</span></p>}
                        {record.left_eye_cyl && <p><span className="text-gray-500">CYL:</span> <span className="font-semibold">{record.left_eye_cyl}</span></p>}
                        {record.left_eye_axis && <p><span className="text-gray-500">AXIS:</span> <span className="font-semibold">{record.left_eye_axis}°</span></p>}
                      </div>
                    </div>
                  </div>
                  {record.pd && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm"><span className="text-gray-500">{t('vision.pd')}:</span> <span className="font-semibold">{record.pd} mm</span></p>
                    </div>
                  )}
                  {record.notes && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm text-gray-600">{record.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}