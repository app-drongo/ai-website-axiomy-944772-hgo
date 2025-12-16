'use client';

import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  logo: 'Axiomy',
  tagline: 'Describe it. Build it. Launch it.',
  copyright: '© 2024 Axiomy. All rights reserved.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features' },
        { label: 'Templates', href: '/templates' },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'Help Center', href: '/help' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
      ],
    },
  ],
  socialLinks: [
    { icon: 'Facebook', href: 'https://facebook.com/axiomy', label: 'Facebook' },
    { icon: 'Twitter', href: 'https://twitter.com/axiomy', label: 'Twitter' },
    { icon: 'Linkedin', href: 'https://linkedin.com/company/axiomy', label: 'LinkedIn' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Facebook':
        return <Facebook className="h-5 w-5" />;
      case 'Twitter':
        return <Twitter className="h-5 w-5" />;
      case 'Linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <section id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-6">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-foreground">
                <span data-editable="logo">{config.logo}</span>
              </h3>
              <p className="text-muted-foreground mt-2">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {config.socialLinks.map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(social.href)}
                  className="p-2 rounded-lg bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground transition-colors"
                  aria-label={social.label}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  {getSocialIcon(social.icon)}
                </button>
              ))}
            </div>
          </div>

          {/* Footer Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {config.columns.map((column, columnIdx) => (
              <div key={columnIdx}>
                <h4 className="font-semibold text-foreground mb-4">
                  <span data-editable={`columns[${columnIdx}].title`}>{column.title}</span>
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <button
                        onClick={() => handleLinkClick(link.href)}
                        className="text-muted-foreground hover:text-foreground transition-colors text-left"
                        data-editable-href={`columns[${columnIdx}].links[${linkIdx}].href`}
                        data-href={link.href}
                      >
                        <span data-editable={`columns[${columnIdx}].links[${linkIdx}].label`}>
                          {link.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <Separator className="my-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-muted-foreground text-sm">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          {/* Additional Links */}
          <div className="flex space-x-6 text-sm">
            <button
              onClick={() => handleLinkClick('/privacy')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-editable-href="privacyHref"
              data-href="/privacy"
            >
              Privacy
            </button>
            <button
              onClick={() => handleLinkClick('/terms')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-editable-href="termsHref"
              data-href="/terms"
            >
              Terms
            </button>
            <button
              onClick={() => handleLinkClick('/cookies')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-editable-href="cookiesHref"
              data-href="/cookies"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
