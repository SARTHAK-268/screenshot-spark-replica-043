import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/labour')({ head: () => pageMeta('Find labour'), component: () => <KisanWorkspace page="Find labour" /> });
