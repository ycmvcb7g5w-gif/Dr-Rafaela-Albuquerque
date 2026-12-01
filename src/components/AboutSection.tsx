import { Award, CalendarCheck } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { MagneticWrapper } from './MagneticButton';
import { InstagramIcon } from './Icons';

export function AboutSection() {
  return (
    <section
      id="sobre"
      data-bg="#F7F3ED"
      className="relative overflow-hidden bg-[#F7F3ED] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Esquerda: Composição com as fotos da Rafaela (retrato estúdio + foto de estudo/trabalho) */}
          <div className="lg:col-span-5">
            <div className="space-y-4">
              {/* Retrato principal em estúdio (IMG_5694) */}
              <div
                data-cursor="VER"
                className="relative overflow-hidden rounded-[24px] border border-[#8C6D4F]/15 bg-white p-3 shadow-[0_20px_50px_-24px_rgba(44,36,30,0.18)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#2C241E]">
                  <img
                    src={clinicConfig.brand.aboutMainPhoto}
                    alt="Dra. Rafaella Albuquerque — Cirurgiã-Dentista"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2C241E]/85 via-[#2C241E]/30 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
                    <div>
                      <p className="font-display text-sm font-bold">
                        {clinicConfig.about.name}
                      </p>
                      <p className="text-xs text-[#EFE7DC]">
                        {clinicConfig.brand.credential}
                      </p>
                    </div>
                    <a
                      href={clinicConfig.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#6E543B] transition-transform hover:scale-105 whitespace-nowrap"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-[#7D6044]" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Segunda foto representando estudo, propósito e planejamento (IMG_5698) */}
              <div className="overflow-hidden rounded-[20px] border border-[#8C6D4F]/15 bg-white p-2.5 shadow-sm">
                <div className="grid grid-cols-12 items-center gap-3">
                  <div className="col-span-5 overflow-hidden rounded-[14px] bg-[#EFE7DC]">
                    <img
                      src={clinicConfig.brand.aboutStudyPhoto}
                      alt="Dra. Rafaella Albuquerque estudando e planejando casos ortodônticos com modelo dental"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 pr-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase text-[#8C6D4F]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      <span>Propósito & Estudo</span>
                    </span>
                    <p className="mt-1 font-display text-xs sm:text-sm font-bold text-[#2C241E]">
                      Rafaella Albuquerque Ortodontia
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#6B5E53]">
                      Cada caso é estudado em detalhes para entregar um tratamento real e
                      personalizado.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direita: História autêntica da Rafaela */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#8C6D4F]/20 bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E543B]">
              {clinicConfig.about.badge}
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-4xl">
              {clinicConfig.about.name}
            </h2>

            <p className="mt-2 font-display text-base font-semibold text-[#8C6D4F] sm:text-lg">
              {clinicConfig.about.role}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5E5247]">
              {clinicConfig.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#8C6D4F]/20 bg-white p-5 sm:p-6">
              <p className="font-display text-base sm:text-lg font-bold leading-snug text-[#2C241E]">
                “{clinicConfig.about.closingQuote}”
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#8C6D4F]/18 py-6 sm:grid-cols-3">
              {clinicConfig.about.metrics.map((metric, index) => (
                <div key={index} className="flex flex-col">
                  <span className="font-display text-xl font-extrabold text-[#7D6044] tabular-nums">
                    {metric.value}
                  </span>
                  <span className="mt-1 text-xs sm:text-sm font-medium text-[#2C241E]">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrapper strength={4}>
                <a
                  href="#agendamento"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7D6044] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#614932] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044] focus-visible:ring-offset-2"
                >
                  <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{clinicConfig.about.ctaLabel}</span>
                </a>
              </MagneticWrapper>

              <a
                href={clinicConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white px-5 py-3 text-sm font-semibold text-[#2C241E] transition-colors hover:border-[#7D6044] hover:text-[#7D6044]"
              >
                <InstagramIcon className="h-4 w-4 text-[#7D6044]" />
                <span>{clinicConfig.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
