import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/marketplace')({ head: () => pageMeta('Crop marketplace'), component: () => <KisanWorkspace page="Crop marketplace" /> });
