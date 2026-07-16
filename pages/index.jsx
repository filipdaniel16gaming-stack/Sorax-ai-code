import { useState } from "react";

const MODELS = [
  { id: "gpt-4o", name: "GPT-4o (general)" },
  { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo" },
  { id: "codex", name: "Codex (if available)" }
];

export default function Home() {
  const [model, setModel] = useState(MODELS[0].id);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, prompt })
      });
      const data = await res.json();
      if (!res.ok) throw data;
      const text =
        data.choices?.[0]?.message?.content ||
        data.choices?.[0]?.text ||
        JSON.stringify(data, null, 2);
      setResult(text);
    } catch (err) {
      console.error(err);
      setResult("Error: " + (err?.error || JSON.stringify(err)));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-3xl mx-auto bg-white shadow p-6 rounded">
        <h1 className="text-2xl font-bold mb-4">Sorax</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Model</label>
            <select
              className="mt-1 block w-full border rounded p-2"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Prompt</label>
            <textarea
              className="mt-1 block w-full border rounded p-2"
              placeholder="Enter prompt..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={6}
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-60"
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>
        </form>

        <h2 className="mt-6 text-lg font-semibold">Result</h2>
        <pre className="mt-2 p-3 bg-gray-100 rounded whitespace-pre-wrap">
          {result}
        </pre>
        <p className="mt-4 text-xs text-gray-500">
          Notes: Server-side uses OPENAI_API_KEY from environment. OpenAI requests are billed.
        </p>
      </div>
    </main>
  );
}
