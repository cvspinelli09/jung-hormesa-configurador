export type DocumentedLevel = 'matrixOnly' | 'withDatasheet';
export type ApplicationLevel = 'needMoreInfo' | 'likely' | 'high';

/**
 * Compatibilidade da aplicação — ver AJUSTE 2 do briefing do Beta v1: nunca usar presença de
 * ficha técnica (`equipmentId`) como proxy de adequação ao cliente. Como nenhuma página deste
 * Beta coleta liga/composição da carga/temperatura/regime/utilidades do processo do cliente,
 * esta dimensão é sempre honestamente "precisa de mais informações" — nunca inferida como baixa
 * pela ausência de resposta, nem como alta pela presença de documentação técnica detalhada.
 */
export function applicationCompatibilityLevel(): ApplicationLevel {
  return 'needMoreInfo';
}
