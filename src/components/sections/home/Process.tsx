'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Palette, Rocket } from 'lucide-react';

const DEFAULT_PROCESS = {
  badge: '✨ AI-Powered Website Builder',
  title: 'How It Works',
  subtitle: 'Three simple steps to your perfect website',
  steps: [
    {
      id: '1',
      icon: 'message',
      title: 'Describe Your Vision',
      description:
        'Tell our AI what you want - a startup landing page, portfolio, or business site',
    },
    {
      id: '2',
      icon: 'palette',
      title: 'Customize Visually',
      description: 'Edit content directly, drag sections, swap templates - no code needed',
    },
    {
      id: '3',
      icon: 'rocket',
      title: 'Launch Instantly',
      description: 'One-click deploy to your custom domain with automatic SSL',
    },
  ],
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'message':
        return <MessageCircle className="h-8 w-8 text-primary" />;
      case 'palette':
        return <Palette className="h-8 w-8 text-primary" />;
      case 'rocket':
        return <Rocket className="h-8 w-8 text-primary" />;
      default:
        return <MessageCircle className="h-8 w-8 text-primary" />;
    }
  };

  return (
    <section id="process" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 mb-6">
            <span data-editable="badge">{config.badge}</span>
          </Badge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {config.steps.map((step, idx) => (
            <Card
              key={step.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 relative"
            >
              <CardContent className="p-8 text-center">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    {step.id}
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-6 mt-4 flex justify-center">
                  <div className="bg-primary/10 p-4 rounded-full">{getIcon(step.icon)}</div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Connection Lines (Desktop Only) */}
        <div className="hidden md:block relative max-w-5xl mx-auto mt-8">
          <div className="absolute top-0 left-1/6 right-1/6 h-px bg-border transform -translate-y-16">
            <div className="absolute left-1/3 top-0 w-2 h-2 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute right-1/3 top-0 w-2 h-2 bg-primary rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
