import { useParams } from "react-router-dom";
import { getAllPosts } from "../lib/getAllPosts";
import ReadingToggle from "../components/ui/ReadingToggle";
import Navbar from "../components/layout/Navbar";
import ArticleLayout from "../layouts/ArticleLayout";
import QuoteBlock from "../components/editorial/QuoteBloc";
import MainLayout from "../layouts/MainLayout";
import FadeIn from "../components/ui/FadeIn";
import PageTransition from "../components/ui/PageTransition";

export default function Article() {
  const { slug } = useParams();

  const posts = getAllPosts();

  const post = posts.find((p) => p.slug === slug);

  if (!post) return <h1>No encontrado</h1>;

  const Content = post.Component;

  return (
    <>
    <PageTransition>
      <MainLayout>
        <Navbar />
        <ReadingToggle />

        <ArticleLayout>
          <h1 className="text-4xl font-serif mb-6">
            {post.title}
          </h1>

          <img src={post.image} className="mb-10 rounded-lg" />

          <div className="space-y-8 text-lg leading-relaxed">
            <FadeIn delay={0.2}>
              <Content components={{ QuoteBlock }} />
            </FadeIn>
          </div>
          <h1 className="text-5xl leading-tight font-serif mb-6">
            {post.title}
          </h1>

          <p className="text-sm text-gray-500 mb-10 italic">
            Publicado en {post.category}
          </p>
        </ArticleLayout>
      </MainLayout>
      </PageTransition>
    </>
  );
}