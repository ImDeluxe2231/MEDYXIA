export type SavedSubmission = { reference: string; createdAt: string; receipt: string; receiptUrl: string; message: string };
export class ApiError extends Error {
  constructor(message: string, public fields: Record<string, string[]> = {}) { super(message); }
}
export async function submitForm(endpoint: string, data: Record<string, unknown>): Promise<SavedSubmission> {
  try {
    const tokenResponse = await fetch('/api/csrf/', { credentials: 'same-origin', signal: AbortSignal.timeout(15000) });
    if (!tokenResponse.ok) throw new Error('csrf');
    const { csrfToken } = await tokenResponse.json();
    const response = await fetch(`/api/${endpoint}/`, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrfToken },
      body: JSON.stringify(data), signal: AbortSignal.timeout(20000),
    });
    let result;
    try { result = await response.json(); } catch { throw new Error('server'); }
    if (!response.ok) throw new ApiError(result.message || 'No se pudo guardar. Intenta nuevamente.', result.errors || {});
    return result;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('No pudimos confirmar el registro. Verifica que el servidor esté iniciado y vuelve a intentar. Tus datos se conservan en este formulario.');
  }
}
export function downloadReceipt(saved: SavedSubmission) {
  const url = URL.createObjectURL(new Blob([saved.receipt], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = `${saved.reference}.txt`; link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
