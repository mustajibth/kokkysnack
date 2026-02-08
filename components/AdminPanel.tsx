import React, { useState } from 'react';
import { Product, CATEGORIES } from '../types';
import { generateProductDescription } from '../services/geminiService';

interface AdminPanelProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ products, onAddProduct, onDeleteProduct, onLogout }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateDescription = async () => {
    if (!name) {
      alert("Masukkan nama produk terlebih dahulu.");
      return;
    }
    setIsGenerating(true);
    try {
      const generated = await generateProductDescription(name, category);
      setDescription(generated);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !description) return;

    // Create product object. We use a temporary ID and date, 
    // but the DB will likely replace them if we strip them in App.tsx or if the DB handles it.
    // However, since we updated types to strings/snake_case, we should match that.
    const newProduct: Product = {
      id: Math.random().toString(36).substr(2, 9), // Temp ID
      name,
      price: parseInt(price),
      description,
      category,
      image_url: `https://picsum.photos/seed/${name.replace(/\s+/g, '')}/600/400`,
      created_at: new Date().toISOString()
    };

    onAddProduct(newProduct);

    // Reset form
    setName('');
    setPrice('');
    setDescription('');
    alert("Produk berhasil ditambahkan!");
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Admin Control Panel</h1>
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition font-semibold"
          >
            Logout
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Add Product Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 sticky top-24">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Tambah Produk Baru</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Snack</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Krupuk Ikan"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Harga (Rp)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="15000"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-semibold text-slate-700">Deskripsi</label>
                    <button
                      type="button"
                      onClick={handleGenerateDescription}
                      disabled={isGenerating}
                      className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center disabled:opacity-50"
                    >
                      {isGenerating ? 'Menyusun...' : '🪄 Gunakan AI'}
                    </button>
                  </div>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    placeholder="Jelaskan kelezatan snack ini..."
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none resize-none"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition"
                >
                  Tambah Produk
                </button>
              </form>
            </div>
          </div>

          {/* Product Management List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">Daftar Produk ({products.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left hidden lg:table">
                  <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Produk</th>
                      <th className="px-6 py-4">Kategori</th>
                      <th className="px-6 py-4">Harga</th>
                      <th className="px-6 py-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <img src={p.image_url} className="w-10 h-10 rounded-lg object-cover" alt={p.name} />
                            <span className="font-semibold text-slate-800">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm bg-orange-50 text-orange-600 px-2 py-1 rounded-md">
                            {p.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium">
                          Rp {p.price.toLocaleString('id-ID')}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="text-red-500 hover:text-red-700 transition"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Mobile Card View */}
                <div className="lg:hidden p-4 space-y-4">
                  {products.map((p) => (
                    <div key={p.id} className="bg-slate-50 rounded-xl p-4 flex items-center space-x-4">
                      <img src={p.image_url} className="w-16 h-16 rounded-lg object-cover" alt={p.name} />
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-800">{p.name}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-md">
                            {p.category}
                          </span>
                          <span className="text-sm font-medium text-slate-600">
                            Rp {p.price.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => onDeleteProduct(p.id)}
                        className="p-2 bg-white rounded-full shadow-sm text-red-500 hover:text-red-700 transition"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
