import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Eye, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Products() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('-created_date'),
    initialData: [],
  });

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Eye className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">النظارات والعدسات</h1>
              <p className="text-gray-600 mt-1">تشكيلة واسعة من أفضل الماركات العالمية</p>
            </div>
          </div>
        </div>

        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input placeholder="ابحث عن منتج أو ماركة..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pr-12 py-6 rounded-xl" />
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <div className="text-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div></div>
        ) : filteredProducts.length === 0 ? (
          <Card className="border-0 shadow-lg"><CardContent className="p-16 text-center"><Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد منتجات</h3></CardContent></Card>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} to={`${createPageUrl("ProductDetails")}?id=${product.id}`}>
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden h-full">
                  <div className="relative h-64 bg-gray-50 overflow-hidden">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-100 to-orange-100">
                        <Eye className="w-20 h-20 text-amber-300" />
                      </div>
                    )}
                    {product.featured && (
                      <Badge className="absolute top-3 right-3 bg-amber-500 text-white">مميز</Badge>
                    )}
                  </div>
                  
                  <CardContent className="p-5 space-y-3">
                    <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">{product.brand}</Badge>
                    <h3 className="font-bold text-gray-900 line-clamp-2 min-h-[3rem]">{product.name}</h3>
                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-2xl font-bold text-amber-600">{product.price} ر.س</span>
                    </div>
                    {product.store_name && (
                      <p className="text-xs text-gray-500">متوفر في: {product.store_name}</p>
                    )}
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