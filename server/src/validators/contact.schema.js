import { z } from 'zod';

const services = [
  'Interior Architecture',
  'Luxury Furnishing',
  'Lighting Design',
  'Styling & Staging',
];

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  service: z.enum(services),
  message: z.string().trim().min(10).max(2000),
});

export default contactSchema;
