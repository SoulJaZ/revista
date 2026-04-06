export default function SectionTitle({ children }) {
  return (
    <h3 className="text-2xl font-serif leading-snug group-hover:text-vino transition">
      {children}
    </h3>
  );
}