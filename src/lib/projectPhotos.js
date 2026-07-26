// Auto-discovers project photos from src/assets/projects/<slug>/*.
// Adding/removing a photo for an existing project is just adding/removing a
// file in its folder — no code change needed. Sorted by filename, so photos
// can be ordered by naming them photo-1.jpg, photo-2.jpg, etc. (optional).
const photoModules = import.meta.glob("../assets/projects/*/*.{jpg,jpeg,png,webp}", {
  eager: true,
});

export function getProjectPhotos(slug) {
  return Object.keys(photoModules)
    .filter((path) => path.includes(`/projects/${slug}/`))
    .sort()
    .map((key) => photoModules[key].default);
}
