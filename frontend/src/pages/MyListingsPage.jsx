import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ItemCard from "../components/ItemCard";

const MyListingsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyItems = async () => {
      try {
        const res = await api.get("/items/my-items");
        setItems(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch my listings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyItems();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Listings</h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage the lost and found items you have reported on CampusFind.
          </p>
        </div>

        <Link
          to="/report"
          className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2.5 rounded-xl transition"
        >
          + Report New Item
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-500">
          Loading your listings...
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-600 font-medium">
            You haven&apos;t reported any items yet.
          </p>
          <Link
            to="/report"
            className="inline-block mt-3 text-sm text-blue-600 font-semibold hover:underline"
          >
            Create your first listing →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ItemCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListingsPage;