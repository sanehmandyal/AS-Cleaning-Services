import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import * as FaIcons from "react-icons/fa";
import { FaPlus, FaEdit, FaTrash, FaTimes, FaToggleOn, FaToggleOff } from "react-icons/fa";
import { serviceApi } from "../../services/serviceApi";
import { galleryApi } from "../../services/galleryApi";
import { resolveMediaUrl } from "../../utils/mediaUrl";
import { Spinner, EmptyState } from "../../components/UIState";

const specializedDefaultServices = [
  {
    title: "Window & Glass Cleaning",
    slug: "glass-cleaning",
    category: "specialized",
    icon: "FaSprayCan",
    shortDescription: "Streak-free window glass, balcony railing glass, shower enclosure, and office partition cleaning.",
    description: "Restore crystal clarity to residential windows, sliding balcony doors, shower glass partitions, mirrors, and commercial glass panels.",
    image: "/images/services/glass-cleaning.jpg",
    imageAlt: "Window & Glass Cleaning - AS Full Home Deep Cleaning Service",
    price: 0,
    duration: "1-3 hours",
    features: ["Hard-water stain removal", "Window track vacuuming", "Streak-free squeegee finish"],
    included: ["Interior & accessible exterior glass", "Window tracks & frames", "Mirror & shower glass polish"],
    excluded: ["High-rise exterior rope access"],
    isActive: true,
  },
  {
    title: "Carpet Cleaning",
    slug: "carpet-cleaning",
    category: "specialized",
    icon: "FaBroom",
    shortDescription: "Deep carpet vacuuming, hot-water extraction shampooing, spot stain removal, and odor elimination.",
    description: "Revitalize residential and commercial carpets with high-suction extraction, fabric-safe shampooing, and allergen removal.",
    image: "/images/services/carpet-cleaning.jpg",
    imageAlt: "Carpet Cleaning - AS Full Home Deep Cleaning Service",
    price: 0,
    duration: "1-3 hours",
    features: ["HEPA dry vacuuming", "Spot stain pre-treatment", "High-suction extraction wash"],
    included: ["Deep dust extraction", "Eco-safe fabric shampooing", "Odor neutralization"],
    excluded: ["Permanent dye damage repair"],
    isActive: true,
  },
  {
    title: "Pillow & Mattress Dry Cleaning",
    slug: "mattress-cleaning",
    category: "specialized",
    icon: "FaHome",
    shortDescription: "Deep dry cleaning, dust-mite extraction, sanitization, and stain removal for mattresses and pillows.",
    description: "Keep your sleeping environment fresh and allergen-free with specialized pillow and mattress dry cleaning, steam sanitization, and stain treatment.",
    image: "/images/services/mattress-cleaning.jpg",
    imageAlt: "Pillow & Mattress Dry Cleaning - AS Full Home Deep Cleaning Service",
    price: 0,
    duration: "1-2 hours",
    features: ["Dust mite & allergen extraction", "Low-moisture dry-foam shampoo", "Odor & sweat stain treatment"],
    included: ["Both-side HEPA vacuuming", "Dry-foam sanitization", "Pillow freshening"],
    excluded: ["Torn mattress stitching"],
    isActive: true,
  },
  {
    title: "Dining Chair Restoration",
    slug: "chair-restoration",
    category: "specialized",
    icon: "FaCouch",
    shortDescription: "Deep upholstery cleaning, stain removal, and frame polishing to restore dining and office chairs.",
    description: "Restore stained, dull dining chairs and cushioned seating with fabric-safe shampoo extraction, grease spot removal, and frame polishing.",
    image: "/images/services/chair-restoration.jpg",
    imageAlt: "Dining Chair Restoration - AS Full Home Deep Cleaning Service",
    price: 0,
    duration: "1-2 hours",
    features: ["Fabric & leatherette cushion shampooing", "Food & grease spot removal", "Wood & metal frame polish"],
    included: ["Seat & backrest extraction", "Frame & leg detailing", "Stain & odor treatment"],
    excluded: ["Broken frame carpentry"],
    isActive: true,
  },
];

const emptyForm = {
  title: "",
  category: "popular",
  icon: "FaBroom",
  shortDescription: "",
  description: "",
  image: "/images/services/deep-cleaning.jpg",
  imageAlt: "",
  price: 0,
  duration: "1-2 hours",
  featuresText: "",
  includedText: "",
  excludedText: "",
  isActive: true,
};

const iconOptions = [
  "FaBroom", "FaWater", "FaHome", "FaBath", "FaUtensils", "FaCouch",
  "FaBuilding", "FaSprayCan", "FaShieldAlt", "FaPumpSoap", "FaGem", "FaClipboardList"
];

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await serviceApi.getAll({ all: true });
      const list = res.data?.data || [];
      const seenTitles = new Set();
      const unique = [];
      const duplicates = [];

      for (const s of list) {
        const key = (s.title || "").trim().toLowerCase();
        if (key && seenTitles.has(key)) {
          duplicates.push(s);
        } else {
          if (key) seenTitles.add(key);
          unique.push(s);
        }
      }

      setServices(unique);

      if (duplicates.length > 0) {
        await Promise.allSettled(duplicates.map((d) => serviceApi.remove(d._id)));
        toast.success(`Removed ${duplicates.length} duplicate service(s).`);
      }
    } catch {
      toast.error("Failed to load services.");
    } finally {
      setLoading(false);
    }
  };

  const missingDefaults = specializedDefaultServices.filter(
    (d) =>
      !services.some(
        (s) =>
          (s.slug || "").toLowerCase() === d.slug.toLowerCase() ||
          (s.title || "").trim().toLowerCase() === d.title.trim().toLowerCase()
      )
  );

  const handleSyncMissing = async () => {
    if (missingDefaults.length === 0) return;
    setSubmitting(true);
    try {
      const results = await Promise.allSettled(
        missingDefaults.map((srv) => serviceApi.create(srv))
      );
      const createdCount = results.filter((r) => r.status === "fulfilled").length;
      if (createdCount > 0) {
        toast.success(`Added ${createdCount} specialized service(s).`);
        await load();
      } else {
        toast.error("Could not add missing services.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    document.title = "Manage Services | Admin | AS Full Home Deep Cleaning Service";
    load();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (s) => {
    setEditingId(s._id);
    setForm({
      title: s.title,
      category: s.category || "popular",
      icon: s.icon || "FaBroom",
      shortDescription: s.shortDescription || "",
      description: s.description || "",
      image: s.image || "",
      imageAlt: s.imageAlt || "",
      price: s.price || 0,
      duration: s.duration || "1-2 hours",
      featuresText: (s.features || []).join("\n"),
      includedText: (s.included || []).join("\n"),
      excludedText: (s.excluded || []).join("\n"),
      isActive: s.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      title: form.title,
      category: form.category,
      icon: form.icon,
      shortDescription: form.shortDescription,
      description: form.description,
      image: form.image,
      imageAlt: form.imageAlt || form.title,
      price: Number(form.price),
      duration: form.duration,
      features: form.featuresText.split("\n").map((f) => f.trim()).filter(Boolean),
      included: form.includedText.split("\n").map((f) => f.trim()).filter(Boolean),
      excluded: form.excludedText.split("\n").map((f) => f.trim()).filter(Boolean),
      isActive: form.isActive,
    };
    try {
      if (editingId) {
        await serviceApi.update(editingId, payload);
        toast.success("Service updated.");
      } else {
        await serviceApi.create(payload);
        toast.success("Service created.");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save service.");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleActive = async (s) => {
    try {
      await serviceApi.update(s._id, { isActive: !s.isActive });
      toast.success(`Service ${!s.isActive ? "enabled" : "disabled"}.`);
      load();
    } catch (err) {
      toast.error("Failed to update service.");
    }
  };

  const confirmDelete = async () => {
    setSubmitting(true);
    try {
      await serviceApi.remove(deleteId);
      toast.success("Service deleted.");
      setDeleteId(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete service.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-ink">Manage Services</h1>
        <div className="flex items-center gap-2">
          {missingDefaults.length > 0 && (
            <button
              type="button"
              onClick={handleSyncMissing}
              disabled={submitting}
              className="px-3 py-2 rounded-lg border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              + Sync {missingDefaults.length} Missing
            </button>
          )}
          <button
            onClick={openCreate}
            className="btn-primary !py-2 !px-3.5 sm:!py-2.5 sm:!px-5 text-xs sm:text-sm shrink-0 whitespace-nowrap"
          >
            <FaPlus size={11} />
            <span className="hidden xs:inline">Add Service</span>
            <span className="xs:hidden">Add</span>
          </button>
        </div>
      </div>

      <div className="card p-4 sm:p-6 w-full min-w-0">
        {loading ? (
          <Spinner />
        ) : services.length === 0 ? (
          <EmptyState title="No services yet" subtitle="Add your first service to get started." />
        ) : (
          <div>
            {/* Mobile Card List View (Visible on Phones < 640px) */}
            <div className="block sm:hidden space-y-3">
              {services.map((s) => {
                const Icon = FaIcons[s.icon] || FaIcons.FaBroom;
                return (
                  <div
                    key={s._id}
                    className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-sky-50 text-primary flex items-center justify-center shrink-0">
                          <Icon size={13} />
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-semibold text-slate-900 text-xs sm:text-sm truncate">
                            {s.title}
                          </h4>
                          <p className="text-[11px] text-slate-400 capitalize">{s.category} • {s.duration}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900 text-xs shrink-0">
                        {s.price > 0 ? `₹${s.price}` : "Quote"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                      <button
                        onClick={() => toggleActive(s)}
                        className="flex items-center gap-1.5 text-xs font-semibold"
                      >
                        {s.isActive ? (
                          <span className="flex items-center gap-1 text-emerald-600 text-[11px]">
                            <FaToggleOn size={16} /> Active
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-slate-400 text-[11px]">
                            <FaToggleOff size={16} /> Disabled
                          </span>
                        )}
                      </button>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => openEdit(s)}
                          className="text-primary hover:text-sky-700 p-1 text-sm"
                          aria-label="Edit service"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => setDeleteId(s._id)}
                          className="text-red-400 hover:text-red-600 p-1 text-sm"
                          aria-label="Delete service"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop / Tablet Table View (Visible on sm: screens and up) */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-ink/40 border-b border-gray-100">
                    <th className="py-3 pr-4 font-medium">Service</th>
                    <th className="py-3 pr-4 font-medium">Price</th>
                    <th className="py-3 pr-4 font-medium">Duration</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 pr-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => {
                    const Icon = FaIcons[s.icon] || FaIcons.FaBroom;
                    return (
                      <tr key={s._id} className="border-b border-gray-50 last:border-0">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-lg bg-sky-50 text-primary flex items-center justify-center shrink-0">
                              <Icon size={14} />
                            </span>
                            <span className="font-medium text-ink">{s.title}</span>
                          </div>
                        </td>
                        <td className="py-3 pr-4 font-semibold text-slate-900">
                          {s.price > 0 ? `₹${s.price}` : "Custom Quote"}
                        </td>
                        <td className="py-3 pr-4">{s.duration}</td>
                        <td className="py-3 pr-4">
                          <button onClick={() => toggleActive(s)} className="flex items-center gap-1.5 text-xs font-semibold">
                            {s.isActive ? (
                              <span className="flex items-center gap-1.5 text-success"><FaToggleOn size={18} /> Active</span>
                            ) : (
                              <span className="flex items-center gap-1.5 text-ink/40"><FaToggleOff size={18} /> Disabled</span>
                            )}
                          </button>
                        </td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <button onClick={() => openEdit(s)} className="text-primary hover:text-primary-dark" aria-label="Edit service">
                              <FaEdit />
                            </button>
                            <button onClick={() => setDeleteId(s._id)} className="text-red-400 hover:text-red-600" aria-label="Delete service">
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8">
          <div className="bg-white rounded-xl2 p-6 max-w-2xl w-full relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
              <div>
                <h3 className="font-display font-semibold text-lg text-ink">
                  {editingId ? "Edit Service" : "Add New Service"}
                </h3>
                <p className="text-xs text-slate-500">
                  Update service details, pricing, features, and cover photo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Service Title *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="input-field"
                    placeholder="e.g. Glass Cleaning & Window Washing"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="input-field"
                  >
                    <option value="popular">Popular Services</option>
                    <option value="home">Home & Villa</option>
                    <option value="specialized">Specialized Cleaning</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Price, Duration & Icon (Equal 3-column grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Starting Price (₹) *
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="input-field"
                    placeholder="0 for Custom Quote"
                  />
                  <span className="text-[11px] text-slate-400 mt-1 block">0 = Free Consultation</span>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Duration *
                  </label>
                  <input
                    required
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className="input-field"
                    placeholder="e.g. 1-2 hours"
                  />
                  <span className="text-[11px] text-slate-400 mt-1 block">Est. job completion time</span>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Icon
                  </label>
                  <select
                    value={form.icon}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    className="input-field"
                  >
                    {iconOptions.map((i) => (
                      <option key={i} value={i}>
                        {i.replace(/^Fa/, "")}
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-slate-400 mt-1 block">Display badge icon</span>
                </div>
              </div>

              {/* Image Section: Device Upload + URL + Quick Presets */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Service Cover Image *
                </label>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Thumbnail Preview */}
                  <div className="w-20 h-20 rounded-xl bg-white border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center shadow-sm">
                    {form.image ? (
                      <img
                        src={resolveMediaUrl(form.image)}
                        alt={form.imageAlt || "Service preview"}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/images/services/deep-cleaning.jpg";
                        }}
                      />
                    ) : (
                      <span className="text-xs text-slate-400">No Image</span>
                    )}
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    {/* Device Upload Button */}
                    <div className="flex items-center gap-2">
                      <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-medium shadow-sm transition-all">
                        <FaIcons.FaCloudUploadAlt size={16} />
                        <span>Upload from Device</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            if (file.size > 5 * 1024 * 1024) {
                              toast.error("Please choose an image under 5MB");
                              return;
                            }
                            try {
                              const res = await galleryApi.uploadImage(file);
                              setForm((prev) => ({ ...prev, image: res.data.data.url }));
                              toast.success("Image uploaded to server!");
                            } catch {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                setForm((prev) => ({ ...prev, image: event.target.result }));
                                toast.success("Image loaded from device!");
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                      <span className="text-xs text-slate-400">or enter path / URL below</span>
                    </div>

                    {/* Image URL Input */}
                    <input
                      required
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      className="input-field bg-white text-xs"
                      placeholder="/images/services/... or https://..."
                    />
                    <input
                      value={form.imageAlt}
                      onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
                      className="input-field bg-white text-xs"
                      placeholder="SEO Image Alt Text (e.g. Sofa deep cleaning in Gurugram)"
                    />
                  </div>
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Short Summary *
                </label>
                <input
                  required
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="input-field"
                  placeholder="1-2 sentences summarizing the service on service cards & search previews"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Details & Scope *
                </label>
                <textarea
                  required
                  rows="3"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field resize-none"
                  placeholder="Detailed explanation of the process, equipment, and cleaning standards used..."
                />
              </div>

              {/* Key Features (Single clean textarea) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Key Features & Highlights
                  </label>
                  <span className="text-[11px] text-slate-400">One feature per line</span>
                </div>
                <textarea
                  rows="3"
                  value={form.featuresText}
                  onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                  className="input-field resize-none text-xs"
                  placeholder="High-pressure mechanized equipment&#10;Eco-friendly & non-toxic chemicals&#10;Verified & trained technicians&#10;100% satisfaction guarantee"
                />
              </div>

              {/* Visibility Status */}
              <div className="pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300"
                  />
                  <span className="font-medium">Active (visible to customers on website & navigation)</span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-3 text-sm font-semibold disabled:opacity-60"
                >
                  {submitting ? "Saving Service..." : editingId ? "Update Service" : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-xl2 p-6 max-w-sm w-full">
            <h3 className="font-display font-semibold text-lg text-ink mb-2">Delete Service?</h3>
            <p className="text-sm text-ink/60 mb-6">This will permanently remove the service listing.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1">Cancel</button>
              <button
                onClick={confirmDelete}
                disabled={submitting}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full px-4 disabled:opacity-60"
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

export default AdminServices;
