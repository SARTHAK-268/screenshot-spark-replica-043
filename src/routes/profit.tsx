import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/profit')({ head: () => pageMeta('Profit calculator'), component: () => <KisanWorkspace page="Profit calculator" /> });
