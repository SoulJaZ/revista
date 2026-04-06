import MainLayout from "../layouts/MainLayout";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/editorial/Hero";
import SectionTitle from "../components/editorial/SectionTitle";
import ArticleCard from "../components/editorial/ArticleCard";
import { getAllPosts } from "../lib/getAllPosts";
import FadeIn from "../components/ui/FadeIn";
import PageTransition from "../components/ui/PageTransition";

export default function Home() {
  const posts = getAllPosts();

  // 🟣 Destacado
  const featured = posts[0];

  // ⚪ Secciones
  const poesia = posts.filter(p => p.category === "poesia").slice(0, 4);
  const ensayos = posts.filter(p => p.category === "ensayos").slice(0, 4);

  return (
    <PageTransition>
    <MainLayout>
      <Navbar />

      {/* 🔥 HERO */}
      <FadeIn>
        <Hero post={featured} />
      </FadeIn>


      <section className="max-w-5xl mx-auto px-4 py-12">

        {/* 🟣 POESÍA */}
        <SectionTitle>Poesía</SectionTitle>
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          {poesia.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.1}>
              <ArticleCard {...post} />
            </FadeIn>
          ))}
        </div>

        {/* 🟡 ENSAYOS */}
        <SectionTitle>Ensayos</SectionTitle>
        <div className="grid md:grid-cols-2 gap-10">
          {ensayos.map(post => (
            <ArticleCard key={post.slug} {...post} />
          ))}
        </div>

      </section>
    </MainLayout>
    </PageTransition>
  );
}