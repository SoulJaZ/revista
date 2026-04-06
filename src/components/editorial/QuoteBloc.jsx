export default function QuoteBlock({ children }) {
  return (
    <blockquote className="text-3xl italic text-center my-16 text-vino font-serif leading-relaxed">
      “{children}”
    </blockquote>
  );
}