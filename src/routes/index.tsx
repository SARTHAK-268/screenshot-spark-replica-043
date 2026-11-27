import { createFileRoute } from '@tanstack/react-router';
import { KisanWorkspace, pageMeta } from '@/components/kisan-workspace';
export const Route = createFileRoute('/')({ head: () => pageMeta('Farm dashboard'), component: () => <KisanWorkspace /> });
