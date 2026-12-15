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

const EXPORT_WIDTH = 1680;
const EXPORT_HEIGHT = 945;

export function ExportDevotionalImage({ devotional }: Props) {
  const exportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const normalizeText = (text: string) =>
    text
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

  const reflectionText = normalizeText(devotional.reflection).replace(
    /([.!?])\s+(?=[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ])/g,
    "$1\n\n",
  );

  const prayerText = normalizeText(devotional.prayer).replace(
    /\s*\n+\s*/g,
    " ",
  );

  const reflectionParagraphs = reflectionText
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const totalReflectionLength = reflectionParagraphs.reduce(
    (total, paragraph) => total + paragraph.length,
    0,
  );

  const reflectionFontSize =
    totalReflectionLength > 1100
      ? "text-[20px]"
      : totalReflectionLength > 850
        ? "text-[21px]"
        : "text-[23px]";

  let splitIndex = 0;
  let leftColumnLength = 0;

  while (
    splitIndex < reflectionParagraphs.length - 1 &&
    leftColumnLength < totalReflectionLength / 2
  ) {
    leftColumnLength += reflectionParagraphs[splitIndex].length;
    splitIndex += 1;
  }

  const reflectionColumns = [
    reflectionParagraphs.slice(0, splitIndex),
    reflectionParagraphs.slice(splitIndex),
  ];

  const handleExport = async () => {
    if (!exportRef.current) return;

    try {
      setIsExporting(true);

      const dataUrl = await toPng(exportRef.current, {
        cacheBust: true,
        pixelRatio: 2,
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
        disabled={isExporting}
        className="rounded-md bg-[#0b2c73] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
      >
        {isExporting ? "Gerando imagem..." : "Exportar imagem do devocional"}
      </button>

      <div className="rounded-xl border border-[#dbe3f1] bg-white p-3">
        <div className="w-full overflow-hidden rounded-lg bg-[#f4f7ff] p-3">
          <div className="origin-top-left scale-[0.2] sm:scale-[0.24] md:scale-[0.38] lg:scale-[0.58] xl:scale-[0.78]">
            <div style={{ width: EXPORT_WIDTH, height: EXPORT_HEIGHT }}>
              <div
                ref={exportRef}
                style={{ width: EXPORT_WIDTH, height: EXPORT_HEIGHT }}
                className="relative flex flex-col gap-2 overflow-hidden bg-[#f7faff] px-10 pb-3 pt-5 text-[#071f5b]"
              >
                {/* Fundo decorativo */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,#dceaff_0%,transparent_38%),linear-gradient(120deg,#eaf4ff,#fff_42%,#edf5ff)]" />
                <div className="pointer-events-none absolute -left-36 -top-44 h-[360px] w-[760px] -rotate-12 rounded-full border-[18px] border-[#ff6900]" />
                <div className="pointer-events-none absolute -bottom-64 -right-36 h-[360px] w-[900px] rotate-[-12deg] rounded-full border-[24px] border-[#ff6900]" />

                <header className="relative flex h-[165px] shrink-0 items-center justify-center">
                  <img
                    src="/images/IEADLOGIN.png"
                    alt="Igreja Evangélica Assembleia de Deus — Ministério Laulane"
                    className="absolute left-5 top-5 h-24 w-auto bg-transparent object-contain mix-blend-multiply"
                  />

                  <div className="w-full pl-60 pr-8 text-center">
                    <div className="mb-2 flex items-center justify-center gap-3">
                      <span className="h-1 w-24 bg-[#ff6900]" />
                      <span className="rounded-full bg-[#08245e] px-7 py-2 text-[28px] font-extrabold uppercase text-white">
                        Devocional do dia
                      </span>
                      <span className="h-1 w-24 bg-[#ff6900]" />
                    </div>

                    <h1 className="mx-auto max-w-[1250px] text-[54px] font-extrabold leading-[1.05]">
                      {devotional.title}
                    </h1>

                    <p className="mt-2 text-[18px] font-semibold text-[#ff6900]">
                      {devotional.publishedAtText}
                    </p>
                  </div>
                </header>

                <section className="relative flex h-[100px] shrink-0 items-center justify-center rounded-[28px] border-[3px] border-[#ff7900] bg-[#fff0ce] px-12 text-center">
                  <p className="text-[25px] font-bold italic leading-[1.12]">
                    “{devotional.verse}”
                  </p>
                </section>

                <main className="relative grid min-h-0 flex-1 grid-cols-2 gap-8 overflow-hidden px-2 py-1">
                  {reflectionColumns.map((paragraphs, columnIndex) => (
                    <section
                      key={columnIndex}
                      className={`overflow-hidden ${reflectionFontSize} font-semibold leading-[1.12] ${
                        columnIndex === 0
                          ? "pr-5"
                          : "border-l-[4px] border-[#ff7900] pl-9"
                      }`}
                    >
                      <h2 className="sr-only">Reflexão</h2>

                      {paragraphs.map((paragraph, index) => (
                        <p key={index} className="mb-2">
                          {paragraph}
                        </p>
                      ))}
                    </section>
                  ))}
                </main>

                <section className="relative flex h-[128px] shrink-0 items-center gap-6 overflow-hidden rounded-[34px] bg-[#08245e] px-7 py-3 text-white">
                  <div className="flex h-[76px] shrink-0 items-center rounded-[24px] bg-[#ff7900] px-7 text-[27px] font-extrabold uppercase">
                    <span aria-hidden="true" className="mr-3">
                      🙏
                    </span>
                    Oração
                  </div>

                  <div className="h-[88px] w-1 shrink-0 bg-white" />

                  <p className="min-w-0 flex-1 text-[17px] font-semibold leading-[1.12] text-white">
                    {prayerText}
                  </p>
                </section>

                <footer className="relative flex h-[30px] shrink-0 items-center justify-center gap-6 text-[20px] font-extrabold uppercase">
                  <span className="h-1 w-28 bg-[#ff7900]" />
                  Igreja Evangélica Assembleia de Deus — Ministério Laulane
                  <span className="h-1 w-28 bg-[#ff7900]" />
                </footer>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          Pré-visualização horizontal. Exportação em 1680 × 945 pixels.
        </p>
      </div>
    </div>
  );
}