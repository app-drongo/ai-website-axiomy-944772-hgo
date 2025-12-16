'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, TrendingUp, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_SOCIAL_PROOF_BAR = {
  headline: 'Trusted by 5,000+ creators and businesses',
  stats: [
    {
      icon: 'users',
      value: '5,000+',
      label: 'Active Users',
    },
    {
      icon: 'trending-up',
      value: '50K+',
      label: 'Websites Built',
    },
    {
      icon: 'star',
      value: '4.9/5',
      label: 'User Rating',
    },
  ],
  logoPlaceholders: ['TechCorp', 'StartupXYZ', 'DesignStudio'],
  showAnimatedCounter: true,
} as const;

type SocialProofBarProps = Partial<typeof DEFAULT_SOCIAL_PROOF_BAR>;

export default function Socialproofbar(props: SocialProofBarProps) {
  const config = { ...DEFAULT_SOCIAL_PROOF_BAR, ...props };
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValues, setAnimatedValues] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (config.showAnimatedCounter) {
            // Animate counter values
            const timer = setTimeout(() => {
              setAnimatedValues(config.stats.map(stat => stat.value));
            }, 200);
            return () => clearTimeout(timer);
          }
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('social-proof-bar');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [config.showAnimatedCounter, config.stats]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'users':
        return <Users className="h-5 w-5 text-primary" />;
      case 'trending-up':
        return <TrendingUp className="h-5 w-5 text-primary" />;
      case 'star':
        return <Star className="h-5 w-5 text-primary fill-primary" />;
      default:
        return <Users className="h-5 w-5 text-primary" />;
    }
  };

  return (
    <section
      id="social-proof-bar"
      className="bg-muted/30 text-foreground py-12 sm:py-16 border-y border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Headline */}
          <div className="space-y-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <span data-editable="headline">{config.headline}</span>
            </Badge>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {config.stats.map((stat, idx) => (
              <Card
                key={idx}
                className={`bg-card text-card-foreground p-6 border-border transition-all duration-500 hover:shadow-md ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="p-2 bg-primary/10 rounded-lg">{getIcon(stat.icon)}</div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-foreground">
                      <span data-editable={`stats[${idx}].value`}>
                        {config.showAnimatedCounter && isVisible ? stat.value : stat.value}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Logo Placeholders */}
          <div className="pt-8">
            <p className="text-sm text-muted-foreground mb-6">Trusted by leading companies</p>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-60">
              {config.logoPlaceholders.map((company, idx) => (
                <div
                  key={idx}
                  className={`transition-all duration-500 ${
                    isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
                  style={{ transitionDelay: `${(idx + 3) * 100}ms` }}
                >
                  <div className="bg-muted text-muted-foreground px-4 py-2 rounded-md border border-border">
                    <span
                      data-editable={`logoPlaceholders[${idx}]`}
                      className="text-sm font-medium"
                    >
                      {company}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
