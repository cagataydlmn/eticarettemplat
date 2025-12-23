import { useMemo } from "react";
import { Link } from "react-router-dom";
import categoriesData from "../../data/dummydata_kategori.json";

export default function CategoryRail() {
    const parents = useMemo(
        () =>
            (Array.isArray(categoriesData) ? categoriesData : categoriesData?.categories || [])
                .filter((c) => c.parent_id === null)
                .sort((a, b) => a.name.localeCompare(b.name, "tr")),
        []
    );

    return (
        <section className="mt-2">
            <div className="flex items-end justify-between gap-3">
                <h2 className="text-lg font-semibold text-zinc-900">Kategoriler</h2>
                <Link
                    to="/kategoriler"
                    className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
                >
                    Tümünü gör →
                </Link>
            </div>

            <div
                className="
          mt-3
          -mx-4 px-4
          flex gap-3 overflow-x-auto pb-2
          snap-x snap-mandatory

          lg:mx-0 lg:px-0
          lg:overflow-visible
          lg:flex-wrap
        "
            >
                {parents.map((cat) => (
                    <Link
                        key={cat.id}
                        to={`/kategori/${cat.slug}`}
                        className="
              snap-start
                w-[220px] sm:w-[240px] lg:w-[200px]

              flex-shrink-0
              rounded-2xl border border-zinc-200 bg-white
              p-3
              hover:border-zinc-300 hover:shadow-sm
              transition
            "
                    >
                        <div className="flex items-center gap-3">
                            <div className="h-11 w-11 rounded-2xl bg-zinc-900/5         border border-zinc-200 grid place-items-center">
                <span className="text-sm font-semibold text-zinc-700">
                  {cat.name?.slice(0, 1)?.toUpperCase()}
                </span>
                            </div>

                            <div className="min-w-0">
                                <div className="text-sm font-semibold text-zinc-900 truncate">
                                    {cat.name}
                                </div>
                                <div className="text-xs text-zinc-500">Keşfet</div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
