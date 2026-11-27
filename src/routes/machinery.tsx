import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/machinery')({ head: () => pageMeta('Rent machinery'), component: () => <KisanWorkspace page="Rent machinery" /> });
