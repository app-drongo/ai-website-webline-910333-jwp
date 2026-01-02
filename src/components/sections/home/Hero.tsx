'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Zap, Clock } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'Trusted by 10,000+ businesses',
  title: 'Professional invoicing that gets you paid faster',
  subtitle:
    'Streamlined invoicing software designed for modern businesses. Create professional invoices, automate payment reminders, and get paid 3x faster with smart automation.',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  logoUrl:
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=120&fit=crop&crop=center',
  logoAlt: 'Company Logo',
  features: ['Send invoices in seconds', 'Automated payment reminders', 'Professional templates'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8">
            <Image
              src={config.logoUrl}
              alt={config.logoAlt}
              width={80}
              height={80}
              className="rounded-lg shadow-sm"
              data-editable-src="logoUrl"
            />
          </div>

          {/* Badge */}
          <Badge
            variant="secondary"
            className="mb-6 bg-muted text-muted-foreground px-4 py-2 text-sm font-medium"
          >
            <CheckCircle className="w-4 h-4 mr-2 text-primary" />
            <span data-editable="badge">{config.badge}</span>
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Feature List */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {config.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                  {idx === 0 && <Zap className="w-3 h-3 text-primary" />}
                  {idx === 1 && <Clock className="w-3 h-3 text-primary" />}
                  {idx === 2 && <CheckCircle className="w-3 h-3 text-primary" />}
                </div>
                <span data-editable={`features[${idx}]`}>{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold transition-all duration-200 hover:scale-105"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-medium transition-all duration-200"
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Trust Indicator */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
            <div className="flex justify-center items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background"
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground ml-3">
                Join thousands of satisfied customers
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
