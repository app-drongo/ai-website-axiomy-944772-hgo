'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ExternalLink, Eye } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_TEMPLATE_SHOWCASE = {
  title: 'Start with Beautiful Templates',
  subtitle: 'Professional designs for every industry and use case',
  ctaText: 'Browse All Templates',
  ctaHref: '/templates',
  templates: [
    {
      id: 'startup',
      name: 'Startup Landing',
      category: 'Business',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      imageAlt: 'Startup landing page template',
      previewUrl: '/templates/startup',
      description: 'Perfect for tech startups and SaaS companies',
    },
    {
      id: 'portfolio',
      name: 'Creative Portfolio',
      category: 'Portfolio',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
      imageAlt: 'Creative portfolio template',
      previewUrl: '/templates/portfolio',
      description: 'Showcase your creative work beautifully',
    },
    {
      id: 'agency',
      name: 'Digital Agency',
      category: 'Agency',
      imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
      imageAlt: 'Digital agency template',
      previewUrl: '/templates/agency',
      description: 'Professional agency and consulting sites',
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Store',
      category: 'E-commerce',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      imageAlt: 'E-commerce store template',
      previewUrl: '/templates/ecommerce',
      description: 'Modern online store with shopping features',
    },
    {
      id: 'restaurant',
      name: 'Restaurant Menu',
      category: 'Food & Dining',
      imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      imageAlt: 'Restaurant template',
      previewUrl: '/templates/restaurant',
      description: 'Elegant dining and food service websites',
    },
    {
      id: 'blog',
      name: 'Personal Blog',
      category: 'Blog',
      imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68e2c6b7d3?w=800&h=600&fit=crop',
      imageAlt: 'Personal blog template',
      previewUrl: '/templates/blog',
      description: 'Clean and readable blog layouts',
    },
  ],
} as const;

type TemplateShowcaseProps = Partial<typeof DEFAULT_TEMPLATE_SHOWCASE>;

export default function Templateshowcase(props: TemplateShowcaseProps) {
  const config = { ...DEFAULT_TEMPLATE_SHOWCASE, ...props };
  const navigate = useSmartNavigation();
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  const handleTemplateClick = (templateId: string, previewUrl: string) => {
    navigate(previewUrl);
  };

  const handleViewAllClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="template-showcase" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {config.templates.map((template, idx) => (
            <Card
              key={template.id}
              className="group cursor-pointer transition-all duration-300 hover:shadow-lg border-border bg-card text-card-foreground"
              onMouseEnter={() => setHoveredTemplate(template.id)}
              onMouseLeave={() => setHoveredTemplate(null)}
              onClick={() => handleTemplateClick(template.id, template.previewUrl)}
            >
              <CardContent className="p-0">
                {/* Template Image */}
                <div className="relative overflow-hidden rounded-t-lg aspect-[4/3]">
                  <Image
                    src={template.imageUrl}
                    alt={template.imageAlt}
                    data-editable-src={`templates[${idx}].imageUrl`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Overlay on Hover */}
                  <div
                    className={`absolute inset-0 bg-primary/80 flex items-center justify-center transition-opacity duration-300 ${
                      hoveredTemplate === template.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-background text-foreground hover:bg-accent"
                        onClick={e => {
                          e.stopPropagation();
                          handleTemplateClick(template.id, template.previewUrl);
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={e => {
                          e.stopPropagation();
                          navigate(`/templates/${template.id}/customize`);
                        }}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Use Template
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Template Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`templates[${idx}].name`}>{template.name}</span>
                    </h3>
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      <span data-editable={`templates[${idx}].category`}>{template.category}</span>
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">
                    <span data-editable={`templates[${idx}].description`}>
                      {template.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleViewAllClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
