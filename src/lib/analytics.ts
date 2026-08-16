/**
 * Adaptador de analytics local — Fase 1. Sem serviço externo (nada de GA/Meta Pixel).
 * Em desenvolvimento, apenas loga no console; em produção, é no-op. Nenhum dado pessoal deve
 * ser passado em `payload`.
 */
export type AnalyticsEventName =
  | 'diagnostic_started'
  | 'diagnostic_step_completed'
  | 'diagnostic_completed'
  | 'result_viewed'
  | 'solution_viewed'
  | 'contact_started'
  | 'whatsapp_clicked';

export function trackEvent(name: AnalyticsEventName, payload: Record<string, unknown> = {}): void {
  if (process.env.NODE_ENV !== 'production') {
    console.debug('[analytics]', name, payload);
  }
}
