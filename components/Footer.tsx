import { Instagram, Youtube, Facebook } from "lucide-react";
import Logo from "./Logo";
const cols: [string, string[]][] = [
  ["Shop", ["Earrings","Necklaces","Rings","Bangles","Bracelets & Anklets"]],
  ["Collections", ["Bridal Collection","Traditional Collection","Modern Classics","Occasion Edit","New Arrivals"]],
  ["About", ["Our Story","Craftsmanship","Hallmark & Certification","Care Guide"]],
  ["Help", ["FAQs","Shipping & Delivery","Returns & Exchanges","Contact Us"]],
];
export default function Footer() {
  return (
    <footer className="bg-ivory">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 md:grid-cols-[1.1fr_3fr_1fr] md:px-14">
        <div className="flex items-start justify-center md:border-r md:border-line md:pr-8"><Logo /></div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {cols.map(([h, ls]) => (
            <div key={h}><h4 className="text-xs font-semibold">{h}</h4>
              <ul className="mt-3 space-y-2 text-[11px] text-taupe">{ls.map((l) => <li key={l}><a href="#" className="hover:text-gold">{l}</a></li>)}</ul></div>
          ))}
        </div>
        <div className="md:border-l md:border-line md:pl-8"><h4 className="text-xs font-semibold">Connect with Us</h4>
          <div className="mt-4 flex gap-4 text-espresso">
            <Instagram size={16} />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M10 17l2-9a3 3 0 1 1 1 5.5M11 14l-1 4"/></svg>
            <Youtube size={16} /><Facebook size={16} /></div></div>
      </div>
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-4 text-[10px] text-taupe md:px-14">
        <span>© 2026 NITRA Jewellery. All Rights Reserved.</span>
        <span><a href="#">Privacy Policy</a><span className="mx-3">|</span><a href="#">Terms &amp; Conditions</a></span>
      </div>
    </footer>
  );
}
