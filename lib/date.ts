export function formatDate(dateValue: string | null) {
  if (!dateValue) {
    return "Sem data";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
  }).format(new Date(dateValue));
}
