import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { View, Product } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductList from './components/ProductList';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import Login from './components/Login';
import { Session } from '@supabase/supabase-js';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.HOME);
  const [products, setProducts] = useState<Product[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Handle Auth Session
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch Products from Supabase
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        // If table doesn't exist, we might get an error.
        console.error('Error fetching products:', error);
        return;
      }

      if (data) {
        setProducts(data as Product[]);
      }
    } catch (err) {
      console.error('Unexpected error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (product: Product) => {
    try {
      // Remove ID to let DB generate UUID, and ensure types match
      // Product coming from AdminPanel has generated ID, but we want DB to assign it.
      // Also AdminPanel sends created_at as string now.
      const { id, ...productData } = product;

      const { error } = await supabase.from('products').insert([productData]);

      if (error) {
        alert('Error adding product: ' + error.message);
      } else {
        alert('Product added successfully!');
        fetchProducts(); // Refresh list
      }
    } catch (e: any) {
      alert('Error: ' + e.message);
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const { error } = await supabase.from('products').delete().eq('id', id);

      if (error) {
        alert('Error deleting product: ' + error.message);
      } else {
        fetchProducts();
      }
    } catch (e: any) {
      alert('Error: ' + e.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setActiveView(View.HOME);
  };

  const renderView = () => {
    switch (activeView) {
      case View.HOME:
        return (
          <>
            <Hero onExplore={() => setActiveView(View.PRODUCTS)} />
            <About />
            <div id="featured-products" className="py-20 bg-white">
              <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Menu Unggulan</h2>
                    <p className="text-slate-600 mt-2">Pilihan terbaik dari dapur Kokky Snack</p>
                  </div>
                  <button
                    onClick={() => setActiveView(View.PRODUCTS)}
                    className="text-orange-600 font-semibold hover:text-orange-700 transition"
                  >
                    Lihat Semua &rarr;
                  </button>
                </div>
                <ProductList products={products.slice(0, 3)} />
              </div>
            </div>
            <Contact />
          </>
        );
      case View.PRODUCTS:
        return (
          <div className="pt-24 pb-20 min-h-screen">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl font-bold text-slate-800 mb-4 text-center">Produk Kami</h1>
              <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
                Temukan berbagai varian camilan lezat yang dibuat dengan bahan pilihan dan kasih sayang.
              </p>
              {loading ? (
                <div className="text-center py-20">Loading products...</div>
              ) : (
                <ProductList products={products} />
              )}
            </div>
          </div>
        );
      case View.ABOUT:
        return <div className="pt-24"><About /></div>;
      case View.CONTACT:
        return <div className="pt-24"><Contact /></div>;
      case View.ADMIN:
        if (!session) {
          return <Login onLoginSuccess={() => { }} />;
        }
        return (
          <AdminPanel
            products={products}
            onAddProduct={addProduct}
            onDeleteProduct={deleteProduct}
            onLogout={handleLogout}
          />
        );
      default:
        return <Hero onExplore={() => setActiveView(View.PRODUCTS)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeView={activeView} setView={setActiveView} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer setView={setActiveView} />
    </div >
  );
};

export default App;
