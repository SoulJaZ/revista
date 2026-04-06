export default function ArticleLayout({ children }) {
  return (
    <main className="bg-fondo text-tinta min-h-screen">
      <article className="max-w-2xl mx-auto px-4 py-20">
        {children}
      </article>
    </main>
  );
}