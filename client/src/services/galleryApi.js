import axiosClient from "./axiosClient";

export const galleryApi = {
  getAll: (params) => axiosClient.get("/gallery", { params }),
  create: (data) => axiosClient.post("/gallery", data),
  update: (id, data) => axiosClient.put(`/gallery/${id}`, data),
  remove: (id) => axiosClient.delete(`/gallery/${id}`),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return axiosClient.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};
