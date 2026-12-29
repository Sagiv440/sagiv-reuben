import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import Cover from "./Cover";

const control = "btn bg-white text-deep hover:bg-brand";
const videoId = (url) => url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]+)/)?.[1];

// One large viewer with thumbnails under it. Videos come first, then images.
// Clicking the large image makes it fill the window.
const Gallery = ({ videos = [], images = [], name }) => {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);

  const items = [...videos.map((url) => ({ url, video: true })), ...images.map((url) => ({ url }))];
  const current = items[active];
  const imageIndex = active - videos.length;

  // The full-size view steps through the images only.
  const step = (by) => setActive(videos.length + ((imageIndex + by + images.length) % images.length));

  return (
    <div>
      <div className="aspect-video overflow-hidden rounded-xl bg-panel">
        {current.video ? (
          <iframe
            key={current.url}
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${videoId(current.url)}`}
            title={`${name} video ${active + 1}`}
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="block h-full w-full cursor-zoom-in"
            aria-label={`Open image ${imageIndex + 1} of ${images.length} full screen`}
            onClick={() => {
              setOpen(true);
              dialog.current.showModal();
            }}
          >
            <Cover key={current.url} src={current.url} eager className="h-full w-full !object-contain" />
          </button>
        )}
      </div>

      {items.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
          {items.map(({ url, video }, i) => (
            <li key={url}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={video ? `Show video ${i + 1}` : `Show image ${i - videos.length + 1}`}
                className={`relative block aspect-video w-full overflow-hidden rounded-lg ${
                  i === active ? "ring-[3px] ring-link" : "opacity-75 hover:opacity-100"
                }`}
              >
                <Cover
                  src={video ? `https://img.youtube.com/vi/${videoId(url)}/mqdefault.jpg` : url}
                  className="h-full w-full"
                />
                {video && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="rounded-full bg-deep p-2 text-white">
                      <Play size={16} fill="currentColor" aria-hidden="true" />
                    </span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-label={`${name} images`}
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="h-[100dvh] max-h-none w-screen max-w-none bg-black"
      >
        {open && (
          <>
            <img
              src={current.url}
              alt={`${name}, image ${imageIndex + 1} of ${images.length}`}
              onClick={() => dialog.current.close()}
              className="h-full w-full cursor-zoom-out object-contain"
            />
            <button
              type="button"
              className={`${control} absolute right-3 top-3`}
              onClick={() => dialog.current.close()}
            >
              <X size={20} aria-hidden="true" /> Close
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${control} absolute bottom-3 left-3 sm:bottom-auto sm:top-1/2`}
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  className={`${control} absolute bottom-3 right-3 sm:bottom-auto sm:top-1/2`}
                  onClick={() => step(1)}
                  aria-label="Next image"
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </>
        )}
      </dialog>
    </div>
  );
};

export default Gallery;
