import { equipmentSchema, type Equipment } from '@/types/graph';
import { PROVENANCE_ONDA1 } from '@/data/graph/provenances/onda1';

/**
 * As 7 variantes documentadas do Thermdos (tabela "Capacidades", página 4 do PDF, trilíngue
 * PT/EN/IT). O texto do catálogo cita "10 variantes diferentes" — as outras 3 não são cadastradas
 * aqui (ver dataGaps em technologies/onda1.ts).
 *
 * Unidades literais confirmadas por leitura visual direta da tabela-fonte na Onda 1: "kg Al" para
 * capacidade e peso operacional, "kN" para força de fechamento, "kg/sec." para capacidade de
 * alimentação (não "kg/s"), "kW" para potência conectada, "kW/h" para consumo de energia.
 *
 * Único código de modelo completo observado na fonte: a foto de produto na página 2 mostra uma
 * placa de identificação "ThermDos TD 1400 DC", correspondente à variante de 1400 kg — não
 * generalizado para as demais variantes, que só têm o número-tipo documentado na tabela.
 */

type ThermdosRow = {
  type: 550 | 850 | 1100 | 1400 | 1800 | 2450 | 3150;
  capacidade: number;
  pesoOperacional: number;
  forcaFechamento: string; // sempre ">N" na fonte — preservado como string
  capacidadeAlimentacao: string; // vírgula decimal na fonte
  potenciaConectada: number;
  consumoEnergia: string; // vírgula decimal na fonte
};

const rows: ThermdosRow[] = [
  { type: 550, capacidade: 550, pesoOperacional: 450, forcaFechamento: '>2600', capacidadeAlimentacao: '0,2', potenciaConectada: 15, consumoEnergia: '5,0' },
  { type: 850, capacidade: 850, pesoOperacional: 750, forcaFechamento: '>5300', capacidadeAlimentacao: '1,0', potenciaConectada: 18, consumoEnergia: '6,0' },
  { type: 1100, capacidade: 1100, pesoOperacional: 950, forcaFechamento: '>10500', capacidadeAlimentacao: '1,5', potenciaConectada: 18, consumoEnergia: '7,5' },
  { type: 1400, capacidade: 1400, pesoOperacional: 1250, forcaFechamento: '>14000', capacidadeAlimentacao: '2,0', potenciaConectada: 22, consumoEnergia: '8,0' },
  { type: 1800, capacidade: 1800, pesoOperacional: 1550, forcaFechamento: '>18000', capacidadeAlimentacao: '3,5', potenciaConectada: 36, consumoEnergia: '10,0' },
  { type: 2450, capacidade: 2450, pesoOperacional: 2050, forcaFechamento: '>18000', capacidadeAlimentacao: '3,5', potenciaConectada: 36, consumoEnergia: '10,0' },
  { type: 3150, capacidade: 3150, pesoOperacional: 2650, forcaFechamento: '>27000', capacidadeAlimentacao: '4,5', potenciaConectada: 36, consumoEnergia: '13,0' },
];

const rawEquipments: Equipment[] = rows.map((row) => ({
  id: `thermdos-${row.type}`,
  technologyId: 'thermdos',
  modelCode:
    row.type === 1400
      ? `Thermdos ${row.type} (placa observada na fonte: "ThermDos TD 1400 DC")`
      : `Thermdos ${row.type}`,
  label: `Thermdos ${row.type}`,
  capacityProfile: [
    { value: row.capacidade, unit: 'kg Al', condition: 'capacidade total (Fassungsvermögen / Capacity)', provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE },
    { value: row.pesoOperacional, unit: 'kg Al', condition: 'peso operacional (Arbeitsgewicht / Operating weight)', provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE },
    { value: row.forcaFechamento, unit: 'kN', condition: 'força de fechamento da máquina de fundição (Schließkraft DGM / Locking force of DCM)', provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE },
    { value: row.capacidadeAlimentacao, unit: 'kg/sec.', condition: 'capacidade de alimentação (Förderleistung / Feeding capacity)', provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE },
    { value: row.potenciaConectada, unit: 'kW', condition: 'potência conectada (Anschlussleistung / Connected load)', provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE },
    { value: row.consumoEnergia, unit: 'kW/h', condition: 'consumo de energia (Energieverbrauch / Energy consumption)', provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE },
  ],
  dimensions: [],
  metals: ['aluminio'],
  processIds: ['hpdc', 'gdc'],
  benefits: [],
  options: [],
  provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE,
}));

export const thermdosEquipments: Equipment[] = rawEquipments.map((equipment) => equipmentSchema.parse(equipment));
