import { Play } from "lucide-react";

interface ProductVideoPlayerProps {
  videoUrl: string;
  productName: string;
  posterImage: string;
}

const ProductVideoPlayer = ({ videoUrl, productName, posterImage }: ProductVideoPlayerProps) => {
  // Check if it's a YouTube embed URL
  const isYouTube = videoUrl && (videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be"));

  if (!videoUrl) {
    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center gap-4">
        <img
          src={posterImage}
          alt={productName}
          className="absolute inset-0 w-full h-full object-contain opacity-30 blur-sm"
        />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full border-2 border-primary/50 bg-background/50 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-8 h-8 text-primary ml-1" />
          </div>
          <p className="text-sm text-muted-foreground font-medium">Product Video Coming Soon</p>
          <p className="text-xs text-muted-foreground/70 max-w-xs text-center">
            Watch the full review and hands-on experience of the {productName}
          </p>
        </div>
      </div>
    );
  }

  if (isYouTube) {
    return (
      <div className="relative w-full h-full">
        <iframe
          src={videoUrl}
          title={`${productName} video`}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ border: 0 }}
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <video
        src={videoUrl}
        poster={posterImage}
        className="w-full h-full object-contain"
        controls
        playsInline
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default ProductVideoPlayer;
