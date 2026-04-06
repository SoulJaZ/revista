const modules = import.meta.glob("../content/**/*.mdx", {
  eager: true,
});

export function getAllPosts() {
  return Object.values(modules).map((mod) => ({
    ...mod.meta,
    Component: mod.default,
  }));
}