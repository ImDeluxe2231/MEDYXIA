import { useRef, useState } from 'react';
import { BookOpen, CheckCircle, X, Download, ChevronRight } from 'lucide-react';
import { ApiError, downloadReceipt, submitForm, type SavedSubmission } from '../lib/api';
import { useDialog } from './useDialog';
const initial = { nombre: '', dni: '', domicilio: '', telefono: '', email: '', tipoBien: 'servicio', monto: '', descBien: '', tipoReclamo: 'reclamo', descReclamo: '', pedido: '', autoriza: false, menor: false, representante: '' };
type Form = typeof initial;
type Field = keyof Form;
const fieldsByStep: Field[][] = [['nombre','dni','domicilio','telefono','email','representante'], ['tipoBien','monto','descBien'], ['tipoReclamo','descReclamo','pedido','autoriza']];
function validate(form: Form, step: number) {
  const errors: Partial<Record<Field,string>> = {};
  const required = (key: Field, min: number, max: number) => { const value = String(form[key]).trim(); if (value.length < min) errors[key] = `Completa este campo con al menos ${min} caracteres.`; else if (value.length > max) errors[key] = `Máximo ${max} caracteres.`; };
  if (step === 1) {
    required('nombre',3,150); required('domicilio',5,300);
    if (!/^[A-Za-z0-9]{6,15}$/.test(form.dni.trim())) errors.dni = 'Ingresa un documento válido de 6 a 15 letras o números.';
    if (!/^\+?[0-9 ()-]{7,25}$/.test(form.telefono.trim()) || form.telefono.replace(/\D/g,'').length < 7) errors.telefono = 'Ingresa un teléfono válido.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Ingresa un correo válido.';
    if (form.menor) required('representante',5,300);
  }
  if (step === 2) {
    required('descBien',10,4000);
    if (form.monto && (!/^\d+(\.\d{1,2})?$/.test(form.monto) || Number(form.monto) > 9999999999.99)) errors.monto = 'Ingresa un monto positivo con hasta dos decimales.';
  }
  if (step === 3) { required('descReclamo',10,6000); required('pedido',5,4000); if (!form.autoriza) errors.autoriza = 'Confirma que solicitas el registro para continuar.'; }
  return errors;
}
export default function ComplaintModal({ onClose }: { onClose: () => void }) {
  const [form,setForm] = useState<Form>(initial);
  const [step,setStep] = useState(1);
  const [errors,setErrors] = useState<Partial<Record<Field,string>>>({});
  const [message,setMessage] = useState('');
  const [pending,setPending] = useState(false);
  const [saved,setSaved] = useState<SavedSubmission | null>(null);
  const requestId = useRef(crypto.randomUUID());
  const sending = useRef(false);
  const dialog = useDialog(() => { if (!sending.current) onClose(); });
  const set = (field: Field, value: string | boolean) => { setForm(f => ({...f,[field]:value})); setErrors(e => ({...e,[field]:undefined})); setMessage(''); };
  const showErrors = (next: Partial<Record<Field,string>>, invalidStep: number) => {
    setErrors(next); setStep(invalidStep); setMessage('Completa los campos indicados antes de continuar.');
    window.setTimeout(() => document.getElementById(`claim-${Object.keys(next)[0]}`)?.focus(), 0);
  };
  const goTo = (target: number) => {
    if (pending) return;
    if (target <= step) { setStep(target); setMessage(''); return; }
    for (let n=1;n<target;n++) { const invalid=validate(form,n); if (Object.keys(invalid).length) { showErrors(invalid,n); return; } }
    setErrors({}); setMessage(''); setStep(target);
  };
  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (step < 3) { goTo(step+1); return; }
    if (sending.current) return;
    for (let n=1;n<=3;n++) { const invalid=validate(form,n); if (Object.keys(invalid).length) { showErrors(invalid,n); return; } }
    sending.current=true; setPending(true); setMessage('');
    try { setSaved(await submitForm('complaints', {...form,requestId:requestId.current})); }
    catch(error) {
      const apiError=error as ApiError;
      const next=Object.fromEntries(Object.entries(apiError.fields).map(([k,v])=>[k,v[0]]));
      const invalidStep=fieldsByStep.findIndex(fields=>fields.some(f=>next[f]));
      if(invalidStep>=0) { setStep(invalidStep+1); setErrors(next); }
      setMessage(apiError.message);
    } finally { sending.current=false;setPending(false); }
  };
  const field = (key: Field, label: string, options: {type?: string; area?: boolean; required?: boolean; max?: number} = {}) => {
    const id=`claim-${key}`; const invalid=errors[key];
    const props={id,name:key,value:String(form[key]),required:options.required!==false,maxLength:options.max||4000,'aria-invalid':!!invalid,'aria-describedby':invalid?`${id}-error`:undefined,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>set(key,e.target.value),className:`w-full px-3.5 py-3 border rounded-xl text-sm bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-400/30 ${invalid?'border-red-500':'border-slate-200'}`};
    return <div key={key}><label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-1.5">{label}{options.required!==false && <span className="text-red-700"> *</span>}</label>{options.area?<textarea {...props} rows={4}/>:<input {...props} type={options.type||'text'}/>} {invalid && <p id={`${id}-error`} className="text-xs text-red-700 mt-1">{invalid}</p>}</div>;
  };
  return <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-sm">
    <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="claim-title" className="complaint-dialog bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[92dvh]">
      <header className="bg-[#C0392B] px-5 py-4 flex items-center justify-between gap-3 text-white shrink-0"><div className="flex gap-3 items-center"><BookOpen size={24}/><div><h2 id="claim-title" className="text-sm sm:text-base font-bold">Libro de Reclamaciones</h2><p className="text-xs text-white/80">Medyxia Tecnología en Salud E.I.R.L. · RUC 20611256489</p><p className="text-[11px] text-white/75">Av. Mariscal Benavides 138, San Vicente, Cañete</p></div></div><button type="button" onClick={onClose} disabled={pending} aria-label="Cerrar libro de reclamaciones" className="p-2 rounded-lg hover:bg-white/15 disabled:opacity-40"><X size={20}/></button></header>
      {saved ? <div className="p-8 overflow-y-auto text-center"><CheckCircle className="mx-auto text-emerald-600 mb-4" size={44}/><h3 className="text-xl font-bold text-slate-900">Reclamo registrado</h3><p className="text-slate-600 mt-3">Tu información se guardó correctamente. Conserva el código de registro:</p><p className="font-mono font-bold text-sm text-[#C0392B] my-4 break-all">{saved.reference}</p><p className="text-sm text-slate-500">{new Date(saved.createdAt).toLocaleString('es-PE', {timeZone:'America/Lima'})}</p><a href={saved.receiptUrl} download className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C0392B] px-5 py-3 text-white font-semibold"><Download size={18}/>Descargar constancia</a><p className="text-xs text-slate-500 mt-4">La constancia contiene los datos de tu registro.</p><button onClick={onClose} className="block mx-auto mt-5 text-sm text-slate-600 underline">Cerrar</button></div> : <>
        <nav aria-label="Pasos del reclamo" className="flex border-b border-slate-200 shrink-0">{['Consumidor','Bien o servicio','Reclamo'].map((label,i)=><button key={label} type="button" disabled={pending} onClick={()=>goTo(i+1)} aria-current={step===i+1?'step':undefined} className={`flex-1 px-2 py-3 text-xs sm:text-sm font-semibold border-b-2 ${step===i+1?'border-[#C0392B] text-[#C0392B] bg-red-50':'border-transparent text-slate-500'}`}>{i+1}. {label}</button>)}</nav>
        <form onSubmit={send} noValidate className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {message && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{message}</p>}
          <p className="text-xs text-slate-500">Los campos con * son obligatorios. Consulta cómo tratamos tus datos en la <a href="/privacidad/" target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline underline-offset-2">Política de privacidad</a>.</p>
          <fieldset disabled={pending} className="space-y-4 disabled:opacity-60">
          {step===1 && <>{field('nombre','Nombre completo',{max:150})}<div className="grid sm:grid-cols-2 gap-4">{field('dni','DNI / CE / RUC',{max:15})}{field('telefono','Teléfono',{type:'tel',max:25})}</div>{field('email','Correo electrónico',{type:'email',max:254})}{field('domicilio','Domicilio',{max:300})}<label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={form.menor} onChange={e=>set('menor',e.target.checked)} className="accent-red-700"/>El consumidor es menor de edad</label>{form.menor && field('representante','Nombre y contacto del padre, madre o representante',{max:300})}</>}
          {step===2 && <><fieldset><legend className="text-sm font-semibold text-slate-700 mb-2">Tipo de bien *</legend><div className="flex gap-4">{['producto','servicio'].map(value=><label key={value} className="flex gap-2 items-center text-sm capitalize"><input type="radio" name="tipoBien" value={value} checked={form.tipoBien===value} onChange={()=>set('tipoBien',value)} className="accent-red-700"/>{value}</label>)}</div></fieldset>{field('monto','Monto reclamado (S/)',{required:false,max:15})}{field('descBien','Descripción del bien o servicio',{area:true,max:4000})}</>}
          {step===3 && <><fieldset><legend className="text-sm font-semibold text-slate-700 mb-2">Tipo de manifestación *</legend><div className="grid grid-cols-2 gap-3">{[{value:'reclamo',text:'Disconformidad con el producto o servicio.'},{value:'queja',text:'Disconformidad con la atención recibida.'}].map(({value,text})=><label key={value} className="p-3 border rounded-xl text-sm text-slate-700"><span className="flex gap-2 font-semibold capitalize"><input type="radio" name="tipoReclamo" checked={form.tipoReclamo===value} onChange={()=>set('tipoReclamo',value)} className="accent-red-700"/>{value}</span><span className="block text-xs mt-2">{text}</span></label>)}</div></fieldset>{field('descReclamo','Detalle del reclamo o queja',{area:true,max:6000})}{field('pedido','Pedido del consumidor',{area:true,max:4000})}<label className="flex gap-3 text-sm text-slate-600"><input id="claim-autoriza" type="checkbox" checked={form.autoriza} onChange={e=>set('autoriza',e.target.checked)} aria-invalid={!!errors.autoriza} className="mt-1 accent-red-700"/><span>Confirmo los datos y solicito su uso para registrar y atender este reclamo. *</span></label>{errors.autoriza && <p className="text-xs text-red-700">{errors.autoriza}</p>}</>}
          </fieldset>
          <div className="flex justify-between gap-3 pt-4 border-t"><button type="button" onClick={()=>goTo(step-1)} disabled={step===1||pending} className="rounded-xl border px-4 py-3 text-sm text-slate-600 disabled:opacity-30">Anterior</button><button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-xl bg-[#C0392B] px-5 py-3 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-50">{pending?'Guardando…':step<3?'Continuar':'Enviar reclamo'}<ChevronRight size={16}/></button></div>
        </form>
      </>}
    </div>
  </div>;
}
