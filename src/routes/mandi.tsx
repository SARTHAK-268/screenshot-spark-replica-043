import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/mandi')({ head: () => pageMeta('Mandi prices'), component: () => <KisanWorkspace page="Mandi prices" /> });
