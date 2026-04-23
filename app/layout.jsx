import "./globals.css";

export const metadata = {
  title: "Lakehouse Academy · Databricks para Data Engineers",
  description:
    "Curso completo de Databricks en español: Spark, Delta Lake, Unity Catalog, Lakeflow, Vector Search y GenAI. 9 módulos, 52 lecciones.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
