import Link from "next/link";
import { NotFoundSearch } from "@/components/not-found-search";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pb-16 pt-20 text-center sm:px-6">
      <p className="font-display text-6xl font-bold">
        <span className="text-brand-gradient">404</span>
      </p>
      <h1 className="mt-4 font-display text-2xl font-bold text-zinc-900">
        That page does not exist
      </h1>
      <p className="mt-2 text-sm text-zinc-600">
        The converter you are looking for may have moved. Search for it below,
        or browse all ten converters on the homepage.
      </p>
      <div className="mt-6 flex w-full justify-center">
        <NotFoundSearch />
      </div>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
      >
        Back to homepage
      </Link>
    </div>
  );
}
