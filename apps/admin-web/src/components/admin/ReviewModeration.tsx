import React, { useState } from 'react';
import { Star, Search, Trash2, ShieldAlert, CheckCircle2, MessageSquare, X } from 'lucide-react';

export const ReviewModeration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'flagged'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; reviewId: string | null }>({ isOpen: false, reviewId: null });

  // Mock Data
  const [reviews, setReviews] = useState([
    { id: 'REV-01', customer: 'Arjun M', business: 'Tiramisu Bakery', rating: 5, comment: 'Best tiramisu in town! Delivery was super fast.', date: '2026-08-01', flagged: false },
    { id: 'REV-02', customer: 'Priya K', business: 'Nandhana Palace', rating: 1, comment: 'Food was completely cold and the packaging was torn.', date: '2026-08-01', flagged: true },
    { id: 'REV-03', customer: 'Rahul Desai', business: 'Apollo Pharmacy', rating: 4, comment: 'Got my medicines on time, thanks.', date: '2026-07-31', flagged: false },
    { id: 'REV-04', customer: 'Sneha Rao', business: 'Burger King', rating: 1, comment: 'Terrible service. The delivery boy was very rude!', date: '2026-07-30', flagged: true },
  ]);

  const filteredReviews = reviews.filter(r => 
    (activeTab === 'all' || (activeTab === 'flagged' && r.flagged)) &&
    (r.business.toLowerCase().includes(searchTerm.toLowerCase()) || r.customer.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDelete = () => {
    setReviews(reviews.filter(r => r.id !== deleteModal.reviewId));
    setDeleteModal({ isOpen: false, reviewId: null });
  };

  const toggleFlag = (id: string) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, flagged: !r.flagged } : r));
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Star className="w-6 h-6 text-[#1B6B4F]" />
            Review Moderation
          </h2>
          <p className="text-sm text-zinc-500">Monitor customer feedback, resolve flagged reviews, and maintain platform quality.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'all' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              All Reviews
            </button>
            <button
              onClick={() => setActiveTab('flagged')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'flagged' 
                  ? 'bg-red-50 text-red-600 dark:bg-red-900/20' 
                  : 'text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10'
              }`}
            >
              Flagged Content
              {reviews.filter(r => r.flagged).length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 bg-red-100 text-red-700 rounded-md text-[10px] animate-pulse">{reviews.filter(r => r.flagged).length}</span>
              )}
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search business or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {filteredReviews.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 font-medium">No reviews found.</div>
          ) : (
            filteredReviews.map(review => (
              <div key={review.id} className={`p-6 transition-colors ${review.flagged ? 'bg-red-50/50 dark:bg-red-900/5' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'}`}>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-500' : 'text-zinc-300 dark:text-zinc-700'}`} />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-zinc-500">{review.date}</span>
                      {review.flagged && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                          <ShieldAlert className="w-3 h-3" /> Flagged
                        </span>
                      )}
                    </div>
                    
                    <p className="text-zinc-900 dark:text-white text-sm font-medium mb-3">"{review.comment}"</p>
                    
                    <div className="flex items-center gap-4 text-xs font-bold text-zinc-500">
                      <span className="text-[#1B6B4F] dark:text-emerald-400">👤 {review.customer}</span>
                      <span className="text-zinc-400">to</span>
                      <span className="text-blue-600 dark:text-blue-400">🏪 {review.business}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button 
                      onClick={() => toggleFlag(review.id)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                        review.flagged 
                          ? 'bg-zinc-100 border-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300' 
                          : 'bg-red-50 border-red-100 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:border-red-900/50 dark:hover:bg-red-900/40'
                      }`}
                    >
                      {review.flagged ? 'Unflag Review' : 'Flag for Review'}
                    </button>
                    <button 
                      onClick={() => setDeleteModal({ isOpen: true, reviewId: review.id })}
                      className="text-xs font-bold px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Delete Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Delete Review?</h3>
              <p className="text-sm text-zinc-500 mb-0">This review will be permanently removed from the merchant's profile and the platform.</p>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button 
                onClick={() => setDeleteModal({ isOpen: false, reviewId: null })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
