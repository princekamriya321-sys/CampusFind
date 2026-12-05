import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user } = useAuth();
  const initial = user?.fullName?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
          <div className="w-14 h-14 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xl flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">{user?.fullName}</h1>
            <p className="text-sm text-slate-500">IIT (ISM) Dhanbad Campus Member</p>
          </div>
        </div>

        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <dt className="text-slate-500">Email</dt>
            <dd className="font-medium text-slate-900">{user?.email}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <dt className="text-slate-500">Phone</dt>
            <dd className="font-medium text-slate-900">
              {user?.phone || "Not provided"}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex gap-3">
          <Link
            to="/my-listings"
            className="flex-1 text-center bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2.5 rounded-xl transition"
          >
            View My Listings
          </Link>
          <Link
            to="/report"
            className="flex-1 text-center bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2.5 rounded-xl transition"
          >
            + Report Item
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;