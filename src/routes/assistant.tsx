import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/assistant')({ head: () => pageMeta('AI assistant'), component: () => <KisanWorkspace page="AI assistant" /> });
