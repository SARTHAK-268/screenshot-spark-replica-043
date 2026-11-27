import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/health')({ head: () => pageMeta('Crop health'), component: () => <KisanWorkspace page="Crop health" /> });
