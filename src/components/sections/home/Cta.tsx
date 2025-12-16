'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  badge: '✨ Start Building Today',
  headline: 'Ready to Build Your Website?',
  subheadline: 'Join thousands of creators using AI to build faster',
  emailPlaceholder: 'Enter your email address',
  ctaText: 'Get Started Free',
  ctaHref: '/signup',
  note: 'No credit card required',
  benefits: [
    'Free forever plan available',
    'Build unlimited websites',
    'Launch in minutes, not hours',
  ],
  backgroundGradient: true,
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    navigate(config.ctaHref);
    setIsSubmitting(false);
  };

  return (
    <section
      id="cta"
      className={`py-20 lg:py-32 relative overflow-hidden ${
        config.backgroundGradient
          ? 'bg-gradient-to-br from-primary/5 via-background to-accent/5'
          : 'bg-background'
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            <span data-editable="headline">{config.headline}</span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subheadline">{config.subheadline}</span>
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {config.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-2 text-foreground">
                <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
                <span data-editable={`benefits[${idx}]`} className="text-sm sm:text-base">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Form */}
          <Card className="max-w-md mx-auto bg-card/50 backdrop-blur-sm border-border/50 shadow-lg">
            <CardContent className="p-6">
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                data-form-id="6941d47d4ba5bd707ec1dc96"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder={config.emailPlaceholder}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="flex-1 bg-background border-border focus:border-primary"
                    required
                  />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 font-medium transition-all duration-200 hover:scale-105"
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground">
                  <span data-editable="note">{config.note}</span>
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>5,000+ websites built</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span>99.9% uptime</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
