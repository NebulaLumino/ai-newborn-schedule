"use client";
import { useState } from "react";

const ACCENT = "indigo";

export default function Home() {
  const [form, setForm] = useState({
    babyName: "", birthDate: "", feedingMethod: "breast", sleepGoal: "12",
    challenges: "fussiness, short naps", parentStyle: "flexible",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY || "";
    try {
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [{
            role: "user",
            content: `You are a certified pediatric sleep consultant and newborn care specialist. Generate a comprehensive newborn care schedule and sleep training plan for the following baby:\n\nBaby Name: ${form.babyName || "Baby"}\nBirth Date: ${form.birthDate || "N/A"}\nFeeding Method: ${form.feedingMethod}\nSleep Goal: ${form.sleepGoal} hours/day\nCurrent Challenges: ${form.challenges}\nParent Style: ${form.parentStyle}\n\nInclude:\n1. Age-appropriate daily routine (0-3 months)\n2. Feeding schedule with timings\n3. Wake windows by age\n4. Sleep training method recommendations\n5. Swaddle, white noise, and environment tips\n6. Growth milestone indicators\n7. Red flags to watch for\n8. Parent self-care reminders\n\nFormat as a structured markdown document.`
          }]
        })
      });
      const data = await res.json();
      setOutput(data.choices?.[0]?.message?.content || "No response received.");
    } catch (err) {
      setOutput("Error generating plan. Please try again.");
    }
    setLoading(false);
  };

  const inputCls = (accent: string) =>
    `w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-${accent}-500 focus:border-${accent}-500 transition-all`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-medium mb-4">
            🌙 Newborn Care Generator
          </div>
          <h1 className="text-4xl font-bold mb-3">Newborn Sleep & Care Schedule</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Personalized newborn care schedule and sleep training plan based on your baby's unique needs and your parenting style.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Baby's Name</label>
              <input className={inputCls(ACCENT)} placeholder="e.g., Lily" value={form.babyName} onChange={e => setForm({...form, babyName: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Birth Date</label>
              <input type="date" className={inputCls(ACCENT)} value={form.birthDate} onChange={e => setForm({...form, birthDate: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Feeding Method</label>
              <select className={inputCls(ACCENT)} value={form.feedingMethod} onChange={e => setForm({...form, feedingMethod: e.target.value})}>
                <option value="breast">Breastfeeding</option>
                <option value="bottle">Bottle Feeding</option>
                <option value="formula">Formula</option>
                <option value="combination">Combination</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Sleep Goal (hours/day)</label>
              <select className={inputCls(ACCENT)} value={form.sleepGoal} onChange={e => setForm({...form, sleepGoal: e.target.value})}>
                <option value="12">12 hours</option>
                <option value="14">14 hours</option>
                <option value="16">16 hours</option>
                <option value="18">18 hours</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Current Challenges</label>
              <textarea className={inputCls(ACCENT)} rows={2} placeholder="e.g., fussiness, short naps, reflux" value={form.challenges} onChange={e => setForm({...form, challenges: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Parent Style</label>
              <select className={inputCls(ACCENT)} value={form.parentStyle} onChange={e => setForm({...form, parentStyle: e.target.value})}>
                <option value="structured">Structured / Schedule-focused</option>
                <option value="flexible">Flexible / Responsive</option>
                <option value="attachment">Attachment / Gentle parenting</option>
                <option value="balanced">Balanced approach</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
              {loading ? "Generating..." : "✨ Generate Schedule"}
            </button>
          </form>

          <div className="bg-gray-900/60 rounded-2xl border border-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4 text-indigo-300">📋 Generated Plan</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
            ) : (
              <div className="text-gray-500 italic py-8 text-center">Your personalized newborn schedule will appear here after generation.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
