import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const VIDEOS = [
  {
    code: '01',
    src: '/Animation/anm1.mp4',
    name: 'Leaching Galley Hinged Steel Form',
    esName: 'Galería de Lixiviación · Molde Articulado',
    href: '/products/lg-3ft',
    scaleClass: 'scale-[1.22]',
  },
  {
    code: '02',
    src: '/Animation/anm2.mp4',
    name: 'Gang-Cast Circular Slab & Ring Form',
    esName: 'Losas y Anillos Circulares · Molde Múltiple',
    href: '/products/sl-gang',
    scaleClass: 'scale-[1.28]',
  },
  {
    code: '03',
    src: '/Animation/anm3.mp4',
    name: '4-Way Hinged Catch Basin Mold',
    esName: 'Pozo de Captación · Molde de 4 Lados',
    href: '/products/cb-b01d',
    scaleClass: 'scale-[1.22]',
  },
];

export default function FormworkVideosSection() {
  const { lang } = useSite();

  return (
    <section
      id="formwork-showcase"
      className="w-full border-b-2 border-navy/15 bg-white"
    >
      {/* Full-Width 3-Video Single Frame (Edge-to-Edge, Scaled Subject, Product Names Only) */}
      <div className="grid w-full grid-cols-1 divide-y divide-navy/15 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {VIDEOS.map((video) => (
          <Link
            key={video.code}
            to={video.href}
            className="group flex flex-col justify-between overflow-hidden bg-white"
          >
            <div className="relative h-[340px] w-full overflow-hidden bg-white sm:h-[410px] lg:h-[440px]">
              <video
                src={video.src}
                autoPlay
                loop
                muted
                playsInline
                className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:brightness-[0.98] ${video.scaleClass}`}
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-navy/15 bg-navy px-5 py-4 text-white transition group-hover:bg-astro">
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-xs font-extrabold text-sky-300 group-hover:text-white">
                  {video.code}
                </span>
                <h2 className="truncate font-display text-sm font-extrabold uppercase tracking-wide text-white sm:text-base">
                  {lang === 'ES' ? video.esName : video.name}
                </h2>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-sky-300 transition-transform group-hover:translate-x-1 group-hover:text-white" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
