import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Cover from "./Cover";

const control = "btn bg-white text-deep hover:bg-brand";

const Gallery = ({ images, name }) => {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const step = (by) => setOpen((i) => (i + by + images.length) % images.length);

  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  return (
    <>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open image ${i + 1} of ${images.length}`}
              className="block aspect-[16/10] w-full overflow-hidden rounded-xl"
            >
              <Cover src={src} className="h-full w-full transition-transform duration-300 hover:scale-[1.04]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${name} images`}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-none max-w-none bg-transparent"
      >
        {open !== null && (
          <div className="flex flex-col items-center gap-4">
            <img
              src={images[open]}
              alt={`${name}, image ${open + 1} of ${images.length}`}
              className="max-h-[82vh] max-w-[94vw] rounded-lg object-contain"
            />
            <div className="flex gap-2">
              {images.length > 1 && (
                <>
                  <button type="button" className={control} onClick={() => step(-1)} aria-label="Previous image">
                    <ChevronLeft />
                  </button>
                  <button type="button" className={control} onClick={() => step(1)} aria-label="Next image">
                    <ChevronRight />
                  </button>
                </>
              )}
              <button type="button" className={control} onClick={() => dialog.current.close()}>
                <X size={20} /> Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};

export default Gallery;
