"use client";

import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/mockPosts";

interface Props {
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => (
        <Badge
          key={category}
          variant={active === category ? "default" : "outline"}
          className="cursor-pointer select-none px-3 py-1 text-sm"
          onClick={() => onChange(category)}
        >
          {category}
        </Badge>
      ))}
    </div>
  );
}