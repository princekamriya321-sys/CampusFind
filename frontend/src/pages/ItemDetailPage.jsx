import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const ItemDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${id}`);
        setItem(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load item details.");
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const isOwner =
    user && item?.owner && user._id === (item.owner._id || item.owner);

  const handleToggleStatus = async () => {
    setActionLoading(true);
    try {
      const res = await api.patch(`/items/${id}/status`);
      setItem((prev) => ({ ...prev, status: res.data.data.status }));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this listing?")) return;
    setActionLoading(true);
    try {
      await api.delete(`/items/${id}`);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete listing.");
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-slate-500">
        Loading item details...
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-rose-600 font-medium">{error || "Item not found."}</p>
        <Link to="/" className="inline-block mt-4 text-blue-600 hover:underline">
          ← Back to Browse
        </Link>
      </div>
    );
  }

  const isLost = item.type === "lost";
  const isResolved = item.status === "resolved";
  const cleanPhone = item.owner?.phone?.replace(/\D/g, "");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900 mb-6"
      >
        ← Back to all listings
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-2">
        {/* Left: Item Photo */}
        <div className="bg-slate-100 flex items-center justify-center min-h-[320px]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full max-h-[480px] object-cover"
          />
        </div>

        {/* Right: Item Details + Contact + Owner Controls */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${
                  isLost
                    ? "bg-rose-100 text-rose-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {item.type}
              </span>

              <span className="text-xs font-medium bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                {item.category}
              </span>

              {isResolved && (
                <span className="text-xs font-bold uppercase bg-slate-900 text-white px-3 py-1 rounded-full">
                  Resolved
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold text-slate-900">{item.title}</h1>

            <p className="text-sm text-slate-500 mt-1">
              📍 {item.location} • Posted{" "}
              {new Date(item.createdAt).toLocaleDateString()}
            </p>

            <div className="mt-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Description
              </h2>
              <p className="text-slate-700 text-sm leading-relaxed mt-1 whitespace-pre-line">
                {item.description}
              </p>
            </div>

            {/* Posted By / Contact Card */}
            {item.owner && (
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Reported By
                </p>
                <p className="font-semibold text-slate-900 mt-1">
                  {item.owner.fullName}
                </p>
                <p className="text-xs text-slate-500">{item.owner.email}</p>

                {!isOwner && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cleanPhone && (
                      <a
                        href={`https://wa.me/${
                          cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone
                        }?text=${encodeURIComponent(
                          `Hi ${item.owner.fullName}, I saw your "${item.title}" listing on CampusFind!`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 rounded-lg transition"
                      >
                        WhatsApp ({item.owner.phone})
                      </a>
                    )}

                    <a
                      href={`mailto:${item.owner.email}?subject=${encodeURIComponent(
                        `CampusFind: ${item.title}`
                      )}`}
                      className="text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-lg transition"
                    >
                      Send Email
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Owner Controls */}
          {isOwner && (
            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleToggleStatus}
                disabled={actionLoading}
                className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition cursor-pointer disabled:opacity-50 ${
                  isResolved
                    ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                    : "bg-emerald-600 text-white hover:bg-emerald-500"
                }`}
              >
                {isResolved ? "Reopen Listing" : "✓ Mark as Resolved"}
              </button>

              <button
                onClick={handleDelete}
                disabled={actionLoading}
                className="py-2.5 px-4 rounded-xl text-sm font-semibold bg-rose-50 text-rose-600 hover:bg-rose-100 transition cursor-pointer disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetailPage;