import connectToDatabase from '@/lib/db';
import Product from '@/models/Product';
import Category from '@/models/Category';
import Link from 'next/link';
import { Plus, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductTable } from '@/components/admin/ProductTable';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  await connectToDatabase();
  // Ensure Category model is loaded for populate
  const _category = Category;

  const rawProducts = await Product.find({})
    .populate('category', 'name')
    .sort({ createdAt: -1 })
    .lean();

  // Safely serialize for Client Component
  const products = JSON.parse(JSON.stringify(rawProducts));

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white p-6 rounded-3xl shadow-xs border border-[#E5E7EB] gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#163A32]/10 text-[#163A32]">
              <Package className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-[#111827] font-heading">
              Products Inventory
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#4B5563] mt-1">
            Manage your store's inventory, stock, prices, and bulk actions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#F7F8F5] px-4 py-2 rounded-2xl border border-[#E5E7EB]">
            <span className="text-xs font-bold text-[#4B5563]">Total:</span>
            <span className="text-sm font-black text-[#163A32] font-heading">{products.length}</span>
          </div>

          <Button asChild className="rounded-2xl bg-[#163A32] hover:bg-[#163A32]/90 font-bold text-xs h-10 px-4">
            <Link href="/dcc-hq/products/new">
              <Plus className="w-4 h-4 mr-1.5" /> Add Product
            </Link>
          </Button>
        </div>
      </div>

      {/* Interactive Products Table with Bulk Delete & Filtering */}
      <ProductTable initialProducts={products} />
    </div>
  );
}

