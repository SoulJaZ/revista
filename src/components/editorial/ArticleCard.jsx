import { Link } from "react-router-dom";

export default function ArticleCard({ title, excerpt, image, slug }) {
  return (
    <Link to={`/poemas/${slug}`} className="group block">
      
      <div className="overflow-hidden rounded-lg mb-4">
        <img
          src={image}
          className="w-full h-64 object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      {/* 🟣 TÍTULO */}
      <h3 className="text-2xl font-serif group-hover:text-vino transition">
        {title}
      </h3>

      {/* 🔥 LÍNEA ANIMADA (AQUÍ VA) */}
      <div className="h-[1px] bg-gray-300 mt-2 relative overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-0 bg-black group-hover:w-full transition-all duration-500"></div>
      </div>

      {/* 🟡 TEXTO */}
      <p className="text-gray-600 mt-3 leading-relaxed">
        {excerpt}
      </p>

    </Link>
  );
}