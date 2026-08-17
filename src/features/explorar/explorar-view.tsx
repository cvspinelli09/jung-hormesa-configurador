'use client';

import { useSearchParams } from 'next/navigation';

import { ExplorarHero } from '@/features/explorar/hero';
import { EntryDoors, type ExploreMode } from '@/features/explorar/entry-doors';
import { ModeContent } from '@/features/explorar/mode-content';
import { TechnologyGrid } from '@/features/explorar/technology-grid';
import { TrustBlock } from '@/features/explorar/trust-block';

const VALID_MODES: ExploreMode[] = ['problema', 'processo', 'tecnologias', 'solucao', 'comparar'];

function parseMode(value: string | null): ExploreMode | null {
  return VALID_MODES.includes(value as ExploreMode) ? (value as ExploreMode) : null;
}

export function ExplorarView() {
  const searchParams = useSearchParams();
  const mode = parseMode(searchParams.get('modo'));

  return (
    <>
      <ExplorarHero />
      <EntryDoors activeMode={mode} />
      {mode ? <ModeContent mode={mode} /> : null}
      <TechnologyGrid />
      <TrustBlock />
    </>
  );
}
