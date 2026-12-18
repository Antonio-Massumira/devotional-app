"use client";

import { useLayoutEffect, useRef, useState } from "react";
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
const EXPORT_HEIGHT = 1350;

function normalizeText(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function splitParagraphs(text: string) {
  return normalizeText(text)
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function fitText(
  element: HTMLElement | null,
  maxFontSize: number,
  minFontSize: number,
) {
  if (!element) return false;

  for (let fontSize = maxFontSize; fontSize >= minFontSize; fontSize -= 1) {
    element.style.fontSize = `${fontSize}px`;

    const fits =
      element.scrollHeight <= element.clientHeight + 1 &&
      element.scrollWidth <= element.clientWidth + 1;

    if (fits) return true;
  }

  return false;
}

export function ExportDevotionalImage({ devotional }: Props) {
  const exportRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const verseRef = useRef<HTMLParagraphElement>(null);
  const reflectionRef = useRef<HTMLElement>(null);
  const prayerRef = useRef<HTMLDivElement>(null);

  const [isExporting, setIsExporting] = useState(false);
  const [textDoesNotFit, setTextDoesNotFit] = useState(false);

  const reflectionParagraphs = splitParagraphs(devotional.reflection);
  const prayerParagraphs = splitParagraphs(devotional.prayer);

  useLayoutEffect(() => {
    const fits = [
      fitText(titleRef.current, 46, 24),
      fitText(verseRef.current, 27, 17),
      fitText(reflectionRef.current, 40, 15),
      fitText(prayerRef.current, 22, 14),
    ].every(Boolean);

    setTextDoesNotFit(!fits);
  }, [
    devotional.title,
    devotional.verse,
    devotional.reflection,
    devotional.prayer,
  ]);

  const handleExport = async () => {
    if (!exportRef.current || textDoesNotFit) return;

    try {
      setIsExporting(true);

      const dataUrl = await toPng(exportRef.current, {
        cacheBust: true,
        pixelRatio: 1,
        backgroundColor: "#f7faff",
      });

      const link = document.createElement("a");
      link.download = `devocional-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Erro ao exportar imagem:", error);
      alert("Não foi possível exportar a imagem.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="mt-3 space-y-4">
      <button
        onClick={handleExport}
        disabled={isExporting || textDoesNotFit}
        className="rounded-md bg-[#0b2c73] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isExporting
          ? "Gerando imagem..."
          : textDoesNotFit
            ? "Reduza o texto para exportar"
            : "Exportar imagem do devocional"}
      </button>

      {textDoesNotFit && (
        <p role="alert" className="text-sm text-red-700">
          Um ou mais textos são longos demais para caber na imagem sem cortes.
          Reduza o conteúdo para exportar.
        </p>
      )}

      <div className="rounded-xl border border-[#dbe3f1] bg-white p-3">
        <div className="w-full overflow-hidden rounded-lg bg-[#f4f7ff] p-3">
          <div className="origin-top-left scale-[0.2] sm:scale-[0.24] md:scale-[0.38] lg:scale-[0.58] xl:scale-[0.72]">
            <div style={{ width: EXPORT_WIDTH, height: EXPORT_HEIGHT }}>
              <div
                ref={exportRef}
                style={{
                  width: EXPORT_WIDTH,
                  height: EXPORT_HEIGHT,
                  fontFamily: '"Times New Roman", Times, Georgia, serif',
                }}
                className="relative flex flex-col gap-2 overflow-hidden bg-[#f7faff] px-8 pb-4 pt-5 text-[#071f5b]"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,#dceaff_0%,transparent_38%),linear-gradient(120deg,#eaf4ff,#fff_42%,#edf5ff)]" />
                <div className="pointer-events-none absolute -left-36 -top-44 h-[360px] w-[760px] -rotate-12 rounded-full border-[18px] border-[#ff6900]" />
                <div className="pointer-events-none absolute -bottom-64 -right-36 h-[360px] w-[900px] rotate-[-12deg] rounded-full border-[24px] border-[#ff6900]" />

                <header className="relative grid h-[205px] shrink-0 grid-cols-[200px_1fr] gap-10">
                  <img
                    src="/images/IEADLOGIN.png"
                    alt="Igreja Evangélica Assembleia de Deus — Ministério Laulane"
                    className="absolute -left-8 -top-5 h-58 w-64 bg-transparent object-contain object-left-top mix-blend-multiply"
                  />

                  <div className="col-start-2 flex h-full flex-col items-center justify-start pt-2 text-center">
                    <div className="mb-2 flex items-center justify-center gap-3">
                      <span className="h-1 w-16 bg-[#ff6900]" />
                      <span className="rounded-full bg-[#08245e] px-6 py-2 text-[22px] font-extrabold uppercase text-white">
                        Devocional do Dia
                      </span>
                      <span className="h-1 w-16 bg-[#ff6900]" />
                    </div>

                    <h1
                      ref={titleRef}
                      className="flex h-[80px] w-full shrink-0 items-center justify-center overflow-hidden px-3 text-[46px] font-extrabold leading-[1.05]"
                    >
                      {devotional.title}
                    </h1>

                    <p className="mt-1 text-[18px] font-semibold text-[#ff6900]">
                      {devotional.publishedAtText}
                    </p>
                  </div>
                </header>

                <section className="relative flex h-[150px] shrink-0 items-center justify-center overflow-hidden rounded-[28px] border-[3px] border-[#ff7900] bg-[#fff0ce] px-8 py-4 text-center">
                  <p
                    ref={verseRef}
                    className="max-h-full overflow-hidden text-[27px] font-bold italic leading-[1.12]"
                  >
                    {devotional.verse}
                  </p>
                </section>

                <main className="relative min-h-0 flex-1 overflow-hidden px-1 py-2">
                  <section
                    ref={reflectionRef}
                    className="flex h-full flex-col justify-between overflow-hidden text-[40px] font-semibold leading-[1.18]"
                  >
                    <h2 className="sr-only">Reflexão</h2>

                    {reflectionParagraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="shrink-0 whitespace-pre-line"
                        style={{ textAlign: "justify" }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </section>
                </main>

                <section className="relative flex h-[200px] shrink-0 items-center gap-4 overflow-hidden rounded-[30px] bg-[#08245e] px-5 py-4 text-white">
                  <div className="flex h-[88px] shrink-0 items-center rounded-[24px] bg-[#ff7900] px-6 text-[25px] font-extrabold uppercase">
                    <span aria-hidden="true" className="mr-3">
                      🙏
                    </span>
                    Oração
                  </div>

                  <div className="h-[110px] w-1 shrink-0 bg-white" />

                  <div
                    ref={prayerRef}
                    className="flex min-h-0 min-w-0 flex-1 self-stretch flex-col justify-center overflow-hidden text-[22px] font-semibold leading-[1.15] text-white"
                    style={{ textAlign: "justify" }}
                  >
                    {prayerParagraphs.map((paragraph, index) => (
                      <p key={index} className="whitespace-pre-line">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                <footer className="relative flex h-[38px] shrink-0 items-center justify-center gap-4 text-center text-[16px] font-extrabold uppercase">
                  <span className="h-1 w-16 shrink-0 bg-[#ff7900]" />
                  <span>
                    Igreja Evangélica Assembleia de Deus — Ministério Laulane
                  </span>
                  <span className="h-1 w-16 shrink-0 bg-[#ff7900]" />
                </footer>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          Pré-visualização vertical 4:5. Exportação em 1080 × 1350 pixels.
        </p>
      </div>
    </div>
  );
}