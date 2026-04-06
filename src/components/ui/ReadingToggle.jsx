import { useState, useEffect } from "react";

export default function ReadingToggle() {
    const [reading, setReading] = useState(false);

     useEffect(() => {
    if (reading) {
      document.body.classList.add("reading-mode");
    } else {
      document.body.classList.remove("reading-mode");
    }
  }, [reading]);
    return (
    <button
      onClick={() => setReading(!reading)}
      className="fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded-full text-sm"
    >
      {reading ? "Salir lectura" : "Modo lectura"}
    </button>
  );

}