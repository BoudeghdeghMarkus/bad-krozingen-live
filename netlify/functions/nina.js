export default async () => {
  const url = "https://warnung.bund.de/api31/dashboard/083150000000.json";
  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) {
      return new Response(JSON.stringify({ error: "Kein Abruf" }), { status: 502 });
    }
    const data = await res.json();
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Fehler" }), { status: 500 });
  }
};
