import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/history')({ head: () => pageMeta('Farm diary'), component: () => <KisanWorkspace page="Farm diary" /> });
