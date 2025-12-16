'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown, ChevronUp } from 'lucide-react';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about Axiomy',
  faqs: [
    {
      question: 'What can I build with Axiomy?',
      answer:
        'You can build any type of website - landing pages, portfolios, business sites, SaaS applications, blogs, and more. Our AI understands your requirements and creates professional websites tailored to your needs.',
    },
    {
      question: 'Do I need coding skills?',
      answer:
        'Not at all! Axiomy is designed for everyone. Simply describe what you want in plain English, and our AI will build it for you. You can then customize everything using our intuitive visual editor.',
    },
    {
      question: 'Can I use my own domain?',
      answer:
        'Yes! With our Pro plan, you can connect your custom domain. We handle all the technical setup including SSL certificates, so your site is secure and professional.',
    },
    {
      question: 'How does AI auto-fix work?',
      answer:
        'Our AI continuously monitors your website for any issues - broken layouts, missing content, or compatibility problems. When detected, it automatically fixes them in the background, ensuring your site always works perfectly.',
    },
    {
      question: 'Can I export my code?',
      answer:
        'Absolutely! You own your website completely. You can export clean, production-ready code at any time and host it anywhere you like. No vendor lock-in, ever.',
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {config.faqs.map((faq, index) => {
            const isOpen = openItems.has(index);

            return (
              <Card
                key={index}
                className="bg-card text-card-foreground border-border hover:shadow-md transition-all duration-200"
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full text-left p-6 sm:p-8 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg sm:text-xl font-semibold pr-4">
                        <span data-editable={`faqs[${index}].question`}>{faq.question}</span>
                      </h3>
                      <div className="flex-shrink-0 text-muted-foreground">
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 sm:h-6 sm:w-6" />
                        ) : (
                          <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6" />
                        )}
                      </div>
                    </div>
                  </button>

                  {isOpen && (
                    <div id={`faq-answer-${index}`} className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0">
                      <div className="text-muted-foreground leading-relaxed animate-in slide-in-from-top-2 duration-200">
                        <span data-editable={`faqs[${index}].answer`}>{faq.answer}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 lg:mt-16">
          <div className="bg-muted text-muted-foreground rounded-lg p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Still have questions?</h3>
            <p className="text-sm sm:text-base">
              Our support team is here to help. Reach out anytime and we'll get back to you quickly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
