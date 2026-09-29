import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { ApiError, submitForm, type SavedSubmission } from "../lib/api";
import { useDialog } from "./useDialog";

type Form = { name: string; email: string; empresa: string; telefono: string; colaboradores: string; mensaje: string; acepto: boolean };
const empty: Form = { name: "", email: "", empresa: "", telefono: "", colaboradores: "", mensaje: "", acepto: false };

export default function DemoModal({ interest, onClose, initialEmail = "" }: { interest: string; onClose: () => void; initialEmail?: string }) {
  const [form, setForm] = useState<Form>({ ...empty, email: initialEmail, mensaje: interest ? "Me interesa conocer: " + interest + "." : "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState<SavedSubmission | null>(null);
  const requestId = useRef(crypto.randomUUID());
  const dialog = useDialog(onClose);
  const set = (key: keyof Form, value: string | boolean) => { setForm(current => ({ ...current, [key]: value })); setErrors(current => ({ ...current, [key]: "" })); setMessage(""); };

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next.name = "Indica tu nombre completo.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Ingresa un correo válido.";
    if (form.empresa.trim().length < 2) next.empresa = "Indica tu empresa o institución.";
    if (!/^\+?[0-9 ()-]{7,25}$/.test(form.telefono.trim()) || form.telefono.replace(/\D/g, "").length < 7) next.telefono = "Ingresa un teléfono válido.";
    if (form.colaboradores && (!/^\d+$/.test(form.colaboradores) || Number(form.colaboradores) < 1)) next.colaboradores = "Ingresa un número válido.";
    if (!form.acepto) next.acepto = "Confirma el uso de tus datos para responder tu solicitud.";
    if (Object.keys(next).length) { setErrors(next); setMessage("Revisa los campos indicados."); return; }
    setPending(true); setMessage("");
    try {
      const payload = { ...form, colaboradores: form.colaboradores ? Number(form.colaboradores) : "", requestId: requestId.current };
      setSaved(await submitForm("demo", payload));
    } catch (error) {
      const apiError = error as ApiError;
      setErrors(Object.fromEntries(Object.entries(apiError.fields).map(([key, value]) => [key, value[0]])));
      setMessage(apiError.message);
    } finally { setPending(false); }
  };
  const field = (key: Exclude<keyof Form, "acepto" | "mensaje">, label: string, type = "text", required = true) => (
    <div><label htmlFor={"demo-" + key} className="mb-1.5 block text-sm font-semibold text-slate-700">{label}{required && " *"}</label>
      <input id={"demo-" + key} type={type === "number" ? "number" : "text"} required={required} value={form[key]} onChange={event => set(key, event.target.value)}
        maxLength={key === "colaboradores" ? 7 : key === "telefono" ? 25 : key === "email" ? 254 : 180}
        aria-invalid={!!errors[key]} aria-describedby={errors[key] ? "demo-" + key + "-error" : undefined}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" />
      {errors[key] && <p id={"demo-" + key + "-error"} className="mt-1 text-xs text-red-700">{errors[key]}</p>}
    </div>
  );
  return <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5">
    <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="demo-title" className="demo-dialog max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-6 sm:p-8">
        <div><span className="text-xs font-bold uppercase tracking-widest text-sky-700">Medyxia · Salud ocupacional y tecnología</span><h2 id="demo-title" className="mt-2 text-2xl font-extrabold text-slate-900">{interest.startsWith("Servicio TI") || interest.includes("tecnología") ? "Conversemos sobre tu proyecto" : "Solicita una demostración"}</h2><p className="mt-2 text-sm text-slate-500">Cuéntanos sobre tu organización y lo que necesitas conocer.</p></div>
        <button type="button" onClick={onClose} disabled={pending} aria-label="Cerrar solicitud" className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"><X size={20} /></button>
      </div>
      {saved ? <div className="p-8 text-center"><CheckCircle2 size={46} className="mx-auto text-emerald-600" /><h3 className="mt-4 text-xl font-bold text-slate-900">Solicitud registrada</h3><p className="mt-3 text-slate-600">Guardamos tu solicitud localmente con el código:</p><p className="mt-4 break-all font-mono text-sm font-bold text-sky-700">{saved.reference}</p><button onClick={onClose} className="mt-8 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white">Cerrar</button></div> :
      <form onSubmit={send} noValidate className="space-y-5 p-6 sm:p-8">
        {message && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{message}</p>}
        <div className="grid gap-5 sm:grid-cols-2">{field("name", "Nombre completo")}{field("telefono", "Teléfono / WhatsApp", "tel")}</div>
        <div className="grid gap-5 sm:grid-cols-2">{field("email", "Correo electrónico", "email")}{field("empresa", "Empresa o institución")}</div>
        {field("colaboradores", "Número de colaboradores (opcional)", "number", false)}
        <div><label htmlFor="demo-mensaje" className="mb-1.5 block text-sm font-semibold text-slate-700">¿Qué te interesa conocer?</label><textarea id="demo-mensaje" rows={3} maxLength={4000} value={form.mensaje} onChange={event => set("mensaje", event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" /></div>
        <div><label className="flex items-start gap-3 text-sm leading-6 text-slate-600"><input type="checkbox" checked={form.acepto} onChange={event => set("acepto", event.target.checked)} className="mt-1 accent-sky-600" aria-invalid={!!errors.acepto} /><span>Autorizo el uso de mis datos para atender esta solicitud. *</span></label>{errors.acepto && <p className="mt-1 text-xs text-red-700">{errors.acepto}</p>}</div>
        <p className="text-xs text-slate-500">En esta etapa de pruebas, el envío se guarda en la base de datos local.</p>
        <button type="submit" disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-60">{pending ? "Guardando…" : "Enviar solicitud"} <ArrowRight size={17} /></button>
      </form>}
    </div>
  </div>;
}







