import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaSave,
  FaBuilding,
  FaHome,
  FaMapMarkerAlt,
  FaSearch,
  FaUserShield,
  FaPlus,
  FaTrash,
  FaCloudUploadAlt,
  FaCameraRetro,
} from "react-icons/fa";
import { authApi } from "../../services/authApi";
import { settingsApi } from "../../services/settingsApi";
import { galleryApi } from "../../services/galleryApi";
import { resolveMediaUrl } from "../../utils/mediaUrl";
import { useAuth } from "../../context/AuthContext";
import { useSite, defaultSiteSettings } from "../../context/SiteContext";

const tabs = [
  { id: "business", label: "Business & Contact", icon: FaBuilding },
  { id: "content", label: "Homepage & About", icon: FaHome },
  { id: "showcase", label: "Before & After", icon: FaCameraRetro },
  { id: "areas", label: "Service Areas & FAQs", icon: FaMapMarkerAlt },
  { id: "seo", label: "SEO & Social Links", icon: FaSearch },
  { id: "account", label: "Admin Account", icon: FaUserShield },
];

const AdminSettings = () => {
  const { user, updateUser } = useAuth();
  const { settings, refreshSettings } = useSite();

  const [activeTab, setActiveTab] = useState("business");
  const [accountForm, setAccountForm] = useState({ name: "", phone: "", password: "" });
  const [siteForm, setSiteForm] = useState(defaultSiteSettings);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Settings & CMS | Admin | AS Full Home Deep Cleaning Service";
    if (user) {
      setAccountForm({ name: user.name || "", phone: user.phone || "", password: "" });
    }
  }, [user]);

  useEffect(() => {
    if (settings) {
      setSiteForm({
        ...defaultSiteSettings,
        ...settings,
        homepage: { ...defaultSiteSettings.homepage, ...(settings.homepage || {}) },
        aboutPage: { ...defaultSiteSettings.aboutPage, ...(settings.aboutPage || {}) },
        seo: { ...defaultSiteSettings.seo, ...(settings.seo || {}) },
        socialLinks: { ...defaultSiteSettings.socialLinks, ...(settings.socialLinks || {}) },
        serviceAreas: settings.serviceAreas || defaultSiteSettings.serviceAreas,
        faqs: settings.faqs || defaultSiteSettings.faqs,
        transformations: settings.transformations || [],
      });
    }
  }, [settings]);

  const handleAccountSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await authApi.updateProfile(accountForm);
      updateUser(res.data.data);
      toast.success("Admin account updated.");
      setAccountForm((f) => ({ ...f, password: "" }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update account.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSiteSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await settingsApi.update(siteForm);
      await refreshSettings();
      toast.success("Website settings saved and published!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save website settings.");
    } finally {
      setSubmitting(false);
    }
  };

  const addServiceArea = () => {
    setSiteForm((prev) => ({
      ...prev,
      serviceAreas: [
        ...(prev.serviceAreas || []),
        { name: "", state: "Haryana", region: "Gurugram", areasText: "", isActive: true },
      ],
    }));
  };

  const removeServiceArea = (idx) => {
    setSiteForm((prev) => ({
      ...prev,
      serviceAreas: prev.serviceAreas.filter((_, i) => i !== idx),
    }));
  };

  const addFaq = () => {
    setSiteForm((prev) => ({
      ...prev,
      faqs: [...(prev.faqs || []), { question: "", answer: "", category: "General" }],
    }));
  };

  const removeFaq = (idx) => {
    setSiteForm((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== idx),
    }));
  };

  const uploadDeviceImage = async (file, onUrl) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Please choose an image under 5MB");
      return;
    }
    try {
      const res = await galleryApi.uploadImage(file);
      onUrl(res.data.data.url);
      toast.success("Image uploaded!");
    } catch {
      const reader = new FileReader();
      reader.onload = (e) => {
        onUrl(e.target.result);
        toast.success("Image loaded from device!");
      };
      reader.readAsDataURL(file);
    }
  };

  const addTransformation = () => {
    setSiteForm((prev) => ({
      ...prev,
      transformations: [
        ...(prev.transformations || []),
        {
          title: "",
          tagline: "",
          image: "",
          beforeText: "",
          afterText: "",
          serviceLink: "/booking",
          time: "1-2 Hours",
          highlight: "",
        },
      ],
    }));
  };

  const removeTransformation = (idx) => {
    setSiteForm((prev) => ({
      ...prev,
      transformations: prev.transformations.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="w-full min-w-0">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-ink">Website Settings &amp; CMS</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage contact details, WhatsApp number, homepage copy, service areas, FAQs, and SEO live without editing code.
        </p>
      </div>

      {/* Responsive Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-primary text-white shadow-xs"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <tab.icon size={12} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Business & Contact */}
      {activeTab === "business" && (
        <form onSubmit={handleSiteSave} className="card p-5 sm:p-8 max-w-3xl space-y-4">
          <h2 className="font-display font-semibold text-lg text-ink border-b border-slate-100 pb-3">
            Business &amp; Contact Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Business Name</label>
              <input
                value={siteForm.businessName}
                onChange={(e) => setSiteForm({ ...siteForm, businessName: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Tagline</label>
              <input
                value={siteForm.tagline}
                onChange={(e) => setSiteForm({ ...siteForm, tagline: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Display Phone Number</label>
              <input
                value={siteForm.phone}
                onChange={(e) => setSiteForm({ ...siteForm, phone: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">WhatsApp Number (with country code, e.g. 917337434538)</label>
              <input
                value={siteForm.whatsappNumber}
                onChange={(e) => setSiteForm({ ...siteForm, whatsappNumber: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Business Hours</label>
              <input
                value={siteForm.businessHours}
                onChange={(e) => setSiteForm({ ...siteForm, businessHours: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Email Address (optional)</label>
              <input
                type="email"
                value={siteForm.email || ""}
                onChange={(e) => setSiteForm({ ...siteForm, email: e.target.value })}
                className="input-field"
                placeholder="contact@example.com"
              />
            </div>
            <div>
              <label className="input-label">Google Rating</label>
              <input
                value={siteForm.googleRating}
                onChange={(e) => setSiteForm({ ...siteForm, googleRating: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Google Reviews Count</label>
              <input
                value={siteForm.googleReviewsCount}
                onChange={(e) => setSiteForm({ ...siteForm, googleReviewsCount: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="input-label">Full Office Address</label>
            <textarea
              rows={2}
              value={siteForm.address}
              onChange={(e) => setSiteForm({ ...siteForm, address: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">Google Map Embed Query</label>
            <input
              value={siteForm.mapQuery}
              onChange={(e) => setSiteForm({ ...siteForm, mapQuery: e.target.value })}
              className="input-field text-xs"
            />
          </div>

          <button type="submit" disabled={submitting} className="btn-primary">
            <FaSave /> {submitting ? "Saving..." : "Save Business Settings"}
          </button>
        </form>
      )}

      {/* Tab 2: Homepage & About CMS */}
      {activeTab === "content" && (
        <form onSubmit={handleSiteSave} className="card p-5 sm:p-8 max-w-3xl space-y-5">
          <h2 className="font-display font-semibold text-lg text-ink border-b border-slate-100 pb-3">
            Homepage &amp; About Page Content
          </h2>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Homepage Hero</h3>
            <div>
              <label className="input-label">Status Badge</label>
              <input
                value={siteForm.homepage.heroBadge}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    homepage: { ...siteForm.homepage, heroBadge: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Hero Main Heading</label>
              <input
                value={siteForm.homepage.heroTitle}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    homepage: { ...siteForm.homepage, heroTitle: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Hero Subtitle</label>
              <textarea
                rows={3}
                value={siteForm.homepage.heroSubtitle}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    homepage: { ...siteForm.homepage, heroSubtitle: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
              <label className="input-label mb-0">Hero Photo (Upload from Device)</label>
              {siteForm.homepage.heroImage && (
                <img
                  src={resolveMediaUrl(siteForm.homepage.heroImage)}
                  alt="Hero preview"
                  className="w-full h-40 object-cover rounded-xl border border-slate-200"
                />
              )}
              <div className="flex flex-wrap items-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-semibold">
                  <FaCloudUploadAlt size={15} />
                  <span>Upload Hero Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      uploadDeviceImage(e.target.files?.[0], (url) =>
                        setSiteForm((prev) => ({
                          ...prev,
                          homepage: { ...prev.homepage, heroImage: url },
                        }))
                      )
                    }
                  />
                </label>
                <input
                  value={siteForm.homepage.heroImage || ""}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      homepage: { ...prev.homepage, heroImage: e.target.value },
                    })
                  }
                  className="input-field bg-white text-xs flex-1"
                  placeholder="Or paste image URL"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
              Homepage Specialists Section
            </h3>
            <div>
              <label className="input-label">Section Heading</label>
              <input
                value={siteForm.homepage.aboutHeading}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    homepage: { ...siteForm.homepage, aboutHeading: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Paragraph 1</label>
              <textarea
                rows={3}
                value={siteForm.homepage.aboutText1}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    homepage: { ...siteForm.homepage, aboutText1: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">Paragraph 2</label>
              <textarea
                rows={3}
                value={siteForm.homepage.aboutText2}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    homepage: { ...siteForm.homepage, aboutText2: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
              <label className="input-label mb-0">Specialists Section Photo (Upload from Device)</label>
              {siteForm.homepage.aboutImage && (
                <img
                  src={resolveMediaUrl(siteForm.homepage.aboutImage)}
                  alt="Specialists preview"
                  className="w-full h-40 object-cover rounded-xl border border-slate-200"
                />
              )}
              <div className="flex flex-wrap items-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-semibold">
                  <FaCloudUploadAlt size={15} />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      uploadDeviceImage(e.target.files?.[0], (url) =>
                        setSiteForm((prev) => ({
                          ...prev,
                          homepage: { ...prev.homepage, aboutImage: url },
                        }))
                      )
                    }
                  />
                </label>
                <input
                  value={siteForm.homepage.aboutImage || ""}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      homepage: { ...siteForm.homepage, aboutImage: e.target.value },
                    })
                  }
                  className="input-field bg-white text-xs flex-1"
                  placeholder="Or paste image URL"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="input-label">Stat 1 Value</label>
                <input
                  value={siteForm.homepage.stat1Value || ""}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      homepage: { ...siteForm.homepage, stat1Value: e.target.value },
                    })
                  }
                  className="input-field text-xs"
                />
              </div>
              <div>
                <label className="input-label">Stat 1 Label</label>
                <input
                  value={siteForm.homepage.stat1Label || ""}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      homepage: { ...siteForm.homepage, stat1Label: e.target.value },
                    })
                  }
                  className="input-field text-xs"
                />
              </div>
              <div>
                <label className="input-label">Stat 2 Value</label>
                <input
                  value={siteForm.homepage.stat2Value || ""}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      homepage: { ...siteForm.homepage, stat2Value: e.target.value },
                    })
                  }
                  className="input-field text-xs"
                />
              </div>
              <div>
                <label className="input-label">Stat 2 Label</label>
                <input
                  value={siteForm.homepage.stat2Label || ""}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      homepage: { ...siteForm.homepage, stat2Label: e.target.value },
                    })
                  }
                  className="input-field text-xs"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">About Page</h3>
            <div>
              <label className="input-label">About Banner Title</label>
              <input
                value={siteForm.aboutPage.bannerTitle}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    aboutPage: { ...siteForm.aboutPage, bannerTitle: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="input-label">About Banner Subtitle</label>
              <textarea
                rows={2}
                value={siteForm.aboutPage.bannerSubtitle}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    aboutPage: { ...siteForm.aboutPage, bannerSubtitle: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary">
            <FaSave /> {submitting ? "Saving..." : "Save Content Changes"}
          </button>
        </form>
      )}

      {/* Tab: Before & After Showcase */}
      {activeTab === "showcase" && (
        <form onSubmit={handleSiteSave} className="card p-5 sm:p-8 max-w-4xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-display font-semibold text-lg text-ink">
                Before &amp; After Transformation Showcase
              </h2>
              <p className="text-xs text-slate-500">
                Add your own real cleaning project photos from your device and describe the before/after work.
              </p>
            </div>
            <button type="button" onClick={addTransformation} className="btn-secondary text-xs !py-1.5">
              <FaPlus size={10} /> Add Project
            </button>
          </div>

          {(siteForm.transformations || []).length === 0 ? (
            <p className="text-xs text-slate-500 py-4">
              No custom projects added yet. Click &ldquo;Add Project&rdquo; to upload your own photos from your device.
            </p>
          ) : (
            <div className="space-y-4">
              {siteForm.transformations.map((tr, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700">Project #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeTransformation(idx)}
                      className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg"
                      title="Remove project"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      placeholder="Title (e.g. Sofa Deep Clean)"
                      value={tr.title}
                      onChange={(e) => {
                        const next = [...siteForm.transformations];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setSiteForm({ ...siteForm, transformations: next });
                      }}
                      className="input-field bg-white text-xs"
                    />
                    <input
                      placeholder="Tagline (e.g. Stain & Odor Removal)"
                      value={tr.tagline}
                      onChange={(e) => {
                        const next = [...siteForm.transformations];
                        next[idx] = { ...next[idx], tagline: e.target.value };
                        setSiteForm({ ...siteForm, transformations: next });
                      }}
                      className="input-field bg-white text-xs"
                    />
                    <input
                      placeholder="Before Condition"
                      value={tr.beforeText}
                      onChange={(e) => {
                        const next = [...siteForm.transformations];
                        next[idx] = { ...next[idx], beforeText: e.target.value };
                        setSiteForm({ ...siteForm, transformations: next });
                      }}
                      className="input-field bg-white text-xs"
                    />
                    <input
                      placeholder="After Result"
                      value={tr.afterText}
                      onChange={(e) => {
                        const next = [...siteForm.transformations];
                        next[idx] = { ...next[idx], afterText: e.target.value };
                        setSiteForm({ ...siteForm, transformations: next });
                      }}
                      className="input-field bg-white text-xs"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {tr.image && (
                      <img
                        src={resolveMediaUrl(tr.image)}
                        alt={tr.title || "Preview"}
                        className="w-16 h-12 rounded-lg object-cover border border-slate-200"
                      />
                    )}
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold">
                      <FaCloudUploadAlt size={14} />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          uploadDeviceImage(e.target.files?.[0], (url) => {
                            const next = [...siteForm.transformations];
                            next[idx] = { ...next[idx], image: url };
                            setSiteForm((prev) => ({ ...prev, transformations: next }));
                          })
                        }
                      />
                    </label>
                    <input
                      placeholder="Image URL"
                      value={tr.image}
                      onChange={(e) => {
                        const next = [...siteForm.transformations];
                        next[idx] = { ...next[idx], image: e.target.value };
                        setSiteForm({ ...siteForm, transformations: next });
                      }}
                      className="input-field bg-white text-xs flex-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <button type="submit" disabled={submitting} className="btn-primary">
            <FaSave /> {submitting ? "Saving..." : "Save Showcase Projects"}
          </button>
        </form>
      )}

      {/* Tab 3: Service Areas & FAQs */}
      {activeTab === "areas" && (
        <form onSubmit={handleSiteSave} className="card p-5 sm:p-8 max-w-4xl space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display font-semibold text-lg text-ink">Service Areas</h2>
              <button type="button" onClick={addServiceArea} className="btn-secondary text-xs !py-1.5">
                <FaPlus size={10} /> Add Area
              </button>
            </div>

            {(siteForm.serviceAreas || []).map((area, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    placeholder="City / Hub Name"
                    value={area.name}
                    onChange={(e) => {
                      const next = [...siteForm.serviceAreas];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setSiteForm({ ...siteForm, serviceAreas: next });
                    }}
                    className="input-field bg-white text-xs"
                  />
                  <input
                    placeholder="State (e.g. Haryana)"
                    value={area.state}
                    onChange={(e) => {
                      const next = [...siteForm.serviceAreas];
                      next[idx] = { ...next[idx], state: e.target.value };
                      setSiteForm({ ...siteForm, serviceAreas: next });
                    }}
                    className="input-field bg-white text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      placeholder="Region"
                      value={area.region}
                      onChange={(e) => {
                        const next = [...siteForm.serviceAreas];
                        next[idx] = { ...next[idx], region: e.target.value };
                        setSiteForm({ ...siteForm, serviceAreas: next });
                      }}
                      className="input-field bg-white text-xs flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => removeServiceArea(idx)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Remove area"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                </div>
                <input
                  placeholder="Neighborhoods / Sectors covered (comma separated)"
                  value={area.areasText}
                  onChange={(e) => {
                    const next = [...siteForm.serviceAreas];
                    next[idx] = { ...next[idx], areasText: e.target.value };
                    setSiteForm({ ...siteForm, serviceAreas: next });
                  }}
                  className="input-field bg-white text-xs"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display font-semibold text-lg text-ink">Frequently Asked Questions</h2>
              <button type="button" onClick={addFaq} className="btn-secondary text-xs !py-1.5">
                <FaPlus size={10} /> Add FAQ
              </button>
            </div>

            {(siteForm.faqs || []).map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Question"
                    value={faq.question}
                    onChange={(e) => {
                      const next = [...siteForm.faqs];
                      next[idx] = { ...next[idx], question: e.target.value };
                      setSiteForm({ ...siteForm, faqs: next });
                    }}
                    className="input-field bg-white text-xs flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => removeFaq(idx)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Remove FAQ"
                  >
                    <FaTrash size={12} />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Answer"
                  value={faq.answer}
                  onChange={(e) => {
                    const next = [...siteForm.faqs];
                    next[idx] = { ...next[idx], answer: e.target.value };
                    setSiteForm({ ...siteForm, faqs: next });
                  }}
                  className="input-field bg-white text-xs"
                />
              </div>
            ))}
          </div>

          <button type="submit" disabled={submitting} className="btn-primary">
            <FaSave /> {submitting ? "Saving..." : "Save Service Areas & FAQs"}
          </button>
        </form>
      )}

      {/* Tab 4: SEO & Social Links */}
      {activeTab === "seo" && (
        <form onSubmit={handleSiteSave} className="card p-5 sm:p-8 max-w-3xl space-y-5">
          <h2 className="font-display font-semibold text-lg text-ink border-b border-slate-100 pb-3">
            SEO Metadata &amp; Social Links
          </h2>
          <div>
            <label className="input-label">Default Site Title</label>
            <input
              value={siteForm.seo.defaultTitle}
              onChange={(e) =>
                setSiteForm({ ...siteForm, seo: { ...siteForm.seo, defaultTitle: e.target.value } })
              }
              className="input-field"
            />
          </div>
          <div>
            <label className="input-label">Default Meta Description</label>
            <textarea
              rows={3}
              value={siteForm.seo.defaultDescription}
              onChange={(e) =>
                setSiteForm({
                  ...siteForm,
                  seo: { ...siteForm.seo, defaultDescription: e.target.value },
                })
              }
              className="input-field"
            />
          </div>
          <div>
            <label className="input-label">Default SEO Keywords</label>
            <textarea
              rows={2}
              value={siteForm.seo.defaultKeywords}
              onChange={(e) =>
                setSiteForm({
                  ...siteForm,
                  seo: { ...siteForm.seo, defaultKeywords: e.target.value },
                })
              }
              className="input-field text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
            <div>
              <label className="input-label">Facebook URL</label>
              <input
                value={siteForm.socialLinks.facebook || ""}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    socialLinks: { ...siteForm.socialLinks, facebook: e.target.value },
                  })
                }
                className="input-field text-xs"
                placeholder="https://facebook.com/..."
              />
            </div>
            <div>
              <label className="input-label">Instagram URL</label>
              <input
                value={siteForm.socialLinks.instagram || ""}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    socialLinks: { ...siteForm.socialLinks, instagram: e.target.value },
                  })
                }
                className="input-field text-xs"
                placeholder="https://instagram.com/..."
              />
            </div>
            <div>
              <label className="input-label">LinkedIn URL</label>
              <input
                value={siteForm.socialLinks.linkedin || ""}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    socialLinks: { ...siteForm.socialLinks, linkedin: e.target.value },
                  })
                }
                className="input-field text-xs"
                placeholder="https://linkedin.com/..."
              />
            </div>
            <div>
              <label className="input-label">Google Business / Website URL</label>
              <input
                value={siteForm.googleBusinessUrl || ""}
                onChange={(e) => setSiteForm({ ...siteForm, googleBusinessUrl: e.target.value })}
                className="input-field text-xs"
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary">
            <FaSave /> {submitting ? "Saving..." : "Save SEO & Social Settings"}
          </button>
        </form>
      )}

      {/* Tab 5: Admin Account (Preserved) */}
      {activeTab === "account" && (
        <div className="card p-6 sm:p-8 max-w-xl">
          <h2 className="font-display font-semibold text-lg text-ink mb-5">Admin Account</h2>
          <form onSubmit={handleAccountSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Full Name</label>
              <input
                value={accountForm.name}
                onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Email</label>
              <input value={user?.email || ""} disabled className="input-field bg-gray-50 text-ink/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Phone</label>
              <input
                value={accountForm.phone}
                onChange={(e) => setAccountForm({ ...accountForm, phone: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">New Password</label>
              <input
                type="password"
                value={accountForm.password}
                onChange={(e) => setAccountForm({ ...accountForm, password: e.target.value })}
                className="input-field"
                placeholder="Leave blank to keep current password"
              />
            </div>
            <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
              <FaSave /> {submitting ? "Saving..." : "Save Account Changes"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;
