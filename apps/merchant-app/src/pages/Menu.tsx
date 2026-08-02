import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { collection, query, where, onSnapshot, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

export default function Menu() {
  const { businessId } = useAuthStore();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    nameEn: '',
    nameKn: '',
    descriptionEn: '',
    descriptionKn: '',
    price: '',
    originalPrice: '',
    category: '',
    image: '',
    isVeg: true,
    isBestSeller: false
  });

  useEffect(() => {
    if (!businessId) return;

    console.log("Firebase DB instance:", !!db);
    console.log("Business ID:", businessId);
    
    let unsubscribe: any;
    try {
      console.log("Executing query...");
      
      const timeoutId = setTimeout(() => {
        if (loading) {
          console.warn("Firebase query timed out after 5 seconds");
          setLoading(false);
        }
      }, 5000);

    const q = query(
      collection(db, 'menu_items'),
      where('restaurantId', '==', businessId)
    );

    unsubscribe = onSnapshot(q, (snapshot) => {
      clearTimeout(timeoutId);
      const menuData: any[] = [];
      snapshot.forEach((doc) => {
        menuData.push({ id: doc.id, ...doc.data() });
      });
      setItems(menuData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching menu items:", error);
      setLoading(false);
    });

    } catch (e) {
      console.error("Query setup failed:", e);
      setLoading(false);
    }
    return () => { if (unsubscribe) unsubscribe(); };
  }, [businessId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessId) return;

    const payload = {
      restaurantId: businessId,
      name: { en: formData.nameEn, kn: formData.nameKn },
      description: { en: formData.descriptionEn, kn: formData.descriptionKn },
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : null,
      category: formData.category,
      image: formData.image || 'https://via.placeholder.com/150',
      isVeg: formData.isVeg,
      isBestSeller: formData.isBestSeller,
      updatedAt: new Date().toISOString(),
    };

    try {
      if (editingItem) {
        await updateDoc(doc(db, 'menu_items', editingItem.id), payload);
      } else {
        await addDoc(collection(db, 'menu_items'), {
          ...payload,
          createdAt: new Date().toISOString(),
        });
      }
      setIsModalOpen(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving menu item:', error);
      alert('Failed to save item');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      await deleteDoc(doc(db, 'menu_items', id));
    }
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormData({
      nameEn: item.name.en,
      nameKn: item.name.kn || '',
      descriptionEn: item.description.en,
      descriptionKn: item.description.kn || '',
      price: item.price.toString(),
      originalPrice: item.originalPrice ? item.originalPrice.toString() : '',
      category: item.category,
      image: item.image,
      isVeg: item.isVeg,
      isBestSeller: item.isBestSeller
    });
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({
      nameEn: '', nameKn: '', descriptionEn: '', descriptionKn: '', price: '', originalPrice: '', category: '', image: '', isVeg: true, isBestSeller: false
    });
    setIsModalOpen(true);
  };

  // Seeder function for Tiramisu (dev only)
  const seedTiramisu = async () => {
    if (businessId !== 'tiramisu') return;
    const initialItems = [
      {
        name: { en: 'Classic Coffee Tiramisu Jar', kn: 'ಕ್ಲಾಸಿಕ್ ಕಾಫಿ ತಿರಮಿಸು ಜಾರ್' },
        description: { en: 'Layered espresso-soaked ladyfingers with light mascarpone cheese cream and premium cocoa powder.', kn: 'ಅಸಲಿ ಕಾಫಿ ಮತ್ತು ಮಸ್ಕರ್‌ಪೋನ್ ಕ್ರೀಮ್‌ನಿಂದ ಮಾಡಿದ ಟೇಸ್ಟಿ ತಿರಮಿಸು ಜಾರ್.' },
        price: 199, originalPrice: 249, isVeg: true, isBestSeller: true, category: 'Classic Tiramisu', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: { en: 'Nutella Ferrero Rocher Shake', kn: 'ನುಟೆಲ್ಲಾ ಫೆರೇರೊ ರೋಚರ್ ಶೇಕ್' },
        description: { en: 'Rich Hazelnut Nutella blended with whole milk, topped with crunchy Ferrero Rocher & whipped cream.', kn: 'ನುಟೆಲ್ಲಾ ಮತ್ತು ನಟ್ಸ್‌ನಿಂದ ಮಾಡಿದ ಶ್ರೀಮಂತ ಮಿಲ್ಕ್‌ಶೇಕ್.' },
        price: 180, originalPrice: 210, isVeg: true, isBestSeller: true, category: 'Signature Shakes', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: { en: 'New York Blueberry Cheesecake Slice', kn: 'ನ್ಯೂಯಾರ್ಕ್ ಬ್ಲೂಬೆರ್ರಿ ಚೀಸ್‌ಕೇಕ್ ಸ್ಲೈಸ್' },
        description: { en: 'Dense, creamy NYC style cheesecake with wild blueberry compote topping.', kn: 'ಬ್ಲೂಬೆರ್ರಿ ಕಾಂಪೋಟ್ ಹೊಂದಿರುವ ಕ್ರೀಮಿ ಚೀಸ್‌ಕೇಕ್.' },
        price: 220, originalPrice: 260, isVeg: true, isBestSeller: false, category: 'Cheesecakes', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: { en: 'Dark Belgian Truffle Pastry', kn: 'ಡಾರ್ಕ್ ಬೆಲ್ಜಿಯನ್ ಟ್ರಫಲ್ ಪೇಸ್ಟ್ರಿ' },
        description: { en: 'Triple chocolate layered dark truffle cake with ganache icing.', kn: 'ಮೂರು ಹಂತದ ಡಾರ್ಕ್ ಚಾಕೊಲೇಟ್ ಪೇಸ್ಟ್ರಿ.' },
        price: 149, originalPrice: 179, isVeg: true, isBestSeller: false, category: 'Pastries', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
      }
    ];

    for (const item of initialItems) {
      await addDoc(collection(db, 'menu_items'), {
        ...item,
        restaurantId: 'tiramisu',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
    alert('Tiramisu Seeded!');
  };


  return (
    <div className="p-5 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-zinc-900 dark:text-white">Menu Items</h2>
        <button 
          onClick={openAddModal}
          className="bg-[#1B6B4F] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:bg-[#2A8563] flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>

      {items.length === 0 && businessId === 'tiramisu' && (
        <button onClick={seedTiramisu} className="w-full bg-amber-500 text-white p-3 rounded-xl font-bold">
          Load Sample Menu
        </button>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="p-10 flex justify-center"><div className="w-8 h-8 rounded-full border-4 border-zinc-200 border-t-[#1B6B4F] animate-spin" /></div>
        ) : items.map(item => (
          <div key={item.id} className="bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-zinc-100 dark:border-zinc-800 flex gap-4">
            <img loading="lazy" src={item.image} alt={item.name.en} className="w-20 h-20 rounded-xl object-cover bg-zinc-100 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-3 h-3 rounded-sm border ${item.isVeg ? 'border-emerald-600 bg-emerald-100' : 'border-rose-600 bg-rose-100'} flex items-center justify-center`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                    </span>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-white truncate">{item.name.en}</h3>
                  </div>
                  <p className="text-[10px] text-zinc-500 line-clamp-2">{item.description.en}</p>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-extrabold text-[#1B6B4F] dark:text-emerald-400">₹{item.price}</span>
                <div className="flex gap-2">
                  <button onClick={() => openEditModal(item)} className="p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 hover:text-[#1B6B4F]">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 hover:text-rose-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex flex-col justify-end">
          <div className="bg-white dark:bg-zinc-900 w-full max-h-[90vh] overflow-y-auto rounded-t-3xl p-6 pb-12">
            <h3 className="text-lg font-black mb-4">{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-zinc-500">Name (English)</label>
                <input required type="text" value={formData.nameEn} onChange={e => setFormData({...formData, nameEn: e.target.value})} className="w-full mt-1 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm" />
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500">Description (English)</label>
                <textarea required rows={2} value={formData.descriptionEn} onChange={e => setFormData({...formData, descriptionEn: e.target.value})} className="w-full mt-1 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-500">Price (₹)</label>
                  <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full mt-1 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-500">Original Price</label>
                  <input type="number" value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: e.target.value})} className="w-full mt-1 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500">Category</label>
                <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full mt-1 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm" />
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500">Image URL</label>
                <input required type="url" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full mt-1 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm" />
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={formData.isVeg} onChange={e => setFormData({...formData, isVeg: e.target.checked})} className="w-4 h-4 rounded text-[#1B6B4F]" />
                  <span className="text-sm font-bold">Is Veg?</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={formData.isBestSeller} onChange={e => setFormData({...formData, isBestSeller: e.target.checked})} className="w-4 h-4 rounded text-[#1B6B4F]" />
                  <span className="text-sm font-bold">Best Seller</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl bg-zinc-100 font-bold text-zinc-600">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-[#1B6B4F] font-bold text-white shadow-lg">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
