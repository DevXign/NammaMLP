import React, { useState } from 'react';
import { collection, doc, setDoc, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
// We need to import the mock data from customer-web
import { initialRestaurants } from '../../../customer-web/src/data/restaurants';

export const Seed = () => {
  const [status, setStatus] = useState('Idle');

  const handleSeed = async () => {
    setStatus('Seeding...');
    try {
      // 1. Seed Merchants
      const merchants = [
        { id: 'tiramisu', password: 'password123', name: 'Tiramisu Italian Bakery & Shakes' },
        { id: 'belgian_waffles', password: 'password123', name: 'Belgian Waffles' },
        { id: 'momos_food_court', password: 'password123', name: 'Momos Food Court' }
      ];

      for (const m of merchants) {
        await setDoc(doc(db, 'merchants', m.id), m);
      }

      // 2. Seed Restaurants
      for (const r of initialRestaurants) {
        const { menu, ...restData } = r;
        
        // Add restaurant doc
        await setDoc(doc(db, 'restaurants', r.id), restData);

        // Add menu items
        for (const item of menu) {
          await setDoc(doc(db, 'menu_items', item.id), {
            ...item,
            restaurantId: r.id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        }
      }

      setStatus('Seeding Complete! 🎉');
    } catch (err: any) {
      console.error(err);
      setStatus(`Error: ${err.message}`);
    }
  };

  return (
    <div className="p-10 bg-white min-h-screen text-black">
      <h1 className="text-2xl font-bold mb-4">Database Seeder</h1>
      <button onClick={handleSeed} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">
        Run Seed
      </button>
      <p className="mt-4 text-sm font-mono">{status}</p>
    </div>
  );
};
