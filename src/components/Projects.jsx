import React from 'react';
import { Globe, Bot, Briefcase, FileText, Users, Sparkles, Utensils } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import LiftedStepDeck from './ui/lifted-step-deck';

const projectIcons = {
  Globe: Globe,
  Bot: Bot,
  Briefcase: Briefcase,
  FileText: FileText,
  Users: Users,
  Sparkles: Sparkles,
  Utensils: Utensils,
};

const projectImages = [
  'https://cdn.21st.dev/assets/mirror/07/07a4abafd8422e4b2b70b2a68cd8cc511d8db2dd11d082f94252a4fa3e369646.webp',
  'https://cdn.21st.dev/assets/mirror/04/04d32c507d5690ddddfbe713301a973792bcffeafd97f8f79a72f8f16cf75ad3.webp',
  'https://cdn.21st.dev/assets/mirror/8b/8be91b64aa8638f188581fa5897b0045bb80d6adfa9ae0d5a2c6d215ef76fe26.webp',
  'https://cdn.21st.dev/assets/mirror/4f/4fb8102f91fb39cf761e1c010c803b3f61f88650f5715fdf6dfa2da4612651cf.webp',
  'https://cdn.21st.dev/assets/mirror/07/07a4abafd8422e4b2b70b2a68cd8cc511d8db2dd11d082f94252a4fa3e369646.webp',
  'https://cdn.21st.dev/assets/mirror/04/04d32c507d5690ddddfbe713301a973792bcffeafd97f8f79a72f8f16cf75ad3.webp',
  'https://cdn.21st.dev/assets/mirror/8b/8be91b64aa8638f188581fa5897b0045bb80d6adfa9ae0d5a2c6d215ef76fe26.webp',
];

export default function Projects() {
  const steps = PROJECTS.map((project, index) => ({
    number: `${project.number}.`,
    title: project.title,
    category: project.category,
    Icon: projectIcons[project.icon] || Globe,
    image: projectImages[index % projectImages.length],
    alt: `${project.title} preview`,
    text: project.description,
    technologies: project.technologies,
    url: project.url,
    ctaLabel: 'View Live Project',
  }));

  return (
    <LiftedStepDeck
      id="projects"
      eyebrow="Curated Portfolio"
      titleLine1="FEATURED"
      titleLine2="PROJECTS"
      subtitle="Live web platforms, AI assistants, and enterprise digital solutions crafted with modern code, precision design, and robust deployment."
      steps={steps}
    />
  );
}
