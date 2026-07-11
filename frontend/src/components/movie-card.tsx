import { Film, Star, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Movie } from "@/types/movie";

const ACCENT_BARS = [
  "from-emerald-500 to-teal-500",
  "from-cyan-500 to-blue-500",
  "from-indigo-500 to-violet-500",
  "from-fuchsia-500 to-pink-500",
  "from-rose-500 to-orange-500",
];

const GENRE_COLORS = [
  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20",
  "bg-rose-500/10 text-rose-400 border-rose-500/20",
];

type MovieCardProps = {
  movie: Movie;
  index: number;
};

export function MovieCard({ movie, index }: MovieCardProps) {
  const accent = ACCENT_BARS[index % ACCENT_BARS.length];

  return (
    <Card className="flex flex-col overflow-hidden border-slate-800 bg-slate-900/80 shadow-xl backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-900/20 hover:border-slate-700 h-full">
      <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />
      <CardHeader className="pb-3 flex-none">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <CardTitle className="text-xl font-bold text-slate-100 leading-tight">
              {movie.title}
            </CardTitle>
            <CardDescription className="mt-1.5 flex items-center gap-1.5 text-slate-400">
              <Film className="size-3.5" />
              {movie.year}
            </CardDescription>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-sm font-semibold text-amber-400 ring-1 ring-amber-500/30">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {movie.rating.toFixed(1)}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2">
          {movie.genre.map((g, i) => (
            <Badge
              key={g}
              variant="outline"
              className={GENRE_COLORS[i % GENRE_COLORS.length]}
            >
              {g}
            </Badge>
          ))}
        </div>
        <div className="flex items-start gap-2 text-sm text-slate-400">
          <Users className="mt-0.5 size-4 shrink-0 text-slate-500" />
          <p className="line-clamp-2">{movie.cast.join(" · ")}</p>
        </div>
        
        {/* Fill available space */}
        <div className="flex-1" />
        
        <div className={`rounded-xl bg-gradient-to-br ${accent} p-[1px]`}>
          <div className="h-full rounded-[11px] bg-slate-950/90 px-4 py-3 backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
              <span className={`inline-block size-1.5 rounded-full bg-gradient-to-r ${accent}`} />
              Why this matches you
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              {movie.reason}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
