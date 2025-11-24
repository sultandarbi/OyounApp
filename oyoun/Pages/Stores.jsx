import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Store, MapPin, Phone, Star, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Stores() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const { data: stores = [], isLoading } = useQuery({
    queryKey: ['stores'],
    queryFn: () => base44.entities.OpticalStore.filter({ status: "approved" }, '-rating'),
    initialData: [],
  });

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Store className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">محلات النظارات</h1>
              <p className="text-gray-600 mt-1">أفضل المحلات المعتمدة للماركات العالمية</p>
            </div>
          </div>
        </div>

        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input placeholder="ابحث عن محل أو مدينة..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pr-12 py-6 rounded-xl" />
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <div className="text-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div></div>
        ) : filteredStores.length === 0 ? (
          <Card className="border-0 shadow-lg"><CardContent className="p-16 text-center"><Store className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد نتائج</h3></CardContent></Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStores.map((store) => (
              <Link key={store.id} to={`${createPageUrl("StoreDetails")}?id=${store.id}`}>
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden h-full cursor-pointer">
                  <div className="relative h-56 bg-gradient-to-br from-purple-400 to-pink-600 overflow-hidden">
                    {store.image_url ? (
                      <img src={store.image_url} alt={store.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Store className="w-24 h-24 text-white/30" /></div>
                    )}
                    {store.rating && (
                      <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/95 px-3 py-1.5 rounded-full shadow-lg">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-sm font-bold text-gray-900">{store.rating}</span>
                      </div>
                    )}
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-gray-900">{store.name}</h3>
                    {store.description && <p className="text-sm text-gray-600 line-clamp-2">{store.description}</p>}
                    
                    <div className="space-y-2">
                      {store.city && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4 text-purple-600" />
                          <span className="text-sm">{store.city}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4 text-purple-600" />
                        <span className="text-sm">{store.phone}</span>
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