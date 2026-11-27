import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/crops')({ head: () => pageMeta('My crops'), component: () => <KisanWorkspace page="My crops" /> });
