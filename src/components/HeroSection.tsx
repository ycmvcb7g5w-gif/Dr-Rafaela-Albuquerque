import { useState } from 'react';
import { ArrowDownRight, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { MagneticWrapper } from './MagneticButton';

export function HeroSection() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="topo"
      data-bg="#ffffff"
      className="relative overflow-hidden bg-white pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Foto enviada IMG_5688 adicionada como fundo da primeira aba */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={clinicConfig.brand.heroBgPhoto}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[center_35%] opacity-[0.38]"
        />
        {/* Gradiente suave branco/bege para leitura nítida preservando a imagem visível */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/75 to-[#F7F3ED]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white/95" />
      </div>

      {/* Painel bege diagonal à direita */}
      <div
        aria-hidden="true"
        className="hero-diagonal-panel pointer-events-none absolute inset-y-0 right-0 hidden w-[45%] bg-[#EFE7DC]/55 backdrop-blur-[1px] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Esquerda */}
          <div className="lg:col-span-6 lg:pr-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white/95 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#6E543B] shadow-2xs">
              <span>{clinicConfig.hero.badge}</span>
            </div>

            <p className="mt-4 font-display text-sm sm:text-base font-extrabold tracking-[0.08em] uppercase text-[#7D6044]">
              {clinicConfig.brand.heroDisplayTitle}
            </p>

            <h1 className="mt-2 font-display text-[36px] leading-[1.08] font-extrabold tracking-tight text-[#2C241E] sm:text-[44px] lg:text-[52px]">
              {clinicConfig.hero.headlinePart1}{' '}
              <span className="text-[#8C6D4F] block sm:inline">
                {clinicConfig.hero.headlineHighlight}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4F443A] sm:text-[17px]">
              {clinicConfig.hero.subtitlePrefix}
              <strong className="font-semibold text-[#2C241E]">
                {clinicConfig.hero.subtitleBold1}
              </strong>
              {clinicConfig.hero.subtitleMiddle}
              <strong className="font-semibold text-[#2C241E]">
                {clinicConfig.hero.subtitleBold2}
              </strong>
              {clinicConfig.hero.subtitleSuffix}
            </p>

            {/* CTAs principais */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <MagneticWrapper strength={4}>
                <a
                  href="#agendamento"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7D6044] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#614932] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044] focus-visible:ring-offset-2"
                >
                  <span>{clinicConfig.hero.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={3}>
                <a
                  href="#tratamentos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8C6D4F]/35 bg-white/95 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#2C241E] transition-colors duration-200 hover:border-[#7D6044] hover:bg-[#F7F3ED] hover:text-[#6E543B] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F] focus-visible:ring-offset-2"
                >
                  <span>{clinicConfig.hero.secondaryCta}</span>
                </a>
              </MagneticWrapper>
            </div>

            {/* Nota do Google mantida em destaque */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#8C6D4F]/25 pt-6 text-sm text-[#4F443A]">
              <div className="flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 border border-[#8C6D4F]/15 shadow-2xs">
                <div className="flex items-center text-amber-500" aria-label="Avaliação 5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-[#2C241E] tabular-nums">
                  {clinicConfig.hero.ratingScore}
                </span>
                <span className="text-xs font-medium text-[#5E5247]">
                  · {clinicConfig.hero.ratingCount}
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-medium text-[#2C241E]">
                <ShieldCheck className="h-4 w-4 text-[#8C6D4F]" aria-hidden="true" />
                <span>{clinicConfig.brand.credential}</span>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Retrato de jaleco (IMG_5700) + cards flutuantes */}
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="hero-diagonal-panel absolute -inset-4 rounded-[28px] bg-[#EFE7DC]/75 lg:hidden"
            />

            <div className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-4">
              <div
                data-cursor="VER"
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border-4 border-white bg-[#F7F3ED] shadow-[0_24px_60px_-24px_rgba(44,36,30,0.28)]"
              >
                {!portraitError ? (
                  <img
                    src={clinicConfig.brand.heroPortraitPhoto}
                    alt={`${clinicConfig.brand.professionalName} — Cirurgiã-Dentista em Juiz de Fora`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFE7DC] p-6 text-center">
                    <span className="font-display text-3xl font-extrabold text-[#7D6044]">
                      RA
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2C241E]/80 via-[#2C241E]/30 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-4 text-white">
                  <p className="font-display text-base font-bold">
                    {clinicConfig.brand.professionalName}
                  </p>
                  <p className="text-xs text-[#EFE7DC]">
                    {clinicConfig.brand.specialtyFull}
                  </p>
                </div>
              </div>

              {/* Card Flutuante 1 */}
              <div className="absolute -left-2 top-6 sm:-left-8 sm:top-10 z-10 flex max-w-[235px] items-center gap-3 rounded-[18px] border border-[#8C6D4F]/18 bg-white/95 px-4 py-3 shadow-[0_14px_34px_-14px_rgba(44,36,30,0.22)] backdrop-blur-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#7D6044]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold text-[#2C241E]">
                    {clinicConfig.hero.floatingCardTop.title}
                  </p>
                  <p className="text-[11px] leading-snug text-[#6B5E53]">
                    {clinicConfig.hero.floatingCardTop.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Flutuante 2 */}
              <a
                href="#localizacao"
                className="absolute -right-2 bottom-16 sm:-right-8 sm:bottom-16 z-10 flex max-w-[245px] items-center gap-3 rounded-[18px] border border-[#8C6D4F]/20 bg-white/95 px-4 py-3 shadow-[0_14px_34px_-14px_rgba(44,36,30,0.22)] backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#7D6044]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold text-[#2C241E]">
                    {clinicConfig.hero.floatingCardBottom.title}
                  </p>
                  <p className="text-[11px] leading-snug text-[#6B5E53]">
                    {clinicConfig.hero.floatingCardBottom.subtitle}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
