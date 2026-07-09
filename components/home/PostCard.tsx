import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Post } from "@/types/post";
import { FileText, Heart, MessageCircle, PlayCircle, Share2 } from "lucide-react";

interface Props {
  post: Post;
}

const mediaTypeConfig: Record<Post["mediaType"], { label: string; icon: React.ReactNode }> = {
  image: { label: "Image", icon: null },
  video: { label: "Vidéo", icon: <PlayCircle className="h-4 w-4" /> },
  pdf: { label: "PDF", icon: <FileText className="h-4 w-4" /> },
};

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function PostCard({ post }: Props) {
  const media = mediaTypeConfig[post.mediaType];

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative aspect-video w-full bg-gray-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.thumbnailUrl} alt={post.title} className="h-full w-full object-cover" />
        {media.icon && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="rounded-full bg-white/90 p-2 text-gray-800">{media.icon}</div>
          </div>
        )}
        <Badge className="absolute left-2 top-2 bg-white text-gray-700 shadow">
          {media.label}
        </Badge>
      </div>

      <CardHeader className="space-y-1 pb-2">
        <Badge variant="secondary" className="w-fit text-xs">
          {post.category}
        </Badge>
        <h3 className="line-clamp-2 font-semibold leading-snug text-gray-900">{post.title}</h3>
      </CardHeader>

      <CardContent className="pb-3">
        <p className="line-clamp-2 text-sm text-gray-500">{post.description}</p>
        <div className="mt-3 flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback className="text-[10px]">{initials(post.author.name)}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-gray-500">
            {post.author.name} · {post.author.university}
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t pt-3 text-gray-500">
        <button className="flex items-center gap-1 text-sm hover:text-red-500">
          <Heart className="h-4 w-4" /> {post.likes}
        </button>
        <button className="flex items-center gap-1 text-sm hover:text-indigo-600">
          <MessageCircle className="h-4 w-4" /> {post.comments}
        </button>
        <button className="flex items-center gap-1 text-sm hover:text-indigo-600">
          <Share2 className="h-4 w-4" /> Partager
        </button>
      </CardFooter>
    </Card>
  );
}