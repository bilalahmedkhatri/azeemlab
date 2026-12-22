"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { services } from '@/lib/data';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { CTASection } from '@/components/sections/CTASection';
import pageStyles from '@/components/ui/AgencyPage.module.css';
import { serviceShowcaseVisuals } from '@/lib/visuals';
import { AnimatedServiceCard } from '@/components/services/AnimatedServiceCard';

export default function ServicesPage() {
  return (
    <div className={`${pageStyles.page} text-foreground`}>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className={`${pageStyles.hero} relative overflow-hidden py-24 md:py-32`}
      >
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-neutral-dark mb-6">
            Our Digital Expertise
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-7xl mx-auto">
            We build beautiful, effective, and scalable digital solutions that drive growth and deliver tangible results for your business.
          </p>
        </div>
        <div className="absolute -bottom-1/2 left-0 right-0 h-1/2 bg-gradient-to-t from-background to-transparent"></div>
      </motion.section>

      {/* Services Sections */}
      <section className="py-20">
        <div className="container mx-auto px-6 space-y-10">
          {services.map((service, index) => {
            const isReversed = index % 2 !== 0;
            const visual = serviceShowcaseVisuals[service.slug];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <AnimatedServiceCard index={index} className="group">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center p-5 sm:p-8 lg:p-10">
                    <div className={isReversed ? 'md:order-2' : 'md:order-1'}>
                      <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-[22px] border-4 border-white bg-[#fff0e2] shadow-[0_14px_30px_#243a3029]">
                        <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                      </div>
                    </div>

                    <div className={isReversed ? 'md:order-1' : 'md:order-2'}>
                      <h2 className="font-heading text-4xl font-bold text-neutral-dark mb-4">{service.title}</h2>
                      <p className="text-lg text-muted-foreground mb-6">{service.problem}</p>

                      <ul className="space-y-3 mb-8">
                        {service.process.slice(0, 3).map(step => (
                          <li key={step.title} className="flex items-start">
                            <Check className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                            <span>
                              <span className="font-semibold">{step.title}:</span> {step.description}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <Button href={`/services/${service.slug}`} size="lg">
                        Learn More <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </AnimatedServiceCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="container pb-16" aria-labelledby="focused-services-heading">
        <h2 id="focused-services-heading" className="mb-5 text-3xl font-semibold">Specialised services</h2>
        <div className="flex flex-wrap gap-4">
          <Button href="/services/lead-follow-up-automation">Lead follow-up automation</Button>
          <Button href="/services/analytics-setup">GA4 and conversion tracking setup</Button>
          <Button href="/services/legacy-system-modernization">Legacy system modernization</Button>
          <Button href="/services/nonprofit-web-design">Nonprofit web design</Button>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
