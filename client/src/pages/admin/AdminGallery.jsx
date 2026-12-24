import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaCloudUploadAlt,
  FaStar,
  FaImages,
} from "react-icons/fa";
import { galleryApi } from "../../services/galleryApi";
import { resolveMediaUrl } from "../../utils/mediaUrl";
import { Spinner, EmptyState } from "../../components/UIState";

const categoryOptions = [
  "Full Home Deep Cleaning",
  "Sofa Cleaning",
  "Bathroom Cleaning",
  "Kitchen Deep Cleaning",
  "Office Cleaning",
  "Glass Cleaning",
  "Floor Scrubbing",
  "Move-In / Move-Out Cleaning",
  "Water Tank Cleaning",
];

const emptyForm = {
  title: "",
  imageUrl: "",
  altText: "",
  description: "",
  category: "Full Home Deep Cleaning",
  isFeatured: false,
  isActive: true,
};

const AdminGallery = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const load = () => {
    setLoading(true);
    galleryApi
      .getAll({ all: true })
      .then((res) => setItems(res.data?.data || []))
      .catch(() => toast.error("Failed to load gallery items."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    document.title = "Manage Gallery | Admin | A S Full Home Deep Cleaning";
    load();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      imageUrl: item.imageUrl || "",
      altText: item.altText || "",
      description: item.description || "",
      category: item.category || "Full Home Deep Cleaning",
      isFeatured: Boolean(item.isFeatured),
      isActive: item.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Please choose an image under 5MB");
      return;
    }
    setUploading(true);
    try {
      const res = await galleryApi.uploadImage(file);
      setForm((prev) => ({
        ...prev,
        imageUrl: res.data.data.url,
        altText: prev.altText || file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
      }));
      toast.success("Photo uploaded successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed. Check image format/size.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.imageUrl.trim()) {
      toast.error("Title and image are required.");
      return;
    }
    setSubmitting(true);
    try {
      if (editingId) {
        await galleryApi.update(editingId, form);
        toast.success("Gallery photo updated.");
      } else {
        await galleryApi.create(form);
        toast.success("Gallery photo added.");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save gallery item.");
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    setSubmitting(true);
    try {
      await galleryApi.remove(deleteId);
      toast.success("Gallery photo deleted.");
      setDeleteId(null);
      load();
    } catch (err) {
      toast.error("Failed to delete photo.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-w-0">
      <div className="flex items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink">Manage Gallery &amp; Media</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload, edit alt text, and assign photos to service categories.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="btn-primary !py-2 !px-3.5 sm:!py-2.5 sm:!px-5 text-xs sm:text-sm shrink-0 whitespace-nowrap"
        >
          <FaPlus size={11} />
          <span>Add Photo</span>
        </button>
      </div>

      <div className="card p-4 sm:p-6">
        {loading ? (
          <Spinner />
        ) : items.length === 0 ? (
          <EmptyState
            title="No gallery photos uploaded yet"
            subtitle="Upload authentic cleaning photos or project highlights to display on the Gallery page."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => (
              <div
                key={item._id}
                className="rounded-xl border border-slate-200 overflow-hidden bg-white flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-slate-100">
                    <img
                      src={resolveMediaUrl(item.imageUrl)}
                      alt={item.altText || item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "/images/services/deep-cleaning.jpg";
                      }}
                    />
                    <span className="absolute top-2.5 left-2.5 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    {!item.isActive && (
                      <span className="absolute top-2.5 right-2.5 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Hidden
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-sm text-slate-900 truncate">{item.title}</h3>
                      {item.isFeatured && <FaStar className="text-amber-400 shrink-0 text-xs" />}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                      {item.description || item.altText || "No description"}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-end gap-2 bg-slate-50/50">
                  <button
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-primary px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                  >
                    <FaEdit size={11} /> Edit
                  </button>
                  <button
                    onClick={() => setDeleteId(item._id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                  >
                    <FaTrash size={11} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <FaImages className="text-primary" />
                {editingId ? "Edit Gallery Photo" : "Add Gallery Photo"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="input-label">Photo Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="input-field"
                  placeholder="e.g. Sector 57 Apartment Deep Clean"
                />
              </div>

              <div>
                <label className="input-label">Service Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="input-field"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Upload Photo or Paste URL *
                </label>
                {form.imageUrl && (
                  <img
                    src={resolveMediaUrl(form.imageUrl)}
                    alt="Preview"
                    className="w-full h-36 object-cover rounded-lg border border-slate-200"
                  />
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-semibold">
                    <FaCloudUploadAlt size={15} />
                    <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </label>
                </div>
                <input
                  required
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  className="input-field bg-white text-xs"
                  placeholder="/uploads/... or https://..."
                />
              </div>

              <div>
                <label className="input-label">SEO Alt Text</label>
                <input
                  value={form.altText}
                  onChange={(e) => setForm({ ...form, altText: e.target.value })}
                  className="input-field"
                  placeholder="Descriptive alt text for search engines"
                />
              </div>

              <div>
                <label className="input-label">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field"
                  placeholder="Short description of the work or equipment shown"
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <span>Visible on Website</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  />
                  <span>Featured</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Cancel
                </button>
                <button type="submit" disabled={submitting || uploading} className="btn-primary text-xs">
                  {submitting ? "Saving..." : editingId ? "Save Changes" : "Add Photo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
            <h3 className="font-bold text-lg text-slate-900">Delete Gallery Photo?</h3>
            <p className="text-xs text-slate-500">This action will remove the photo from your website gallery.</p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setDeleteId(null)} className="btn-secondary text-xs">
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={submitting}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg text-xs"
              >
                {submitting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
