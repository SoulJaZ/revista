import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero({ post }) {
    if (!post) return null;

    return (
        <section className="relative h-[80vh] w-full mb-16">

            {/* Imagen */}
            <img
                src={post.image}
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Contenido */}
            <div className="relative z-10 max-w-5xl mx-auto h-full flex flex-col justify-end px-6 pb-16 text-white">

                <p className="uppercase tracking-[0.3em] text-sm mb-4">
                    {post.category}
                </p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-4xl md:text-6xl font-serif mb-6"
                >
                    {post.title}
                </motion.h1>

                <p className="max-w-xl text-lg text-gray-200 mb-6">
                    {post.excerpt}
                </p>

                <Link
                    to={`/poemas/${post.slug}`}
                    className="inline-block border border-white px-6 py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition"
                >
                    Leer artículo
                </Link>
            </div>
        </section>
    );
}