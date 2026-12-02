import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const navItem = z.object({
  label: z.string(),
  href: z.string(),
});

const social = z.object({
  label: z.string(),
  href: z.url(),
  icon: z.enum(['youtube', 'github', 'linkedin']),
});

const site = defineCollection({
  loader: glob({ pattern: 'site.json', base: './src/content' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    description: z.string(),
    email: z.email(),
    resume: z.string(),
    copyright: z.string(),
    nav: z.array(navItem),
    socials: z.array(social),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: 'home.json', base: './src/content' }),
  schema: z.object({
    hero: z.object({
      greeting: z.string(),
      name: z.string(),
      titles: z.array(z.string()).min(2),
      descriptions: z.array(z.string()).min(2),
    }),
    about: z.object({
      title: z.object({ lead: z.string(), accent: z.string() }),
      paragraphs: z.array(z.string()),
    }),
    skillsTitle: z.object({ lead: z.string(), accent: z.string() }),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: 'skills.json', base: './src/content' }),
  schema: z.object({
    categories: z.array(
      z.object({
        title: z.string(),
        details: z.array(z.string()).min(1),
      })
    ),
  }),
});

const project = z.object({
  slug: z.string(),
  anchor: z.string().optional(),
  title: z.string(),
  titleAccent: z.string().optional(),
  titleHtml: z.string().optional(),
  category: z.enum(['cs', 'music']),
  featured: z.boolean().default(false),
  order: z.number().default(999),
  summary: z.string(),
  body: z.string().default(''),
  cover: z.string().optional(),
  role: z.string().optional(),
  team: z.string().optional(),
  timeline: z.string().optional(),
  status: z.string().optional(),
  tech: z.array(z.string()).default([]),
  showInfo: z.boolean().default(true),
  media: z
    .object({
      type: z.enum(['youtube', 'iframe', 'image']),
      src: z.string(),
      title: z.string().optional(),
      alt: z.string().optional(),
    })
    .optional(),
  links: z
    .array(
      z.object({
        label: z.string(),
        href: z.url(),
      })
    )
    .default([]),
  code: z
    .array(
      z.object({
        label: z.string(),
        file: z.string(),
        lang: z.enum(['cpp', 'js', 'c', 'glsl', 'bash', 'json']).default('cpp'),
      })
    )
    .default([]),
  tags: z.array(z.string()).default([]),
});

const projects = defineCollection({
  loader: glob({ pattern: 'projects/**/*.json', base: './src/content' }),
  schema: project,
});

export const collections = { site, home, skills, projects };
