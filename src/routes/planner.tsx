import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/planner')({ head: () => pageMeta('Crop planner'), component: () => <KisanWorkspace page="Crop planner" /> });
