"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";

type DevotionalData = {
  title: string;
  verse: string;
  reflection: string;
  prayer: string;
  publishedAtText: string;
};

type Props = {
  devotional: DevotionalData;
};

const EXPORT_WIDTH = 1080;
const EXPORT_HEIGHT = 1520;

export function ExportDevotionalImage({ devotional }: Props) {
  const exportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const normalizeText = (text: string) =>
    text
      ?.replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/([.!?])\s+(?=[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ])/g, "$1\n\n")
      .trim();

  const reflectionText = normalizeText(devotional.reflection);
  const prayerText = normalizeText(devotional.prayer);

  const handleExport = async () => {
    if (!exportRef.current) return;

    try {
      setIsExporting(true);

      const dataUrl = await toPng(exportRef.current, {
        cacheBust: true,
        pixelRatio: 2, // qualidade inicial (estável)
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = `devocional-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Erro ao exportar imagem:", err);
      alert("Não foi possível exportar a imagem.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="mt-3 space-y-4">
      <button
        onClick={handleExport}
        disabled={isExporting}
        className="rounded-md bg-[#0b2c73] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
      >
        {isExporting ? "Gerando imagem..." : "Exportar imagem do devocional"}
      </button>

      <div className="rounded-xl border border-[#dbe3f1] bg-white p-3">
        {/* Preview sem scroll para direita */}
        <div className="w-full overflow-hidden rounded-lg bg-[#f4f7ff] p-3">
          <div className="origin-top-left scale-[0.33] sm:scale-[0.42] md:scale-[0.55] lg:scale-[0.68] xl:scale-[0.78]">
            <div style={{ width: EXPORT_WIDTH, height: EXPORT_HEIGHT }}>
              <div
                ref={exportRef}
                style={{ width: EXPORT_WIDTH, minHeight: EXPORT_HEIGHT }}
                className="relative overflow-hidden rounded-[36px] bg-white text-[#0b2c73] shadow-sm"
              >
                {/* textura */}
                <div
                  className="absolute inset-0 z-0 opacity-25"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(120deg, rgba(11,44,115,0.04) 0px, rgba(11,44,115,0.04) 24px, transparent 24px, transparent 92px)",
                  }}
                />

                {/* detalhe topo direito */}
                <div className="pointer-events-none absolute top-0 right-0 z-[1] h-[280px] w-[280px] overflow-hidden">
                  <div className="absolute -top-[150px] -right-[140px] h-[430px] w-[430px] rounded-full bg-[#0b2c73]" />
                  <div className="absolute -top-[120px] -right-[110px] h-[380px] w-[380px] rounded-full border-[28px] border-[#ff5b00]" />
                </div>

                {/* detalhe base esquerda */}
                <div className="pointer-events-none absolute -bottom-[230px] -left-[260px] z-[1] h-[700px] w-[1200px] rounded-full bg-[#0b2c73]" />
                <div className="pointer-events-none absolute -bottom-[170px] -left-[220px] z-[1] h-[560px] w-[1080px] rounded-full border-[18px] border-[#ff5b00]" />

                <div className="relative z-10 px-14 pb-20 pt-16">
                  <header className="text-center">
                    <img
                      src="/images/IEADLOGIN.png"
                      alt="Logo da igreja"
                      className="mx-auto mb-4 h-44 w-auto object-contain"
                    />

                    <p className="text-[14px] font-bold uppercase tracking-[0.25em] text-[#0b2c73]">
                      Devocional do dia
                    </p>

                    <h1 className="mx-auto mt-4 max-w-[920px] text-center text-[64px] font-extrabold leading-[1.08] text-[#0b2c73]">
                      {devotional.title}
                    </h1>

                    <p className="mt-4 text-xl font-semibold text-[#ff5b00]">
                      {devotional.publishedAtText}
                    </p>
                  </header>

                  <div className="my-8 flex items-center justify-center gap-3">
                    <span className="h-[2px] w-24 bg-[#ff5b00]" />
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0b2c73]">
                      Palavra para hoje
                    </span>
                    <span className="h-[2px] w-24 bg-[#ff5b00]" />
                  </div>

                  <main className="space-y-7">
                    <section className="rounded-2xl border-2 border-[#ff5b00] bg-white p-7 shadow-[0_8px_20px_rgba(11,44,115,0.06)]">
                      <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-[#ff5b00]">
                        Versículo
                      </h2>
                      <p className="mt-3 whitespace-pre-line text-[34px] italic leading-[1.45] tracking-[0.01em] text-[#0b2c73]">
                        {devotional.verse}
                      </p>
                    </section>

                    <section className="rounded-2xl border border-[#d8e2f5] bg-[#f8fbff] p-7 shadow-[0_8px_20px_rgba(11,44,115,0.05)]">
                      <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-[#0b2c73]">
                        Reflexão
                      </h2>
                      <p className="mt-3 whitespace-pre-line text-[28px] leading-[1.68] tracking-[0.004em] text-[#12306e]">
                        {reflectionText}
                      </p>
                    </section>

                    <section className="rounded-2xl border border-[#d8e2f5] bg-[#f8fbff] p-7 shadow-[0_8px_20px_rgba(11,44,115,0.05)]">
                      <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-[#0b2c73]">
                        Oração
                      </h2>
                      <p className="mt-3 whitespace-pre-line text-[28px] leading-[1.68] tracking-[0.004em] text-[#12306e]">
                        {prayerText}
                      </p>
                    </section>
                  </main>

                  <footer className="mt-10 rounded-full border border-[#ffffff33] bg-white/95 px-8 py-4 text-center shadow-[0_4px_14px_rgba(11,44,115,0.08)]">
                    <p className="text-lg font-bold uppercase tracking-wide text-[#0b2c73]">
                      Igreja Evangélica Assembleia de Deus Ministério Laulane
                    </p>
                  </footer>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          Pré-visualização ajustada para caber na tela. Exportação em qualidade estável.
        </p>
      </div>
    </div>
  );
}