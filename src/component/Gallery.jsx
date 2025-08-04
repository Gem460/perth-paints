import React from "react";
import img1 from "../assets/living-room.jpg";
import img2 from "../assets/painter.jpg";
import img3 from "../assets/tools.jpg";
import img4 from "../assets/paint-bucket.jpg";

export default function Gallery() {
  const images = [img1, img2, img3, img4];

  return (
    <section className="py-16 px-4 bg-gray-100" id="gallery">
      <h2 className="text-3xl font-bold text-center mb-8">Our Work Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Gallery ${idx + 1}`}
            className="w-full h-48 object-cover rounded shadow hover:scale-105 transition-transform duration-300"
          />
        ))}
      </div>
    </section>
  );
}
