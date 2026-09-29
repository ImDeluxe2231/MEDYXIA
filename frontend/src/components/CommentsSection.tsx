import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageSquareQuote, Star } from "lucide-react";
import { ApiError, submitForm } from "../lib/api";

type Comment = { name: string; role: string; clinic: string; quote: string; stars: number };

export default function CommentsSection() {
  const [items, setItems] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", clinic: "", message: "", stars: 5, consent: false });
  const requestId = useRef(crypto.randomUUID());

  useEffect(() => {
    let mounted = true;
    fetch("/api/testimonials/", { credentials: "same-origin" })
      .then(response => { if (!response.ok) throw new Error(); return response.json(); })
      .then(data => { if (mounted) setItems(Array.isArray(data.items) ? data.items : []); })
      .catch(() => { if (mounted) setError("No pudimos cargar los comentarios en este momento."); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await submitForm("testimonials", { ...form, requestId: requestId.current });
      setSent(true);
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "No pudimos guardar el comentario. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  const input = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none";
  return <section id="testimonios" className="relative overflow-hidden bg-[#07172F] px-5 py-20 text-white sm:px-6 sm:py-24">
    <div className="pointer-events-none absolute -right-20 -top-16 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl" />
    <div className="relative mx-auto max-w-6xl">
      <div className="max-w-2xl"><span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-emerald-300"><MessageSquareQuote size={17} /> Comunidad Medyxia</span><h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Opiniones y comentarios</h2><p className="mt-4 leading-7 text-slate-300">Compartimos únicamente comentarios revisados y aprobados por el equipo de Medyxia.</p></div>
      {loading ? <p className="mt-8 text-sm text-slate-300" role="status">Cargando comentarios…</p> : items.length ? <div className="mt-9 grid gap-4 md:grid-cols-3">{items.map((item, i) => <blockquote key={i} className="rounded-2xl border border-white/15 bg-white/5 p-6"><div className="flex gap-1 text-amber-300" aria-label={`${item.stars} de 5 estrellas`}>{Array.from({ length: Math.max(1, Math.min(5, item.stars)) }, (_, n) => <Star key={n} size={16} fill="currentColor" />)}</div><p className="mt-5 text-sm leading-7 text-slate-100">“{item.quote}”</p><footer className="mt-5 border-t border-white/10 pt-4"><strong className="block text-sm">{item.name}</strong><span className="text-xs text-slate-400">{item.role} · {item.clinic}</span></footer></blockquote>)}</div> : <p className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm text-slate-300">Aún no hay comentarios aprobados para mostrar. Puedes dejar el primero; se publicará después de la revisión administrativa.</p>}
      <div className="mt-12 grid gap-8 rounded-3xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl sm:p-8 lg:grid-cols-[.75fr_1.25fr]">
        <div><span className="text-xs font-bold uppercase tracking-widest text-sky-700">Tu experiencia</span><h3 className="mt-3 text-2xl font-extrabold">Comparte tu opinión</h3><p className="mt-4 text-sm leading-7 text-slate-600">El comentario se guarda en la base de datos local y pasa por moderación antes de mostrarse aquí.</p></div>
        {sent ? <div role="status" className="self-center rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-sm font-semibold text-emerald-800">Gracias. Guardamos tu comentario para revisión.</div> : <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-slate-700">Nombre completo *<input className={input + " mt-1.5"} required minLength={3} maxLength={150} value={form.name} onChange={e => setForm(v => ({ ...v, name: e.target.value }))} /></label>
          <label className="text-sm font-semibold text-slate-700">Cargo *<input className={input + " mt-1.5"} required minLength={2} maxLength={150} value={form.role} onChange={e => setForm(v => ({ ...v, role: e.target.value }))} /></label>
          <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Organización *<input className={input + " mt-1.5"} required minLength={2} maxLength={180} value={form.clinic} onChange={e => setForm(v => ({ ...v, clinic: e.target.value }))} /></label>
          <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Comentario *<textarea className={input + " mt-1.5"} required minLength={10} maxLength={2000} rows={4} value={form.message} onChange={e => setForm(v => ({ ...v, message: e.target.value }))} /></label>
          <label className="text-sm font-semibold text-slate-700">Valoración *<select className={input + " mt-1.5"} value={form.stars} onChange={e => setForm(v => ({ ...v, stars: Number(e.target.value) }))}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} estrellas</option>)}</select></label>
          <label className="flex items-center gap-2 text-sm text-slate-600 sm:col-span-2"><input type="checkbox" required checked={form.consent} onChange={e => setForm(v => ({ ...v, consent: e.target.checked }))} /> Autorizo el registro y la revisión de mi comentario. *</label>
          {error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
          <button disabled={pending} className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-60 sm:col-span-2">{pending ? "Guardando…" : "Enviar comentario"}<ArrowRight size={16} /></button>
        </form>}
      </div>
    </div>
  </section>;
}
