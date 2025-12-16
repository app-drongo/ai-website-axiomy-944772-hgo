'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  title: 'Loved by Creators Worldwide',
  subtitle: 'See what our users are saying about building with AI',
  testimonials: [
    {
      id: '1',
      quote:
        "I built my startup's landing page in 15 minutes just by describing what I wanted. The AI understood exactly what I needed and created something better than I imagined.",
      name: 'Sarah Chen',
      role: 'Founder',
      company: 'TechFlow',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      rating: 5,
    },
    {
      id: '2',
      quote:
        "As a designer, I was skeptical about AI website builders. But Axiomy's visual editor gives me the control I need while the AI handles the heavy lifting. Game changer.",
      name: 'Marcus Rodriguez',
      role: 'Creative Director',
      company: 'Studio Pixel',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      rating: 5,
    },
    {
      id: '3',
      quote:
        "I've tried every website builder out there. Axiomy is the first one that actually understands what I'm trying to build. The AI asks smart questions and delivers exactly what I need.",
      name: 'Emily Watson',
      role: 'Small Business Owner',
      company: 'Bloom Bakery',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      rating: 5,
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-20">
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

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary opacity-60" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Quote */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].quote`}>"{testimonial.quote}"</span>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
                    <Image
                      src={testimonial.avatar}
                      alt={`${testimonial.name} avatar`}
                      fill
                      className="object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                      {testimonial.company && (
                        <>
                          {' at '}
                          <span data-editable={`testimonials[${idx}].company`}>
                            {testimonial.company}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 bg-muted text-muted-foreground px-6 py-3 rounded-full">
            <div className="flex -space-x-2">
              {config.testimonials.slice(0, 3).map((testimonial, idx) => (
                <div
                  key={testimonial.id}
                  className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-background"
                >
                  <Image src={testimonial.avatar} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
            <span className="text-sm font-medium">Join 5,000+ creators building with AI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
