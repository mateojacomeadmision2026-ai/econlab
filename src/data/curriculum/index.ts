import type { CurriculumModule, GlossaryItem, ModuleTrack } from '../../types';
import { block1Modules } from './block1';
import { block2Modules } from './block2';
import { block3Modules } from './block3';
import { block4Modules } from './block4';
import { block5Modules } from './block5';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  ...block1Modules,
  ...block2Modules,
  ...block3Modules,
  ...block4Modules,
  ...block5Modules,
].sort((a, b) => a.number - b.number);

export const MODULE_TRACKS: ModuleTrack[] = [
  'Fundamentos y Economía',
  'Finanzas Personales y Contabilidad',
  'Banca, Mercados e Inversión',
  'Valoración y Finanzas Corporativas',
  'Marketing, Ventas y Empresa',
  'Economía Global, Riesgos y Ética',
];

export function getModuleById(id: string): CurriculumModule | undefined {
  return CURRICULUM_MODULES.find((m) => m.id === id);
}

export interface ConnectedGlossaryEntry extends GlossaryItem {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
}

export const ALL_GLOSSARY_TERMS: ConnectedGlossaryEntry[] = CURRICULUM_MODULES.flatMap((mod) =>
  mod.definitions.map((d) => ({
    ...d,
    moduleId: mod.id,
    moduleNumber: mod.number,
    moduleTitle: mod.title,
  }))
).sort((a, b) => a.term.localeCompare(b.term, 'es'));
