import FormularioCriatura from "@/components/FormularioCriatura";

export const metadata = { title: "Nueva criatura · Bestiario" };

export default function NuevaPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Nueva criatura</h1>
      <div className="max-w-md">
        <FormularioCriatura />
      </div>
    </main>
  );
}
