import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Eye, Hospital, Store, Calendar, Activity, Bell, User, Home, LogOut, UserPlus, Globe, Shield, MessageSquare, Languages, LayoutDashboard } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useLanguage, LanguageProvider } from "@/components/LanguageContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { useQuery } from "@tanstack/react-query";
import Footer from "@/components/Footer";

function LayoutContent({ children }) {
  const location = useLocation();
  const [user, setUser] = React.useState(null);
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const { state } = useSidebar();

  React.useEffect(() => {
    base44.auth.me().then(setUser).catch(() => setUser(null));
  }, []);

  const { data: unreadMessages = [] } = useQuery({
    queryKey: ['unread-messages', user?.email],
    queryFn: async () => {
      if (!user) return [];
      const messages = await base44.entities.Message.list();
      return messages.filter(m => 
        !m.is_read && m.recipient_emails?.includes(user.email)
      );
    },
    enabled: !!user,
    initialData: [],
  });

  const customerNavigation = [
    { title: "لوحة التحكم", url: createPageUrl("CustomerDashboard"), icon: LayoutDashboard },
    { title: t('common.home'), url: createPageUrl("Home"), icon: Home },
    { title: t('common.clinics'), url: createPageUrl("Clinics"), icon: Hospital },
    { title: t('common.stores'), url: createPageUrl("Stores"), icon: Store },
    { title: t('common.products'), url: createPageUrl("Products"), icon: Eye },
    { title: t('common.announcements'), url: createPageUrl("Announcements"), icon: Bell },
    { title: "رسائلي", url: createPageUrl("MyMessages"), icon: MessageSquare, badge: unreadMessages.length > 0 ? unreadMessages.length : null },
  ];

  const facilityNavigation = [
    { title: "لوحة التحكم", url: createPageUrl("FacilityDashboard"), icon: LayoutDashboard },
    { title: t('common.home'), url: createPageUrl("Home"), icon: Home },
    { title: "الرسائل", url: createPageUrl("MyMessages"), icon: MessageSquare, badge: unreadMessages.length > 0 ? unreadMessages.length : null },
  ];

  const adminNavigation = [
    { title: "لوحة التحكم", url: createPageUrl("AdminDashboard"), icon: Shield },
    { title: "الرسائل", url: createPageUrl("AdminMessagesHub"), icon: MessageSquare, badge: unreadMessages.length > 0 ? unreadMessages.length : null },
    { title: "إدارة الترجمات", url: createPageUrl("AdminTranslations"), icon: Languages },
    { title: t('common.home'), url: createPageUrl("Home"), icon: Home },
  ];

  const publicNavigation = [
    { title: t('common.home'), url: createPageUrl("Home"), icon: Home },
    { title: t('common.clinics'), url: createPageUrl("Clinics"), icon: Hospital },
    { title: t('common.stores'), url: createPageUrl("Stores"), icon: Store },
    { title: t('common.products'), url: createPageUrl("Products"), icon: Eye },
    { title: t('common.announcements'), url: createPageUrl("Announcements"), icon: Bell },
  ];

  let navigationItems = publicNavigation;
  if (user) {
    if (user.role === 'admin') {
      navigationItems = adminNavigation;
    } else if (user.user_type === 'clinic_owner' || user.user_type === 'store_owner') {
      navigationItems = facilityNavigation;
    } else {
      navigationItems = customerNavigation;
    }
  }

  const userTypeLabel = user?.role === 'admin' ? 'مدير النظام' : 
                        user?.user_type === 'clinic_owner' ? 'صاحب عيادة' :
                        user?.user_type === 'store_owner' ? 'صاحب محل' :
                        t('userTypes.customer');

  return (
    <div className={`min-h-screen flex flex-col w-full bg-gradient-to-br from-sky-50 via-white to-blue-50 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex flex-1">
        <Sidebar className={`${isRTL ? 'border-l' : 'border-r'} border-sky-200`} collapsible="icon">
          <SidebarHeader className="border-b border-sky-100 p-6 bg-gradient-to-br from-sky-500 to-blue-600">
            <div className="flex items-center gap-3 justify-between">
              <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center flex-1 min-w-0">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 group-data-[collapsible=icon]:hidden">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <div className="group-data-[collapsible=icon]:hidden min-w-0">
                  <h2 className="font-bold text-xl text-white">{language === 'ar' ? 'عيون' : 'Oyoun'}</h2>
                  <p className="text-xs text-sky-100">{language === 'ar' ? 'تطبيقك للعناية بصحة العيون' : 'Your Eye Care App'}</p>
                </div>
              </div>
              <SidebarTrigger className="hover:bg-white/20 p-2 rounded-lg text-white flex-shrink-0" />
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3">
            <div className={`mb-4 px-3 ${state === "collapsed" ? "px-0 flex justify-center" : ""}`}>
              <Button onClick={toggleLanguage} variant="outline" className={`gap-2 rounded-xl hover:bg-sky-50 ${state === "collapsed" ? "w-auto px-2 justify-center" : "w-full justify-start"}`}>
                <Globe className="w-4 h-4 flex-shrink-0" />
                <span className={`flex-1 text-left ${state === "collapsed" ? "hidden" : ""}`}>{language === 'ar' ? 'English' : 'العربية'}</span>
              </Button>
            </div>

            {!user && (
              <div className={`mb-4 px-3 ${state === "collapsed" ? "px-0 flex justify-center" : ""}`}>
                <Button onClick={() => base44.auth.redirectToLogin(window.location.pathname)} className={`bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 ${state === "collapsed" ? "w-auto px-2 justify-center" : "w-full"}`}>
                  <User className={`w-4 h-4 ${state === "collapsed" ? "m-0" : "ml-2"}`} />
                  <span className={state === "collapsed" ? "hidden" : ""}>{t('common.login')}</span>
                </Button>
              </div>
            )}

            <SidebarGroup>
              <SidebarGroupLabel className={`text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3 ${state === "collapsed" ? "hidden" : ""}`}>
                {language === 'ar' ? 'القائمة الرئيسية' : 'Main Menu'}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <ul className={state === "collapsed" ? "flex flex-col items-center" : ""}>
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild className={`hover:bg-sky-50 hover:text-sky-700 rounded-xl mb-1 ${location.pathname === item.url ? 'bg-sky-100 text-sky-700' : ''}`}>
                          <Link to={item.url} className={`flex items-center gap-3 px-4 py-3 relative ${state === "collapsed" ? "justify-center px-2" : ""}`}>
                            <item.icon className="w-5 h-5 flex-shrink-0" />
                            <span className={`font-medium ${state === "collapsed" ? "hidden" : ""}`}>{item.title}</span>
                            {item.badge && (
                              <Badge className={`bg-red-500 text-white text-xs px-1.5 py-0.5 min-w-[20px] h-5 flex items-center justify-center ${state === "collapsed" ? "absolute top-1 right-1" : ""}`}>
                                {item.badge}
                              </Badge>
                            )}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </ul>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {!user && (
              <SidebarGroup>
                <SidebarGroupLabel className={`text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3 ${state === "collapsed" ? "hidden" : ""}`}>
                  {t('partners.forPartners')}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <ul className={state === "collapsed" ? "flex flex-col items-center" : ""}>
                      <SidebarMenuItem>
                        <SidebarMenuButton asChild className="hover:bg-green-50 hover:text-green-700 rounded-xl">
                          <Link to={createPageUrl("Register")} className={`flex items-center gap-3 px-4 py-3 ${state === "collapsed" ? "justify-center px-2" : ""}`}>
                            <UserPlus className="w-5 h-5 flex-shrink-0" />
                            <span className={`font-medium ${state === "collapsed" ? "hidden" : ""}`}>{t('partners.registerFacility')}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    </ul>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter className="border-t border-sky-100 p-4">
            {user ? (
              <div className="space-y-3">
                <div className={`flex items-center gap-3 px-2 ${state === "collapsed" ? "justify-center px-0" : ""}`}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-sky-400 to-blue-500 flex-shrink-0">
                    {user.profile_image ? (
                      <img src={user.profile_image} alt={user.full_name} className="w-full h-full rounded-full object-cover" />
                    ) : user.role === 'admin' ? (
                      <Shield className="w-5 h-5 text-white" />
                    ) : (
                      <User className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className={`flex-1 min-w-0 ${state === "collapsed" ? "hidden" : ""}`}>
                    <p className="font-semibold text-gray-900 text-sm truncate">{user.full_name}</p>
                    <p className="text-xs text-gray-500 truncate">{userTypeLabel}</p>
                  </div>
                </div>
                <button onClick={() => base44.auth.logout()} className={`w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-sm font-medium ${state === "collapsed" ? "px-2" : ""}`}>
                  <LogOut className="w-4 h-4 flex-shrink-0" />
                  <span className={state === "collapsed" ? "hidden" : ""}>{t('common.logout')}</span>
                </button>
              </div>
            ) : null}
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col overflow-auto">
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <LanguageProvider>
      <SidebarProvider defaultOpen={true}>
        <LayoutContent>{children}</LayoutContent>
      </SidebarProvider>
    </LanguageProvider>
  );
}