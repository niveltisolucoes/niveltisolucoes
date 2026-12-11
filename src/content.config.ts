import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicos' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    icone: z.string(),
    ordem: z.number(),
    paraQuem: z.string(),
    sinais: z.array(z.string()),
    entregas: z.array(z.string()),
    mensagemWhatsapp: z.string(),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    cliente: z.string(),
    setor: z.string(),
    logo: z.string(),
    resumo: z.string(),
    ordem: z.number(),
    tags: z.array(z.string()),
    servicos: z.array(z.string()), // ids da coleção "servicos"
    entregas: z.array(z.string()),
    depoimento: z
      .object({ texto: z.string(), autor: z.string(), cargo: z.string() })
      .optional(),
  }),
});

export const collections = { servicos, cases };
