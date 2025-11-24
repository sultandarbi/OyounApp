import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, XCircle, Eye, Hospital, Store, Bell, Users, MessageSquare, Languages, TrendingUp, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function AdminDashboard() {
  const [user, setUser] = React.useState(null);
  const queryClient = useQueryClient();

  React.useEffect(() => {
    base44.auth.me().then(u => {
      if (u.role !== 'admin') {
        window.location.href = createPageUrl("Home");
      }
      setUser(u);
    }).catch(() => {
      base44.auth.redirectToLogin(window.location.pathname);
    });
  }, []);

  const { data: pendingClinics = [] } = useQuery({
    queryKey: ['pending-clinics'],
    queryFn: () => base44.entities.Clinic.filter({ status: "pending" }),
    initialData: [],
  });

  const { data: approvedClinics = [] } = useQuery({
    queryKey: ['approved-clinics'],
    queryFn: () => base44.entities.Clinic.filter({ status: "approved" }),
    initialData: [],
  });

  const { data: pendingStores = [] } = useQuery({
    queryKey: ['pending-stores'],
    queryFn: () => base44.entities.OpticalStore.filter({ status: "pending" }),
    initialData: [],
  });

  const { data: approvedStores = [] } = useQuery({
    queryKey: ['approved-stores'],
    queryFn: () => base44.entities.OpticalStore.filter({ status: "approved" }),
    initialData: [],
  });

  const { data: pendingAnnouncements = [] } = useQuery({
    queryKey: ['pending-announcements'],
    queryFn: () => base44.entities.Announcement.filter({ status: "pending" }),
    initialData: [],
  });

  const { data: allProducts = [] } = useQuery({
    queryKey: ['all-products'],
    queryFn: () => base44.entities.Product.list('-created_date'),
    initialData: [],
  });

  const { data: allUsers = [] } = useQuery({
    queryKey: ['all-users'],
    queryFn: () => base44.entities.User.list(),
    initialData: [],
  });

  const { data: siteVisits = [] } = useQuery({
    queryKey: ['site-visits'],
    queryFn: () => base44.entities.SiteVisit.list('-visit_date', 100),
    initialData: [],
  });

  const { data: allAppointments = [] } = useQuery({
    queryKey: ['all-appointments'],
    queryFn: () => base44.entities.Appointment.list(),
    initialData: [],
  });

  const updateClinicMutation = useMutation({
    mutationFn: ({ id, status }) => base44.entities.Clinic.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-clinics'] });
      queryClient.invalidateQueries({ queryKey: ['approved-clinics'] });
    },
  });

  const updateStoreMutation = useMutation({
    mutationFn: ({ id, status }) => base44.entities.OpticalStore.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-stores'] });
      queryClient.invalidateQueries({ queryKey: ['approved-stores'] });
    },
  });

  const updateAnnouncementMutation = useMutation({
    mutationFn: ({ id, status }) => base44.entities.Announcement.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-announcements'] });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: (id) => base44.entities.Product.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-products'] });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id) => base44.entities.User.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
    },
  });

  // إحصائيات العملاء
  const regularCustomers = allUsers.filter(u => !u.user_type || u.user_type === "customer");
  const clinicOwners = allUsers.filter(u => u.user_type === "clinic_owner");
  const storeOwners = allUsers.filter(u => u.user_type === "store_owner");
  const totalVisits = siteVisits.length;
  const uniqueVisitors = new Set(siteVisits.filter(v => v.user_email).map(v => v.user_email)).size;

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center p-6">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">لوحة تحكم المدير</h1>
                <p className="text-gray-600 mt-1">إدارة النظام والموافقات</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link to={createPageUrl("MyMessages")}>
                <Button className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700">
                  <MessageSquare className="w-5 h-5 ml-2" />
                  الرسائل
                </Button>
              </Link>
              <Link to={createPageUrl("AdminMessages")}>
                <Button className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700">
                  <MessageSquare className="w-5 h-5 ml-2" />
                  إرسال رسائل
                </Button>
              </Link>
              <Link to={createPageUrl("AdminTranslations")}>
                <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                  <Languages className="w-5 h-5 ml-2" />
                  إدارة الترجمات
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 mb-1">عملاء عاديين</p>
                  <p className="text-3xl font-bold text-blue-900">{regularCustomers.length}</p>
                </div>
                <UserCheck className="w-10 h-10 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-sky-50 to-sky-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-sky-700 mb-1">عيادات ({approvedClinics.length} معتمدة)</p>
                  <p className="text-3xl font-bold text-sky-900">{pendingClinics.length}</p>
                  <p className="text-xs text-sky-600">قيد الانتظار</p>
                </div>
                <Hospital className="w-10 h-10 text-sky-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-700 mb-1">محلات ({approvedStores.length} معتمدة)</p>
                  <p className="text-3xl font-bold text-purple-900">{pendingStores.length}</p>
                  <p className="text-xs text-purple-600">قيد الانتظار</p>
                </div>
                <Store className="w-10 h-10 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 mb-1">زيارات الموقع</p>
                  <p className="text-3xl font-bold text-green-900">{totalVisits}</p>
                  <p className="text-xs text-green-600">{uniqueVisitors} زائر فريد</p>
                </div>
                <TrendingUp className="w-10 h-10 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* توزيع المستخدمين */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-600" />
                العملاء العاديين ({regularCustomers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {regularCustomers.slice(0, 10).map(u => (
                  <div key={u.id} className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{u.full_name}</p>
                      <p className="text-xs text-gray-500">{u.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Hospital className="w-5 h-5 text-sky-600" />
                أصحاب العيادات ({clinicOwners.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-y-auto">
 