import { Link } from "react-router-dom";

const ItemCard = ({ item }) => {
  const isLost = item.type === "lost";
  const isResolved = item.status === "resolved";

  return (
    <Link
      to={`/items/${item._id}`}
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
    >
      {/* Image + Top Badges */}
      <div className="relative h-48 bg-slate-100 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        <span
          className={`absolute top-3 left-3 text-xs font-bold uppercase px-2.5 py-1 rounded-full ${
            isLost
              ? "bg-rose-600 text-white"
              : "bg-emerald-600 text-white"
          }`}
        >
          {item.type}
        </span>

        {isResolved && (
          <span className="absolute top-3 right-3 text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-slate-900/85 text-white">
            Resolved
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
            {item.category}
          </span>
          <h3 className="text-lg font-bold text-slate-900 mt-2 line-clamp-1 group-hover:text-blue-600 transition">
            {item.title}
          </h3>
          <p className="text-sm text-slate-500 mt-1 line-clamp-2">
            {item.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="truncate max-w-[65%]">📍 {item.location}</span>
          <span>{new Date(item.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;