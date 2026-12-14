import { useState } from "react";
import { Link } from "react-router-dom";
import { locationMicrosites } from "../../data/locations";

export default function AreasPage() {
  const [search, setSearch] = useState("");
  const regions = Array.from(new Set(locationMicrosites.map((loc) => loc.region)));

  const filtered = locationMicrosites.filter(
    (loc) =>
      loc.name.toLowerCase().includes(search.toLowerCase()) ||
      loc.postcodes.toLowerCase().includes(search.toLowerCase()) ||
      loc.region.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            Tiger <span className="text-orange-400">Mobile Tyres</span>
          </Link>
          <a href="tel:01273 115 098" className="bg-orange-600 hover:bg-orange-500 text-white font-bold px-4 py-2 rounded-xl text-sm">
            Call 24/7: 01273 115 098
          </a>
        </div>
      </header>

      <section className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">
            Crawley, Surrey &amp; Sussex Coverage Areas ({locationMicrosites.length})
          </h1>
          <p className="text-slate-300 max-w-2xl mb-8">
            24/7 emergency mobile tyre fitting, puncture repairs, and locking wheel nut removal across Crawley &amp; Gatwick, Horley, Horley, Horley, Eastbourne, Burgess Hill, and Haywards Heath.
          </p>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search 100 Crawley, Surrey & Sussex towns or postcodes (e.g. Horley, BN1, Horley, Horley)..."
            className="w-full max-w-md bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-orange-500"
          />
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {regions.map((region) => {
          const items = filtered.filter((loc) => loc.region === region);
          if (items.length === 0) return null;
          return (
            <section key={region} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 border-b-2 border-orange-600 pb-2 mb-6">
                {region} ({items.length})
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((loc) => (
                  <div key={loc.slug} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
                    <span className="inline-block bg-orange-50 text-orange-600 text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                      {loc.postcodes}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{loc.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Fast roadside, home, and workplace tyre replacement across {loc.name} ({loc.postcodes}) and {loc.keyRoads}.
                    </p>
                    <Link
                      to={`/mobile-tyre-fitting-${loc.slug}`}
                      className="text-orange-600 hover:text-blue-500 font-semibold text-sm inline-flex items-center"
                    >
                      View {loc.name} page -&gt;
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}