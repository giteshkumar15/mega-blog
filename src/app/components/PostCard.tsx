import { useEffect, useState } from "react";
import { Link } from "react-router";
import { storageService } from "../../appwrite";

interface PostCardProps {
  $id: string;
  title: string;
  featuredImage: string;
}

function PostCard({ $id, title, featuredImage }: PostCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let objectUrl: string | null = null;

    const loadImage = async () => {
      setIsImageLoading(true);
      setImageFailed(false);
      const src = await storageService.getAuthenticatedImageSrc(featuredImage);

      if (!isMounted) return;

      if (!src) {
        setImageFailed(true);
        setImageSrc(null);
        setIsImageLoading(false);
        return;
      }

      objectUrl = src;
      setImageSrc(src);
    };

    loadImage();

    return () => {
      isMounted = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [featuredImage]);

  return (
    <Link to={`/post/${$id}`} className="block h-full">
      <article className="h-full w-full rounded-2xl border border-stone-300 bg-stone-50 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-stone-700 dark:bg-stone-900 dark:hover:border-emerald-500">
        <div className="mb-4 w-full justify-center overflow-hidden rounded-lg">
          {!imageFailed && imageSrc ? (
            <div className="relative h-52 w-full">
              <img
                className={`h-52 w-full rounded-md object-cover transition-opacity ${isImageLoading ? "opacity-0" : "opacity-100"}`}
                src={imageSrc}
                alt={title}
                onLoad={() => setIsImageLoading(false)}
                onError={() => {
                  setImageFailed(true);
                  setIsImageLoading(false);
                }}
              />
              {isImageLoading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-md bg-stone-200 dark:bg-stone-800">
                  <span className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-stone-400/40 border-t-stone-600 dark:border-stone-500/40 dark:border-t-stone-200" />
                </div>
              )}
            </div>
          ) : isImageLoading ? (
            <div className="flex h-52 w-full items-center justify-center rounded-md bg-stone-200 dark:bg-stone-800">
              <span className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-stone-400/40 border-t-stone-600 dark:border-stone-500/40 dark:border-t-stone-200" />
            </div>
          ) : (
            <div className="flex h-52 w-full items-center justify-center rounded-md bg-stone-200 text-sm font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
              No preview
            </div>
          )}
        </div>
        <h2 className="line-clamp-2 text-lg font-semibold leading-snug text-stone-900 dark:text-stone-100 sm:text-xl">
          {title}
        </h2>
      </article>
    </Link>
  );
}

export default PostCard;
