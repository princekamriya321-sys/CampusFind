import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const CreateItemPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "lost",
    category: "Electronics",
    location: "",
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!image) {
      return setError("Please select an image of the item.");
    }

    // Pack text fields + image file into FormData for Multer
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("type", formData.type);
    data.append("category", formData.category);
    data.append("location", formData.location);
    data.append("image", image); // Must match upload.single("image") in backend

    setSubmitting(true);
    try {
      await api.post("/items", data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to report item");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">
          Report a Lost or Found Item
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Provide clear details and a photo so others on campus can identify it.
        </p>

        {error && (
          <div className="bg-rose-50 text-rose-600 text-sm px-4 py-3 rounded-lg mb-4 border border-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Lost vs Found & Category Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Listing Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="lost">🔴 Lost Item</option>
                <option value="found">🟢 Found Item</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Electronics">Electronics</option>
                <option value="ID Cards & Documents">ID Cards & Documents</option>
                <option value="Keys & Wallets">Keys & Wallets</option>
                <option value="Books & Notes">Books & Notes</option>
                <option value="Accessories">Accessories</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Item Title
            </label>
            <input
              type="text"
              name="title"
              required
              placeholder="e.g. Black Sony Headphones / Student ID Card"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Campus Location
            </label>
            <input
              type="text"
              name="location"
              required
              placeholder="e.g. Central Library 2nd Floor / Jasper Hostel"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              required
              placeholder="Any unique marks, stickers, color, or time you lost/found it..."
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Item Photo
            </label>
            <input
              type="file"
              accept="image/*"
              required
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-300 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
          >
            {submitting ? "Uploading to Cloudinary..." : "Submit Report"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateItemPage;