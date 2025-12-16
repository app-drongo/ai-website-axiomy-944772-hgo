'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Palette, Rocket, Wand2, Globe, Zap } from 'lucide-react';

const DEFAULT_FEATURES = {
  badge: '✨ Powerful Features',
  title: 'Everything You Need to Build Amazing Websites',
  subtitle:
    'Axiomy combines AI intelligence with intuitive design tools to make website creation effortless and enjoyable.',
  features: [
    {
      icon: 'MessageSquare',
      title: 'AI That Understands You',
      description:
        'Chat naturally to create and modify your website. Our AI asks smart questions to build exactly what you need.',
    },
    {
      icon: 'Wand2',
      title: 'Template Library',
      description:
        'Start with beautiful pre-built templates for any industry, or let AI create something completely custom from scratch.',
    },
    {
      icon: 'Palette',
      title: 'Visual Editor',
      description:
        'Click to edit any text or image with real-time preview. See your changes instantly as you customize your site.',
    },
    {
      icon: 'Globe',
      title: 'Canvas Builder',
      description:
        'Drag and drop sections to reorder, add, or remove components. Build your perfect layout without any coding.',
    },
    {
      icon: 'Rocket',
      title: 'Instant Deploy',
      description:
        'One-click publishing to your custom domain with automatic SSL. Preview and live URLs included for easy sharing.',
    },
    {
      icon: 'Zap',
      title: 'AI Auto-Fix',
      description:
        'Build errors? Our AI automatically detects and fixes them, ensuring you always get a working, professional website.',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  MessageSquare,
  Palette,
  Rocket,
  Wand2,
  Globe,
  Zap,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-accent text-accent-foreground">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || MessageSquare;

            return (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-4 py-2 rounded-full">
            <Zap className="w-4 h-4 text-primary" />
            <span>All features included in every plan</span>
          </div>
        </div>
      </div>
    </section>
  );
}
