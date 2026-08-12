import { Render } from '@measured/puck';
import { puckConfig } from '@asad1492/page-components';
import type { PublicPage } from '../lib/api';

export function PageRenderer({ page }: { page: PublicPage }) {
  return (
    <Render
      config={puckConfig}
      data={page.puckData as Parameters<typeof Render>[0]['data']}
    />
  );
}
