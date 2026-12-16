import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About Tiger Mobile Tyres | 24/7 Mobile Tyre Fitting in Crawley, Gatwick, Surrey & Sussex";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Learn about Tiger Mobile Tyres, our mobile tyre fitting standards (British Standard BSAU159 and UK MOT regulations), fully equipped vans, and 24/7 coverage across Crawley, Gatwick, Surrey & Sussex.");
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            Tiger <span className="text-orange-400">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/recent-jobs" className="text-sm text-gray-300 hover:text-white hidden sm:inline">Recent Jobs</Link>
            <Link to="/guides" className="text-sm text-gray-300 hover:text-white hidden sm:inline">Guides</Link>
            <a href="tel:01273115098" className="bg-orange-600 hover:bg-orange-500 text-white font-bold px-4 py-2 rounded-xl text-sm">Call 24/7: 01273 115 098</a>
          </div>
        </div>
      </header>

      <section className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block bg-orange-50 text-orange-600 text-xs font-bold px-3 py-1 rounded-full mb-4">About Our Service</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">About Tiger Mobile Tyres</h1>
          <p className="text-gray-300 max-w-2xl text-base sm:text-lg">
            Providing fast, reliable 24/7 mobile tyre fitting, puncture repairs, and locking wheel nut extraction across Crawley, Gatwick, Surrey & Sussex without the hassle of visiting a fixed tyre depot.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold">Mobile Workshop Convenience</h2>
          <p className="text-gray-700 leading-relaxed">
            Tiger Mobile Tyres operates mobile fitting vans equipped with commercial tyre changers, digital wheel balancers, high-output compressors, and torque-calibrated tools. Whether you are at home, at your workplace, or stranded at the roadside in Crawley, our technicians complete the entire replacement safely on-site.
          </p>
          <h2 className="text-2xl font-bold">Safety, Compliance &amp; Quality Standards</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>All puncture repairs strictly follow British Standard BSAU159 and UK MOT regulations.</li>
            <li>Every new tyre installation includes a fresh valve, electronic wheel balancing, and manufacturer-specified wheel nut torque tightening.</li>
            <li>Model-specific jacking pads are used to protect hybrid and electric vehicle battery trays.</li>
            <li>Old tyre casings are responsibly collected and recycled through licensed environmental carriers.</li>
          </ul>
          <h2 className="text-2xl font-bold">24/7 Dispatch &amp; Contact Details</h2>
          <p className="text-gray-700">
            <strong>Service Area:</strong> Crawley, Gatwick, Surrey & Sussex<br />
            <strong>24/7 Emergency &amp; Booking Line:</strong> <a href="tel:01273115098" className="text-orange-600 hover:text-orange-500 font-bold">01273 115 098</a><br />
            <strong>Email Enquiries:</strong> info@tigermobiletyres.co.uk
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <Link to="/recent-jobs" className="text-orange-600 hover:text-orange-500 font-semibold">View Recent Local Jobs -&gt;</Link>
          <Link to="/areas" className="text-orange-600 hover:text-orange-500 font-semibold">Browse 100 Coverage Areas -&gt;</Link>
          <Link to="/privacy-policy" className="text-gray-600 hover:underline">Privacy Policy</Link>
          <Link to="/terms" className="text-gray-600 hover:underline">Terms of Service</Link>
        </div>
      </main>
    </div>
  );
}