import { z } from 'zod';
export const LeadSchema = z.object({ name: z.string().min(1), email: z.string().email() });
export type Lead = z.infer<typeof LeadSchema>;
