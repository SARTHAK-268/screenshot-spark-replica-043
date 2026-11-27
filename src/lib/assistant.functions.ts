import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { generateResponse } from '@lovable.dev/ai-gateway';
import { z } from 'zod';
export const askFarmer = createServerFn({ method: 'POST' })
 .middleware([requireSupabaseAuth])
 .inputValidator(z.object({ question: z.string().min(2).max(3000), language: z.enum(['English','Hindi','Bhojpuri']), image: z.string().max(7000000).optional() }))
 .handler(async ({ data }) => {
  const result = await generateResponse({ model: 'openai/gpt-6-astra', instructions: `You are KisanLeaf AI, an agricultural assistant for Indian farmers. Reply in simple ${data.language}, concisely. Do not invent current weather, market prices, test results, or verified availability. Explain estimates as estimates. For leaf images initially assess tomato/potato only, ask for a clearer photo if unclear, and describe possible causes, never confirmed diagnoses. Do not invent confidence percentages. Do not recommend pesticide products or doses without official local labels. Offer safe IPM, protective equipment and expert consultation. Ask for crop, location, soil or season when needed. Never claim to have made a booking or saved data.`, input: [{ role:'user', content: data.image ? [{ type:'input_text',text:data.question },{ type:'input_image',image_url:data.image,detail:'auto' }] : [{ type:'input_text',text:data.question }] }] });
  return result.output.flatMap(item => item.type === 'message' ? item.content.flatMap(c => c.type === 'output_text' ? [c.text] : c.type === 'refusal' ? [c.refusal] : []) : []).join('\n');
 });