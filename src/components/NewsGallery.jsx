
import "../styles/NewsGallery.css";

export default function NewsGallery({ images }) {
  if (!images || images.length === 0) return null;

  return (
    <div
      className={`news-gallery ${
        images.length === 1 ? "single-image" : ""
      }`}
    >
      {images.map((image, index) => (
        <div className="news-gallery-item" key={index}>
          <img
            src={image.src}
            alt={image.alt || `News image ${index + 1}`}
            className="news-gallery-image"
          />
        </div>
      ))}
    </div>
  );
}
