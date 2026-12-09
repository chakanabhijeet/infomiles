// import Link from "next/link";
// import Image from "next/image";
// import { navLinks, site, services } from "@/lib/data";

// export default function Footer() {
//   return (
//     <footer className="bg-slate-900 text-slate-300">
//       <div className="max-w-6xl mx-auto px-4 py-12 md:py-14 grid gap-8 sm:gap-10 sm:grid-cols-2 md:grid-cols-4">
//         {/* Brand */}
//         <div>
//           <Link
//             href="/"
//             className="inline-block bg-white rounded-lg px-3 py-2"
//           >
//             <Image
//               src="/images/logo/logo-full.webp"
//               alt={`${site.name} logo`}
//               width={200}
//               height={60}
//               className="h-9 w-auto object-contain"
//             />
//           </Link>
//           <p className="mt-4 text-sm leading-relaxed">{site.tagline}</p>
//         </div>

//         {/* Quick links */}
//         <div>
//           <h4 className="text-white font-semibold mb-4">Quick Links</h4>
//           <ul className="space-y-2 text-sm">
//             {navLinks.map((l) => (
//               <li key={l.href}>
//                 <Link href={l.href} className="hover:text-white transition">
//                   {l.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Services */}
//         <div>
//           <h4 className="text-white font-semibold mb-4">Services</h4>
//           <ul className="space-y-2 text-sm">
//             {services.slice(0, 5).map((s) => (
//               <li key={s.title}>
//                 <Link href="/services" className="hover:text-white transition">
//                   {s.title}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Contact */}
//         <div>
//           <h4 className="text-white font-semibold mb-4">Contact</h4>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <a href={`mailto:${site.email}`} className="hover:text-white transition">
//                 {site.email}
//               </a>
//             </li>
//             <li>
//               <a
//                 href={`tel:${site.phone.replace(/\s/g, "")}`}
//                 className="hover:text-white transition"
//               >
//                 {site.phone}
//               </a>
//             </li>
//             <li>{site.location}</li>
//           </ul>
//         </div>
//       </div>

//       <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-400">
//         © {new Date().getFullYear()} {site.name}. All rights reserved.
//       </div>
//     </footer>
//   );
// }

import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { navLinks, site, services } from "@/lib/data";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-14 grid gap-8 sm:gap-10 sm:grid-cols-2 md:grid-cols-4">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="inline-block bg-white rounded-lg px-2 py-1"
          >
            <div className="relative h-10 w-40 overflow-hidden">
              <Image
                src="/images/logo/logo.webp"
                alt={`${site.name} logo`}
                fill
                sizes="160px"
                className="object-cover object-center"
              />
            </div>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">{site.tagline}</p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.title}>
                <Link href="/services" className="hover:text-white transition">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white transition">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="hover:text-white transition"
              >
                {site.phone}
              </a>
            </li>
            <li className="leading-relaxed break-words">{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-5 text-center text-xs text-slate-400">
        © <CopyrightYear /> {site.name}. All rights reserved.
      </div>
    </footer>
  );
}