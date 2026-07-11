"use client";

import { useState } from "react";
import { Clapperboard, Loader2, Sparkles, Wand2 } from "lucide-react";

import { MovieCard } from "@/components/movie-card";
import { MovieCardSkeleton } from "@/components/movie-card-skeleton";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Movie } from "@/types/movie";
import { fetchMovies } from "@/lib/api";

const GENRES = [
  "thriller",
  "comedy",
  "sci-fi",
  "drama",
  "action",
  "horror",
  "romance",
] as const;

const MOODS = [
  "relaxed",
  "excited",
  "curious",
  "happy",
  "thoughtful",
  "cozy",
] as const;

const COUNTS = ["3", "5", "10"] as const;

export function RecommendationApp() {
  const [userPrompt, setUserPrompt] = useState(
    "Suggest movies for a rainy night",
  );
  const [genre, setGenre] = useState<string>("thriller");
  const [mood, setMood] = useState<string>("relaxed");
  const [count, setCount] = useState<string>("3");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!userPrompt.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await fetchMovies({
        userPrompt: userPrompt.trim(),
        genre,
        mood,
        count: Number(count),
      });

      setMovies(data.movies);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-svh bg-slate-950 text-slate-50 selection:bg-emerald-500/30">
      {/* Background gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-900/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-teal-900/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-300 backdrop-blur-md">
            <Sparkles className="size-4 text-emerald-400" />
            <span>LangChain Crash Course</span>
          </div>
          <h1 className="bg-gradient-to-br from-white via-slate-200 to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            AI Movie Picks
          </h1>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Discover your next favorite film. Tell us what you're in the mood for, and our AI will curate the perfect watchlist.
          </p>
        </header>

        <div className="mb-12 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-emerald-400">
              <Clapperboard className="size-5" />
              <h2 className="font-semibold text-lg">Your Preferences</h2>
            </div>

            <div className="space-y-3">
              <Label htmlFor="prompt" className="text-slate-300">
                What are you in the mood for?
              </Label>
              <Textarea
                id="prompt"
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Suggest some mind-bending sci-fi movies..."
                rows={3}
                className="resize-none border-slate-700 bg-slate-950/50 text-slate-200 placeholder:text-slate-600 focus-visible:ring-emerald-500/50 text-base"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="space-y-3">
                <Label className="text-slate-300">Genre</Label>
                <Select value={genre} onValueChange={(v) => v && setGenre(v)}>
                  <SelectTrigger className="w-full border-slate-700 bg-slate-950/50 text-slate-200 focus:ring-emerald-500/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-slate-800 bg-slate-900 text-slate-200">
                    {GENRES.map((g) => (
                      <SelectItem key={g} value={g} className="focus:bg-slate-800 focus:text-emerald-400">
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="text-slate-300">Mood</Label>
                <Select value={mood} onValueChange={(v) => v && setMood(v)}>
                  <SelectTrigger className="w-full border-slate-700 bg-slate-950/50 text-slate-200 focus:ring-emerald-500/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-slate-800 bg-slate-900 text-slate-200">
                    {MOODS.map((m) => (
                      <SelectItem key={m} value={m} className="focus:bg-slate-800 focus:text-emerald-400">
                        {m.charAt(0).toUpperCase() + m.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="text-slate-300">Count</Label>
                <Select value={count} onValueChange={(v) => v && setCount(v)}>
                  <SelectTrigger className="w-full border-slate-700 bg-slate-950/50 text-slate-200 focus:ring-emerald-500/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-slate-800 bg-slate-900 text-slate-200">
                    {COUNTS.map((c) => (
                      <SelectItem key={c} value={c} className="focus:bg-slate-800 focus:text-emerald-400">
                        {c} movies
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading || !userPrompt.trim()}
              className="mt-2 w-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 disabled:opacity-50 sm:w-auto sm:self-end"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  Get Recommendations
                </>
              )}
            </Button>
          </form>
        </div>

        <main>
          {error && (
            <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-4 text-sm text-red-400 backdrop-blur-sm">
              {error}
            </div>
          )}

          {loading && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: Number(count) }).map((_, i) => (
                <MovieCardSkeleton key={i} />
              ))}
            </div>
          )}

          {!loading && movies.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {movies.map((movie, i) => (
                <MovieCard
                  key={`${movie.title}-${i}`}
                  movie={movie}
                  index={i}
                />
              ))}
            </div>
          )}

          {!loading && !error && movies.length === 0 && !hasSearched && (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-slate-900/30 px-6 text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-slate-800/50 ring-1 ring-slate-700">
                <Clapperboard className="size-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-medium text-slate-200">
                Awaiting your request
              </h3>
              <p className="mt-2 max-w-md text-slate-500">
                Set your preferences above and let our AI find the perfect movies for your current mood.
              </p>
            </div>
          )}

          {!loading && !error && movies.length === 0 && hasSearched && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-6 py-12 text-center text-amber-400">
              No movies found for this prompt. Try tweaking your request!
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
