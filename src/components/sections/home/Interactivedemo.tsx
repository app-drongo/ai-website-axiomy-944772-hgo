'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, MessageSquare, Palette, Rocket, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_INTERACTIVE_DEMO = {
  title: 'See Axiomy in Action',
  subtitle: 'Watch how easy it is to build a professional website with AI',
  ctaText: 'Try It Yourself',
  ctaHref: '/start',
  demoSteps: [
    {
      id: 1,
      icon: 'MessageSquare',
      title: 'Describe Your Vision',
      description: "Tell AI: 'Create a modern startup landing page with hero section and pricing'",
      status: 'completed',
    },
    {
      id: 2,
      icon: 'Palette',
      title: 'AI Generates Website',
      description: 'Watch as AI creates your complete website structure in seconds',
      status: 'active',
    },
    {
      id: 3,
      icon: 'Rocket',
      title: 'Customize & Launch',
      description: 'Edit content visually and deploy with one click',
      status: 'pending',
    },
  ],
  playButtonText: 'Watch Demo',
  currentStep: 1,
} as const;

type InteractiveDemoProps = Partial<typeof DEFAULT_INTERACTIVE_DEMO>;

export default function Interactivedemo(props: InteractiveDemoProps) {
  const config = { ...DEFAULT_INTERACTIVE_DEMO, ...props };
  const [activeStep, setActiveStep] = useState(config.currentStep);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setActiveStep(prev => {
          if (prev >= config.demoSteps.length) {
            setIsPlaying(false);
            return 1;
          }
          return prev + 1;
        });
      }, 2500);

      return () => clearInterval(interval);
    }
  }, [isPlaying, config.demoSteps.length]);

  const handlePlayDemo = () => {
    setIsPlaying(!isPlaying);
    setActiveStep(1);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      MessageSquare,
      Palette,
      Rocket,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || MessageSquare;
    return <IconComponent className="h-6 w-6" />;
  };

  const getStepStatus = (stepId: number) => {
    if (stepId < activeStep) return 'completed';
    if (stepId === activeStep) return 'active';
    return 'pending';
  };

  return (
    <section id="interactive-demo" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            {/* Demo Preview */}
            <div className="order-2 lg:order-1">
              <Card className="bg-card text-card-foreground border-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-muted text-muted-foreground p-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          <div className="w-3 h-3 rounded-full bg-destructive"></div>
                          <div className="w-3 h-3 rounded-full bg-accent"></div>
                          <div className="w-3 h-3 rounded-full bg-primary"></div>
                        </div>
                        <span className="text-sm font-mono">axiomy.ai/editor</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        Live Preview
                      </Badge>
                    </div>
                  </div>

                  <div className="aspect-video bg-background p-6 flex items-center justify-center relative">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                        {isPlaying ? (
                          <div className="animate-spin">
                            <Palette className="h-8 w-8" />
                          </div>
                        ) : (
                          <Play className="h-8 w-8 ml-1" />
                        )}
                      </div>
                      <Button
                        onClick={handlePlayDemo}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <span data-editable="playButtonText">
                          {isPlaying ? 'Playing...' : config.playButtonText}
                        </span>
                      </Button>
                    </div>

                    {isPlaying && (
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-card text-card-foreground p-3 rounded-lg border border-border shadow-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                            <span className="text-sm">
                              Step {activeStep}: {config.demoSteps[activeStep - 1]?.title}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Demo Steps */}
            <div className="order-1 lg:order-2 space-y-6">
              {config.demoSteps.map((step, idx) => {
                const status = getStepStatus(step.id);
                return (
                  <div key={step.id} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                          status === 'completed'
                            ? 'bg-primary text-primary-foreground'
                            : status === 'active'
                              ? 'bg-accent text-accent-foreground ring-2 ring-primary'
                              : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {status === 'completed' ? (
                          <CheckCircle className="h-6 w-6" />
                        ) : (
                          getIcon(step.icon)
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-semibold mb-2 transition-colors duration-300 ${
                          status === 'active' ? 'text-primary' : 'text-foreground'
                        }`}
                      >
                        <span data-editable={`demoSteps[${idx}].title`}>{step.title}</span>
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <span data-editable={`demoSteps[${idx}].description`}>
                          {step.description}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="pt-6">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto"
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
