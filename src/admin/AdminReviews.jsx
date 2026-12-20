import React, { useEffect, useState } from 'react';
import { Star, Trash2, Search, MessageSquare, CheckCircle2 } from 'lucide-react';
import { fetchAllReviews, deleteReview } from '../firebase/reviewService';
import { RatingStars } from '../components/common/RatingStars';
import { useGlobalLoader } from '../context/LoadingContext';
import toast from 'react-hot-toast';

export const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { startLoading, stopLoading } = useGlobalLoader();

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    setLoading(true);
    startLoading('Loading reviews...');
    try {
      const data = await fetchAllReviews();
      setReviews(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this customer review?')) {
      startLoading('Removing review...');
      try {
        await deleteReview(id);
        setReviews(prev => prev.filter(r => r.id !== id));
        toast.success('Review removed.');
      } catch (e) {
        toast.error('Failed to remove review');
      } finally {
        stopLoading();
      }
    }
  };

  const filtered = reviews.filter(r => {
    if (searchTerm.trim() === '') return true;
    const q = searchTerm.toLowerCase();
    return (
      r.userName?.toLowerCase().includes(q) ||
      r.title?.toLowerCase().includes(q) ||
      r.comment?.toLowerCase().includes(q) ||
      r.productId?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-luxury-200 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-500 block mb-1">
            Reputation & Feedback
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
            Customer Reviews ({reviews.length})
          </h1>
        </div>

        <div className="relative sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search reviews..."
            className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-luxury-200 bg-white focus:outline-none focus:border-luxury-600 font-sans shadow-sm"
          />
        </div>
      </div>

      {/* Reviews Table */}
      <div className="bg-white rounded-3xl border border-luxury-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs min-w-[650px]">
            <thead>
              <tr className="bg-luxury-50/80 border-b border-luxury-200 text-luxury-500 uppercase tracking-wider text-[10px]">
                <th className="py-4 px-6 font-semibold">Product ID</th>
                <th className="py-4 px-4 font-semibold">Author</th>
                <th className="py-4 px-4 font-semibold">Rating</th>
                <th className="py-4 px-6 font-semibold">Review Commentary</th>
                <th className="py-4 px-4 font-semibold">Date</th>
                <th className="py-4 px-6 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-100">
              {filtered.map((rev) => (
                <tr key={rev.id} className="hover:bg-luxury-50/50 transition-colors">
                  
                  <td className="py-4 px-6 font-mono text-[11px] font-semibold text-luxury-900">
                    {rev.productId}
                  </td>

                  <td className="py-4 px-4 font-semibold text-luxury-900">
                    {rev.userName}
                  </td>

                  <td className="py-4 px-4">
                    <RatingStars rating={rev.rating} size={14} showNumber={false} />
                  </td>

                  <td className="py-4 px-6 max-w-sm">
                    {rev.title && (
                      <p className="font-serif font-semibold text-luxury-900 text-xs mb-0.5">
                        {rev.title}
                      </p>
                    )}
                    <p className="text-luxury-600 font-light text-xs line-clamp-2">
                      {rev.comment}
                    </p>
                  </td>

                  <td className="py-4 px-4 text-luxury-400 text-[11px]">
                    {rev.date}
                  </td>

                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => handleDelete(rev.id)}
                      className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                      title="Delete review"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

