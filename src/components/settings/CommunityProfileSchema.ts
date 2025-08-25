
import * as z from 'zod';

export const profileSchema = z.object({
  name: z.string().min(2, 'Community name must be at least 2 characters'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  fiscalYear: z.string(),
  votingThreshold: z.coerce.number().min(1).max(100),
  description: z.string().optional(),
  buildingType: z.string().optional(),
  constructionYear: z.string().optional(),
  totalArea: z.string().optional(),
});

export type CommunityProfileFormValues = z.infer<typeof profileSchema>;
