"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  PenLine,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Globe,
  BarChart3,
  Cpu,
  ShoppingCart,
  Palette,
  ArrowRight,
  FileText,
  Clock,
  Users,
  TrendingUp,
  Star,
  Link2,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";
import { CTASection } from "@/components/sections/CTASection";
import { Card } from "@/components/ui/Card";

const benefits = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Reach a Targeted Audience",
    description:
      "AzeemLab readers are business owners, founders, and digital decision-makers actively seeking web design, AI, and marketing insights.",
  },
  {
    icon: <Link2 className="w-6 h-6" />,
    title: "Earn a Dofollow Backlink",
    description:
      "Every accepted post includes one contextual dofollow link back to your site, directly supporting your domain authority and organic rankings.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Grow Your Authority",
    description:
      "Publishing under the AzeemLab brand signals credibility to your audience and search engines alike.",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Global Distribution",
    description:
      "Your article is published across our multilingual platform reaching readers in the UK, US, Europe, and Asia.",
  },
];

const topicCategories = [
  {
    icon: <Globe className="w-7 h-7" />,
    category: "Web Design & Development",
    ideas: [
      "Next.js and modern web application development guides",
      "Responsive web design patterns and accessibility",
      "Core Web Vitals and performance optimization case studies",
      "Design system setup from scratch",
    ],
  },
  {
    icon: <Cpu className="w-7 h-7" />,
    category: "AI & Business Automation",
    ideas: [
      "Real-world AI automation and chatbot implementation guides",
      "Business automation workflows for agencies and SaaS teams",
      "Practical artificial intelligence use cases and prompt engineering",
      "AI tools comparison for business owners",
    ],
  },
  {
    icon: <BarChart3 className="w-7 h-7" />,
    category: "SEO & Digital Marketing",
    ideas: [
      "Technical SEO audit walkthroughs and crawl optimization",
      "Local SEO strategies for service businesses",
      "Content marketing frameworks that convert",
      "White-hat link building tactics with measurable results",
    ],
  },
  {
    icon: <ShoppingCart className="w-7 h-7" />,
    category: "E-commerce & SaaS",
    ideas: [
      "Conversion rate optimization for e-commerce product pages",
      "Headless commerce and SaaS architecture guides",
      "Mobile checkout UX improvements",
      "Shopify vs custom builds - real decisions",
    ],
  },
  {
    icon: <Palette className="w-7 h-7" />,
    category: "Technology & Strategy",
    ideas: [
      "Digital transformation roadmaps for growing businesses",
      "Visual identity systems that scale",
      "Storytelling frameworks for tech and agency pitches",
      "Rebranding without losing existing organic traction",
    ],
  },
];

const guidelines = {
  do: [
    "Write original, unpublished content (minimum 1,200 words)",
    "Include practical takeaways readers can act on immediately",
    "Use clear subheadings, short paragraphs, and examples",
    "Cite reputable sources with working URLs",
    "Submit a short author bio (2-3 sentences) with a headshot",
    "Provide one relevant internal link suggestion to existing AzeemLab content",
  ],
  dont: [
    "Submit AI-generated content presented as human writing",
    "Include more than one self-promotional link",
    "Pitch topics already covered in the past 6 months",
    "Submit content with spelling errors or grammatical issues",
    "Use keyword stuffing or thin filler content",
    "Republish content that appears elsewhere on the web",
  ],
};

const processSteps = [
  {
    number: "01",
    icon: <PenLine className="w-6 h-6" />,
    title: "Pitch Your Idea",
    description:
      "Send your topic idea and a brief outline to merceralexrusskie@gmail.com. We review all pitches within 3 business days.",
  },
  {
    number: "02",
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Pitch Review",
    description:
      "Our editorial team assesses your pitch for relevance, originality, and audience fit. We reply with approval or feedback.",
  },
  {
    number: "03",
    icon: <FileText className="w-6 h-6" />,
    title: "Write and Submit",
    description:
      "Once approved, write your article following our editorial guidelines and submit the draft for review.",
  },
  {
    number: "04",
    icon: <Star className="w-6 h-6" />,
    title: "Editorial Review",
    description:
      "We review for quality, accuracy, and editorial fit. Minor edits may be made for clarity and style consistency.",
  },
  {
    number: "05",
    icon: <Globe className="w-6 h-6" />,
    title: "Published",
    description:
      "Your article goes live on AzeemLab with your author profile, bio, and dofollow backlink.",
  },
];

const EDITORIAL_EMAIL = "merceralexrusskie@gmail.com";
const PITCH_MAILTO =
  "mailto:merceralexrusskie@gmail.com?subject=Guest%20Post%20Pitch%3A%20%5BYour%20Proposed%20Title%5D";

const emailChecklist = [
  "Proposed article title & target category",
  "Brief outline (3–5 bullet points)",
  "Your website URL & 2–3 sentence author bio",
  "Original, human-written, unpublished draft confirmation",
];

export default function GuestPostClientPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EDITORIAL_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-dark via-primary to-accent/80 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <PenLine className="w-4 h-4" />
              Write for AzeemLab
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Write for Us.<br />
              <span className="text-white">Submit a Guest Post.</span>
            </h1>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Share original insights on web development, Next.js, AI automation, technical SEO, digital marketing, SaaS, and e-commerce. Earn a dofollow backlink and reach a global audience of founders and decision-makers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-white/70 text-sm">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                3-day pitch review
              </span>
              <span className="flex items-center gap-2">
                <Link2 className="w-4 h-4" />
                Dofollow backlink included
              </span>
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Multilingual distribution
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl font-bold text-neutral-dark mb-4">
              Why Write for <span className="text-accent">AzeemLab</span>?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Beyond a backlink - contributing here positions you as a trusted voice in the digital industry.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {benefits.map((b, i) => (
              <motion.div key={i} variants={staggerItem}>
                <Card className="p-6 h-full border border-gray-100 hover:border-accent/30 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4">
                    {b.icon}
                  </div>
                  <h3 className="font-heading font-bold text-neutral-dark mb-2 text-lg">
                    {b.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{b.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Topic Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Lightbulb className="w-4 h-4" />
              Topic Ideas
            </div>
            <h2 className="font-heading text-4xl font-bold text-neutral-dark mb-4">
              What We Publish
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We accept high-quality, original articles across these categories. Not seeing your angle? Pitch it anyway.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {topicCategories.map((cat, i) => (
              <motion.div key={i} variants={staggerItem}>
                <Card className="p-6 h-full border border-gray-100 hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      {cat.icon}
                    </div>
                    <h3 className="font-heading font-bold text-neutral-dark text-lg">
                      {cat.category}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {cat.ideas.map((idea, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                        <ArrowRight className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        {idea}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl font-bold text-neutral-dark mb-4">
              Editorial Guidelines
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We hold guest content to the same standard as our own. These guidelines keep the bar high for everyone.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="bg-green-50 border border-green-100 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                  <h3 className="font-heading text-xl font-bold text-green-800">What We Look For</h3>
                </div>
                <ul className="space-y-3">
                  {guidelines.do.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-green-900 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <div className="bg-red-50 border border-red-100 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <XCircle className="w-6 h-6 text-red-500" />
                  <h3 className="font-heading text-xl font-bold text-red-800">What Gets Rejected</h3>
                </div>
                <ul className="space-y-3">
                  {guidelines.dont.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-red-900 text-sm">
                      <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-neutral-dark">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl font-bold text-white mb-4">
              How the Process Works
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              From pitch to publication, here is exactly what to expect.
            </p>
          </motion.div>

          <motion.div
            className="max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-white shrink-0">
                    {step.icon}
                  </div>
                  {i < processSteps.length - 1 && (
                    <div className="w-px flex-1 bg-white/10 mt-3" />
                  )}
                </div>
                <div className="pb-8 last:pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-accent font-mono text-sm font-bold">{step.number}</span>
                    <h3 className="font-heading font-bold text-white text-lg">{step.title}</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Direct Editorial Submission */}
      <section className="py-20 bg-white" id="submit">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Mail className="w-4 h-4" />
              Direct Editorial Desk
            </div>
            <h2 className="font-heading text-4xl font-bold text-neutral-dark mb-4">
              Ready to Contribute?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Send your pitch directly to our editorial team by email. We review every submission manually and respond within 3 business days.
            </p>
          </motion.div>

          <motion.div
            className="max-w-4xl mx-auto"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="grid lg:grid-cols-5 rounded-2xl border border-slate-200 bg-white overflow-hidden">
              {/* Primary Email Action Panel */}
              <div className="lg:col-span-3 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="w-1 h-4 bg-accent rounded-full" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Editorial Submissions
                    </span>
                  </div>

                  <a
                    href={PITCH_MAILTO}
                    className="inline-flex items-center gap-2 font-heading text-2xl sm:text-3xl font-bold text-neutral-dark hover:text-accent transition-colors break-all mb-3"
                  >
                    {EDITORIAL_EMAIL}
                    <ArrowUpRight className="w-5 h-5 shrink-0 text-accent" />
                  </a>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                    No web forms required. Email your topic pitch or draft directly to our editors for faster review and direct communication.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PITCH_MAILTO}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent text-white font-medium text-sm hover:bg-accent/90 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Send Pitch via Email
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-200 bg-slate-50 text-neutral-dark font-medium text-sm hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-500" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Policy SLA Strip */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-200">
                  <div>
                    <div className="font-heading font-bold text-neutral-dark text-base sm:text-lg tabular-nums">
                      3 Days
                    </div>
                    <div className="text-xs text-slate-500">Review SLA</div>
                  </div>
                  <div>
                    <div className="font-heading font-bold text-neutral-dark text-base sm:text-lg tabular-nums">
                      1,200+
                    </div>
                    <div className="text-xs text-slate-500">Min. Words</div>
                  </div>
                  <div>
                    <div className="font-heading font-bold text-neutral-dark text-base sm:text-lg tabular-nums">
                      1 Link
                    </div>
                    <div className="text-xs text-slate-500">Dofollow Credit</div>
                  </div>
                </div>
              </div>

              {/* Policy Checklist Panel */}
              <div className="lg:col-span-2 bg-[#F7F8FA] border-t lg:border-t-0 lg:border-l border-slate-200 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-bold text-neutral-dark text-lg mb-2">
                    What to Include
                  </h3>
                  <p className="text-xs text-slate-500 mb-6">
                    Following our editorial policy helps us approve your pitch faster.
                  </p>
                  <ul className="space-y-3.5">
                    {emailChecklist.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
                  By emailing a pitch, you confirm the article is original, unpublished, and complies with our editorial guidelines.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
