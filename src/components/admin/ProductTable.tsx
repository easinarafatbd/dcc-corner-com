"use client";

import { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Trash2, 
  Edit, 
  ExternalLink, 
  CheckSquare, 
  Square, 
  MinusSquare, 
  Check, 
  AlertTriangle, 
  Package, 
  Sparkles, 
  Layers,
  XCircle,
  Tag,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import Swal from 'sweetalert2';

export interface AdminProductItem {
  _id: string;
  name: string;
  slug: string;
  images: string[];
  brand?: string;
  category?: {
    _id: string;
    name: string;
  } | string;
  price: number;
  discountPrice?: number;
  discountPercent?: number;
  countInStock: number;
  isFeatured?: boolean;
  sku?: string;
  createdAt?: string;
}

interface ProductTableProps {
  initialProducts: AdminProductItem[];
}

export function ProductTable({ initialProducts }: ProductTableProps) {
  const router = useRouter();
  const [products, setProducts] = useState<AdminProductItem[]>(initialProducts);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'instock' | 'lowstock' | 'outofstock' | 'featured'>('all');
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Sync state if server component revalidates
  useEffect(() => {
    setProducts(initialProducts);
  }, [initialProducts]);

  // Master checkbox ref for indeterminate state
  const masterCheckboxRef = useRef<HTMLInputElement>(null);

  // Filter products by search and status tab
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Status filter
      if (statusFilter === 'instock' && product.countInStock <= 0) return false;
      if (statusFilter === 'lowstock' && (product.countInStock <= 0 || product.countInStock > 10)) return false;
      if (statusFilter === 'outofstock' && product.countInStock > 0) return false;
      if (statusFilter === 'featured' && !product.isFeatured) return false;

      // Search query filter
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const name = product.name?.toLowerCase() || '';
      const brand = product.brand?.toLowerCase() || '';
      const sku = product.sku?.toLowerCase() || '';
      const categoryName = typeof product.category === 'object' && product.category?.name
        ? product.category.name.toLowerCase()
        : '';

      return name.includes(q) || brand.includes(q) || sku.includes(q) || categoryName.includes(q);
    });
  }, [products, searchQuery, statusFilter]);

  // Update indeterminate state of master checkbox
  useEffect(() => {
    if (!masterCheckboxRef.current) return;
    const visibleIds = filteredProducts.map((p) => p._id);
    const selectedVisibleCount = visibleIds.filter((id) => selectedIds.includes(id)).length;

    if (selectedVisibleCount === 0) {
      masterCheckboxRef.current.checked = false;
      masterCheckboxRef.current.indeterminate = false;
    } else if (selectedVisibleCount === visibleIds.length && visibleIds.length > 0) {
      masterCheckboxRef.current.checked = true;
      masterCheckboxRef.current.indeterminate = false;
    } else {
      masterCheckboxRef.current.checked = false;
      masterCheckboxRef.current.indeterminate = true;
    }
  }, [selectedIds, filteredProducts]);

  // Toggle single item selection
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle master select / deselect all visible
  const handleToggleSelectAll = () => {
    const visibleIds = filteredProducts.map((p) => p._id);
    const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

    if (allVisibleSelected) {
      // Deselect visible items
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      // Select all visible items
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  // Select all visible
  const handleSelectAllVisible = () => {
    const visibleIds = filteredProducts.map((p) => p._id);
    setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
  };

  // Clear selection
  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  // Single Product Delete
  const handleSingleDelete = async (product: AdminProductItem) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to delete "${product.name}"? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    setDeletingId(product._id);
    const toastId = toast.loading(`Deleting ${product.name}...`);

    try {
      const res = await fetch(`/api/admin/products/${product._id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to delete product');
      }

      // Optimistic update
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
      setSelectedIds((prev) => prev.filter((id) => id !== product._id));

      toast.success(`${product.name} was deleted successfully`, { id: toastId });
      Swal.fire({
        title: 'Deleted!',
        text: 'The product has been removed.',
        icon: 'success',
        confirmButtonColor: '#163A32',
      });
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete product', { id: toastId });
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Something went wrong.',
        icon: 'error',
        confirmButtonColor: '#163A32',
      });
    } finally {
      setDeletingId(null);
    }
  };

  // Bulk Delete
  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;

    const count = selectedIds.length;
    const result = await Swal.fire({
      title: `Delete ${count} Products?`,
      html: `
        <div class="text-left text-sm text-slate-600">
          <p class="font-medium text-slate-800 mb-2">You are about to permanently delete <b>${count}</b> selected products.</p>
          <p class="text-xs text-rose-600 font-semibold bg-rose-50 p-2.5 rounded-lg border border-rose-200">
            ⚠️ Warning: This action cannot be reversed.
          </p>
        </div>
      `,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: `Yes, delete ${count} items`,
      cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    setIsDeleting(true);
    const toastId = toast.loading(`Deleting ${count} selected products...`);

    try {
      const res = await fetch('/api/admin/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: selectedIds }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to delete products');
      }

      const data = await res.json();
      const deletedCount = data.deletedCount || count;

      // Optimistic update
      setProducts((prev) => prev.filter((p) => !selectedIds.includes(p._id)));
      setSelectedIds([]);

      toast.success(`Successfully deleted ${deletedCount} products`, { id: toastId });
      Swal.fire({
        title: 'Deleted!',
        text: `Successfully deleted ${deletedCount} products.`,
        icon: 'success',
        confirmButtonColor: '#163A32',
      });
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete selected products', { id: toastId });
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Failed to delete selected products.',
        icon: 'error',
        confirmButtonColor: '#163A32',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // Filter counts
  const filterCounts = useMemo(() => {
    return {
      all: products.length,
      instock: products.filter((p) => p.countInStock > 0).length,
      lowstock: products.filter((p) => p.countInStock > 0 && p.countInStock <= 10).length,
      outofstock: products.filter((p) => p.countInStock <= 0).length,
      featured: products.filter((p) => p.isFeatured).length,
    };
  }, [products]);

  const allVisibleSelected = filteredProducts.length > 0 && filteredProducts.every((p) => selectedIds.includes(p._id));

  return (
    <div className="space-y-4">
      {/* Dynamic Bulk Action Bar - Shows up when products are selected */}
      {selectedIds.length > 0 && (
        <div className="bg-[#163A32] text-white p-4 rounded-2xl shadow-lg border border-[#163A32]/80 flex flex-wrap items-center justify-between gap-4 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-white/15 text-white font-bold text-sm">
              {selectedIds.length}
            </span>
            <div>
              <div className="font-bold text-sm leading-none">
                {selectedIds.length} {selectedIds.length === 1 ? 'Product' : 'Products'} Selected
              </div>
              <div className="text-xs text-emerald-200 mt-0.5">
                Ready for batch actions
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedIds.length < filteredProducts.length && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleSelectAllVisible}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs h-9 rounded-xl font-medium"
              >
                <CheckSquare className="w-3.5 h-3.5 mr-1.5" />
                Select All ({filteredProducts.length})
              </Button>
            )}
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearSelection}
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs h-9 rounded-xl font-medium"
            >
              Clear Selection
            </Button>

            <Button
              variant="destructive"
              size="sm"
              disabled={isDeleting}
              onClick={handleBulkDelete}
              className="bg-rose-600 hover:bg-rose-700 text-white shadow-sm text-xs h-9 rounded-xl font-bold px-4"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                  Delete Selected ({selectedIds.length})
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Main Table Container */}
      <div className="bg-white rounded-3xl shadow-xs border border-[#E5E7EB] overflow-hidden">
        {/* Controls Header (Search & Filter Tabs) */}
        <div className="p-4 sm:p-5 border-b border-[#E5E7EB] bg-[#F7F8F5]/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {[
              { label: 'All Products', value: 'all', count: filterCounts.all },
              { label: 'In Stock', value: 'instock', count: filterCounts.instock },
              { label: 'Low Stock', value: 'lowstock', count: filterCounts.lowstock },
              { label: 'Out of Stock', value: 'outofstock', count: filterCounts.outofstock },
              { label: 'Featured', value: 'featured', count: filterCounts.featured },
            ].map((tab) => {
              const isActive = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#163A32] text-white shadow-xs'
                      : 'bg-white text-[#4B5563] border border-[#E5E7EB] hover:bg-slate-50 hover:text-[#111827]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, brand, category, SKU..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#163A32]/20 focus:border-[#163A32] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-slate-800"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Selection summary pill bar */}
        <div className="px-5 py-2.5 bg-slate-50/70 border-b border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
          <div className="flex items-center gap-2">
            <span>Showing <b className="text-slate-900">{filteredProducts.length}</b> of <b className="text-slate-900">{products.length}</b> products</span>
            {searchQuery && (
              <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                Filtered by &quot;{searchQuery}&quot;
              </span>
            )}
          </div>

          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 font-medium text-emerald-800">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>{selectedIds.length} marked</span>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="text-xs text-[#6B7280] uppercase bg-[#F7F8F5] border-b border-[#E5E7EB]">
              <tr>
                {/* Select All Checkbox Header */}
                <th className="w-12 px-4 py-3.5 text-center">
                  <div className="flex items-center justify-center">
                    <input
                      ref={masterCheckboxRef}
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={handleToggleSelectAll}
                      title="Select / Deselect all visible products"
                      className="w-4 h-4 rounded border-gray-300 text-[#163A32] focus:ring-[#163A32] accent-[#163A32] cursor-pointer"
                    />
                  </div>
                </th>
                <th className="px-4 py-3.5 font-bold tracking-wider">Product</th>
                <th className="px-4 py-3.5 font-bold tracking-wider">Category</th>
                <th className="px-4 py-3.5 font-bold tracking-wider">Price</th>
                <th className="px-4 py-3.5 font-bold tracking-wider">Stock</th>
                <th className="px-4 py-3.5 font-bold tracking-wider">Status</th>
                <th className="px-4 py-3.5 font-bold tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredProducts.map((product) => {
                const isSelected = selectedIds.includes(product._id);
                const isItemDeleting = deletingId === product._id;
                const categoryName = typeof product.category === 'object' && product.category?.name
                  ? product.category.name
                  : (typeof product.category === 'string' ? product.category : 'General');

                const imageSrc = product.images && product.images.length > 0 
                  ? product.images[0] 
                  : '/placeholder.png';

                return (
                  <tr 
                    key={product._id} 
                    className={`transition-colors group ${
                      isSelected 
                        ? 'bg-emerald-50/60 hover:bg-emerald-50/90' 
                        : 'hover:bg-slate-50/80'
                    } ${isItemDeleting ? 'opacity-40 pointer-events-none' : ''}`}
                  >
                    {/* Row Selection Checkbox */}
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelect(product._id)}
                          className="w-4 h-4 rounded border-gray-300 text-[#163A32] focus:ring-[#163A32] accent-[#163A32] cursor-pointer"
                        />
                      </div>
                    </td>

                    {/* Product Name & Thumbnail */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-[#E5E7EB] relative">
                          <img 
                            src={imageSrc} 
                            alt={product.name} 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=No+Img';
                            }}
                          />
                        </div>
                        <div className="min-w-0 max-w-xs sm:max-w-sm">
                          <Link 
                            href={`/dcc-hq/products/edit/${product._id}`}
                            className="font-bold text-slate-900 hover:text-[#163A32] hover:underline line-clamp-1 transition-colors"
                          >
                            {product.name}
                          </Link>
                          <div className="flex items-center gap-2 text-xs text-[#6B7280] mt-0.5">
                            {product.brand && (
                              <span className="font-medium text-slate-700">{product.brand}</span>
                            )}
                            {product.sku && (
                              <>
                                <span>•</span>
                                <span className="font-mono text-[11px]">SKU: {product.sku}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                        {categoryName}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-4 py-4">
                      <div>
                        <div className="font-bold text-slate-900">
                          ৳{Number(product.price || 0).toLocaleString('en-BD', { minimumFractionDigits: 2 })}
                        </div>
                        {product.discountPrice && product.discountPrice > 0 ? (
                          <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1 mt-0.5">
                            <span>Sale: ৳{Number(product.discountPrice).toLocaleString('en-BD', { minimumFractionDigits: 2 })}</span>
                            {product.discountPercent ? (
                              <span className="bg-emerald-100 text-emerald-800 px-1 py-0.2 rounded text-[10px]">
                                -{product.discountPercent}%
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </td>

                    {/* Stock */}
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        product.countInStock > 10 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : product.countInStock > 0 
                            ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        {product.countInStock > 0 ? `${product.countInStock} in stock` : 'Out of Stock'}
                      </span>
                    </td>

                    {/* Status (Featured / Standard) */}
                    <td className="px-4 py-4">
                      {product.isFeatured ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          <Sparkles className="w-3 h-3" /> Featured
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground font-medium">Standard</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* View in Storefront */}
                        {product.slug && (
                          <Button 
                            asChild 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400 hover:text-[#163A32] hover:bg-slate-100 rounded-lg"
                            title="View product in storefront"
                          >
                            <Link href={`/product/${product.slug}`} target="_blank">
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                          </Button>
                        )}

                        {/* Edit */}
                        <Button 
                          asChild 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-slate-500 hover:text-[#163A32] hover:bg-slate-100 rounded-lg"
                          title="Edit product"
                        >
                          <Link href={`/dcc-hq/products/edit/${product._id}`}>
                            <Edit className="w-3.5 h-3.5" />
                          </Link>
                        </Button>

                        {/* Single Delete */}
                        <Button 
                          onClick={() => handleSingleDelete(product)}
                          disabled={isDeleting || isItemDeleting}
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                          title="Delete product"
                        >
                          {isItemDeleting ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-600" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center">
                    <div className="max-w-sm mx-auto flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                        <Package className="w-7 h-7" />
                      </div>
                      <div className="font-bold text-slate-800 text-base mb-1">
                        {searchQuery ? 'No matching products found' : 'No products in this filter'}
                      </div>
                      <p className="text-xs text-muted-foreground mb-4">
                        {searchQuery 
                          ? `We couldn't find any products matching "${searchQuery}". Try a different keyword.` 
                          : 'Try changing your status tab filter or add a new product.'}
                      </p>
                      {searchQuery ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSearchQuery('')}
                          className="rounded-xl text-xs"
                        >
                          Clear Search
                        </Button>
                      ) : (
                        <Button asChild size="sm" className="rounded-xl text-xs bg-[#163A32] hover:bg-[#163A32]/90">
                          <Link href="/dcc-hq/products/new">Add Product</Link>
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
