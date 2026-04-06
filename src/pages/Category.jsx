import { useParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import MainLayout from "../layouts/MainLayout";
import ArticleCard from "../components/editorial/ArticleCard";
import { getAllPosts } from "../lib/getAllPosts";
import { Link } from "react-router-dom";

const categoryInfo = {
    poesia: {
        title: "Poesía",
        description: "Versos, silencios y emociones que no caben en la prosa.",
    },
    ensayos: {
        title: "Ensayos",
        description: "Reflexiones y pensamiento contemporáneo.",
    },
};

export default function Category() {
    const { category } = useParams();

    const posts = getAllPosts().filter(
        (p) => p.category === category
    );

    const info = categoryInfo[category];

    if (!info) return <h1 className="p-10">Categoría no encontrada</h1>;

    const featured = posts[Math.floor(Math.random() * posts.length)];     // 🔥 destacado
    const rest = posts.filter(p => p.slug !== featured.slug);     // resto

    return (
        <MainLayout>
            <Navbar />

            <section className="max-w-5xl mx-auto px-4 py-16">

                {/* 🟣 HEADER */}
                <div className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif mb-4">
                        {info.title}
                    </h1>

                    <p className="text-lg text-gray-600 max-w-2xl">
                        {info.description}
                    </p>
                </div>

                {/* 🔥 DESTACADO */}
                {featured && (
                    <Link to={`/poemas/${featured.slug}`} className="block mb-20 group">

                        <div className="grid md:grid-cols-2 gap-10 items-center">

                            <img
                                src={featured.image}
                                className="w-full h-[300px] object-cover rounded-lg"
                            />

                            <div>
                                <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">
                                    Artículo destacado
                                </p>

                                <h2 className="text-3xl font-serif mb-4 group-hover:text-vino transition">
                                    {featured.title}
                                </h2>

                                <p className="text-gray-600 leading-relaxed">
                                    {featured.excerpt}
                                </p>
                            </div>

                        </div>
                    </Link>
                )}

                {/* 🧩 GRID RESTO */}
                <div className="grid md:grid-cols-2 gap-12">
                    {rest.map((post) => (
                        <ArticleCard key={post.slug} {...post} />
                    ))}
                </div>

            </section>
        </MainLayout>
    );
}