import { MapPin } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { InstagramIcon } from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2C241E] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/12 pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#8C6D4F]/70 bg-[#3D332B]">
              <img
                src={clinicConfig.brand.logoPhoto}
                alt={clinicConfig.brand.professionalName}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-white">
                {clinicConfig.brand.professionalName}
              </p>
              <p className="mt-0.5 max-w-md text-xs sm:text-sm text-white/75">
                {clinicConfig.brand.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={clinicConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <MapPin className="h-3.5 w-3.5 text-[#EFE7DC]" aria-hidden="true" />
              <span>Edifício Rossi · Google Maps</span>
            </a>

            <a
              href={clinicConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#EFE7DC]" />
              <span>{clinicConfig.contact.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {clinicConfig.brand.professionalName}. Todos os direitos
            reservados.
          </p>
          <p>{clinicConfig.location.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}
