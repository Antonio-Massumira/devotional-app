import { Card } from "@/components/ui/card";

export default function ArchiveLoading() {
  return (
    <div className="w-full space-y-4">
      <Card>
        <p className="text-sm text-church-text">Carregando arquivo de devocionais...</p>
      </Card>
    </div>
  );
}
