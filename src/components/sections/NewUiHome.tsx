'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, X } from 'lucide-react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, ButtonBase, Card, CardActionArea, Container, Drawer, Grow, IconButton, Stack, Tab, Tabs, Typography, useMediaQuery } from '@mui/material';
import styles from './NewUiHome.module.css';
import { Snowfall } from '@/components/layout/Snowfall';
import { SnowboardRider } from '@/components/layout/SnowboardRider';

type Service = { slug: string; title: string; description: string; image: string };
type Project = { slug: string; client: string; category: string; summary?: string };
type Faq = { question: string; answer: string };

const nav = [
  ['Services', '/services'], ['Portfolio', '/portfolio'], ['Process', '/process'],
  ['About', '/about'], ['Blog', '/blog'], ['Pricing', '/pricing/plan_detail/business'],
];
const steps = [
  ['Discover', 'We start with your business, your audience, and the problem worth solving.'],
  ['Design', 'A clear direction, thoughtful interfaces, and a prototype you can explore.'],
  ['Build', 'Responsive development and practical integrations, with you in the loop.'],
  ['Launch & refine', 'A confident launch, a smooth handover, and room to keep improving.'],
];
const serviceLabels: Record<string, string> = {
  'web-design': 'Web design', branding: 'Branding', seo: 'SEO & marketing',
  ecommerce: 'E-commerce', 'ai-integrations': 'AI integration', 'ai-automation': 'Automation',
};
const projectSummaries: Record<string, string> = {
  'sikander-arts-karachi': 'A polished digital home for a painting specialist, complete with a 3D room visualiser and custom cost estimator.',
  'ai-letter-generator': 'An AI writing experience with guided prompts, flexible templates, and professional letters in moments.',
  'quantumleap-ai-platform': 'A responsive AI platform with a clearer dashboard and a smoother path from complex data to useful insight.',
};
// Concept wordmarks for layout review. Replace with approved client logos before public use.
const sampleLogos = ['Sever Studio', 'Lumiya', 'Kernhaus', 'Morgenwerk', 'Fieldcraft', 'Oakline', 'Mapleform', 'Northpine', 'Wattle & Co', 'Noura Atelier'];

export function NewUiHome({ services, projects, faqs, embedded = false, heroImageAlt = '', heroCaption, processDescription, extra }: { services: Service[]; projects: Project[]; faqs: Faq[]; embedded?: boolean; heroImageAlt?: string; heroCaption?: string; processDescription?: string; extra?: ReactNode }) {
  const [activeService, setActiveService] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const compactTabs = useMediaQuery('(max-width:900px)');
  const selected = services[activeService];

  return <>
    <div className={`${styles.page} ${embedded ? styles.embedded : ''}`} id="top">
      {!embedded && <>
      <div className={styles.announcement}><span>Design that works. Technology that moves you forward.</span><Link href="/contact">Start a conversation <ArrowRight size={15} /></Link></div>
      <header className={styles.header}>
        <Snowfall variant="header" onDark />
        <Container maxWidth="lg" className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="AzeemLab home"><span className={styles.brandMark}><Image src="/brand-mark.png" alt="" width={42} height={42} /></span><SnowboardRider onDark /><span className={styles.brandWord}>azeemlab<span className={styles.brandDot}>.</span></span></Link>
          <nav className={styles.desktopNav} aria-label="Preview navigation">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
          <Button component={Link} href="/contact" variant="contained" endIcon={<ArrowUpRight size={17} />} className={styles.headerCta}>Let’s talk</Button>
          <IconButton className={styles.mobileMenu} onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={25} /></IconButton>
        </Container>
      </header>
      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)} slotProps={{ paper: { className: styles.drawer } }}>
        <div className={styles.drawerTop}><span>azeemlab.</span><IconButton onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X /></IconButton></div>
        <nav aria-label="Mobile preview navigation">{nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={18} /></Link>)}<Link href="/contact" onClick={() => setMenuOpen(false)}>Contact<ArrowUpRight size={18} /></Link></nav>
      </Drawer>
      </>}

      <main>
        <section className={styles.hero} aria-labelledby="new-hero-title">
          <div className={styles.heroGlow} aria-hidden="true" />
          <Container maxWidth="xl" className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <Typography component="p" className={styles.heroKicker}>AZEEMLAB / DIGITAL SOLUTIONS</Typography>
              <Typography component="h1" id="new-hero-title" className={styles.heroTitle}>Web design.<br /><span>Smarter with AI.</span></Typography>
              <Typography component="p" className={styles.heroText}>Custom responsive websites, AI chatbots, and workflow automation for businesses ready to improve their online presence. Built for UK, US, and global teams.</Typography>
              <Stack direction="row" sx={{ gap: 2, flexWrap: 'wrap' }} className={styles.heroActions}>
                <Button component={Link} href="/contact" variant="contained" endIcon={<ArrowUpRight size={18} />}>Discuss your project</Button>
                <Button component={Link} href="#selected-work" variant="text" className={styles.heroSecondary} endIcon={<ArrowRight size={18} />}>Explore our work</Button>
              </Stack>
              {embedded && <div className={styles.heroDetails}><span><Check size={15} /> Built around your business</span><span><Check size={15} /> UK, US &amp; global clients</span></div>}
            </div>
            <div className={styles.heroVisual} aria-hidden={embedded ? undefined : true}>
              <div className={styles.orbitOne} /><div className={styles.orbitTwo} /><div className={styles.orbitThree} />
              <div className={styles.heroImageFrame}><Image src="/images/new-ui/hero-v2.webp" alt={heroImageAlt} fill sizes="(max-width: 900px) 88vw, 42vw" priority className={styles.heroImage} /></div>
              <span className={styles.visualLabel}>STRATEGY&nbsp;&nbsp; / &nbsp;&nbsp;DESIGN&nbsp;&nbsp; / &nbsp;&nbsp;DEVELOPMENT</span>
              {embedded && heroCaption && <span className={styles.heroCaption}>{heroCaption}</span>}
            </div>
          </Container>
          <div className={styles.heroBottom}><Container maxWidth="xl"><span>BUILD WHAT’S NEXT</span><span>Scroll to explore <span aria-hidden="true">↓</span></span></Container></div>
        </section>

        <section className={styles.quickLinks} aria-label="Explore AzeemLab">
          <Container maxWidth="xl" className={styles.quickLinksInner}>
            <span className={styles.quickLabel}>EXPLORE</span>
            <ButtonBase component={Link} href="/services"><span>Our services</span><ArrowUpRight size={20} /></ButtonBase>
            <ButtonBase component={Link} href="/portfolio"><span>Selected work</span><ArrowUpRight size={20} /></ButtonBase>
            <ButtonBase component={Link} href="/process"><span>How we work</span><ArrowUpRight size={20} /></ButtonBase>
          </Container>
        </section>

        {!embedded && <section className={styles.logoStrip} aria-label="Concept logo placeholders for layout preview">
          <div className={styles.logoTrack}>
            {[0, 1].map(copy => <div key={copy} className={styles.logoGroup} aria-hidden={copy === 1 ? true : undefined}>{sampleLogos.map(name => <span key={name} className={styles.logoItem}>{name}</span>)}</div>)}
          </div>
        </section>}

        <section id="services" className={styles.servicesSection} aria-labelledby="services-heading"><Container maxWidth="xl">
          <div className={styles.sectionIntro}><Typography component="p" className={styles.sectionKicker}>WHAT WE DO</Typography><Typography component="h2" id="services-heading" className={styles.sectionTitle}>Everything you need.<br />One creative partner.</Typography><Typography component="p" className={styles.sectionDescription}>From your first impression to the systems behind it. Digital solutions that work together.</Typography></div>
          {selected && <div className={styles.servicesShowcase}>
            <Box className={styles.serviceTabs}><Tabs value={activeService} onChange={(_, value: number) => setActiveService(value)} orientation={compactTabs ? 'horizontal' : 'vertical'} aria-label="AzeemLab services" variant="scrollable" scrollButtons="auto" className={styles.tabs}>{services.map((service, index) => <Tab key={service.slug} label={<span><b>0{index + 1}</b>{embedded ? service.title : serviceLabels[service.slug] || service.title}<ArrowRight size={18} /></span>} id={`service-tab-${index}`} aria-controls="service-panel" />)}</Tabs></Box>
            <div className={styles.servicePanel} role="tabpanel" id="service-panel" aria-labelledby={`service-tab-${activeService}`}>
              <div className={styles.servicePanelCopy}><Typography component="p" className={styles.panelIndex}>SERVICE / 0{activeService + 1}</Typography><Typography component="h3">{selected.title}</Typography><Typography component="p">{selected.description}</Typography><Button component={Link} href={`/services/${selected.slug}`} variant="contained" endIcon={<ArrowUpRight size={17} />}>Explore service</Button></div>
              <Grow key={selected.slug} in timeout={450}><div className={styles.serviceImage}><Image src={selected.image} alt={`${selected.title} illustration`} fill sizes="(max-width: 900px) 90vw, 36vw" /></div></Grow>
            </div>
          </div>}
          <Button component={Link} href="/services" variant="text" endIcon={<ArrowUpRight size={17} />} className={styles.allLink}>See all services</Button>
        </Container></section>

        <section id="selected-work" className={styles.workSection} aria-labelledby="work-heading"><Container maxWidth="xl">
          <div className={styles.workHeading}><div><Typography component="p" className={styles.sectionKicker}>SELECTED WORK</Typography><Typography component="h2" id="work-heading" className={styles.sectionTitle}>Ideas made real.</Typography></div><Button component={Link} href="/portfolio" endIcon={<ArrowUpRight size={17} />}>View full portfolio</Button></div>
          <div className={styles.projectGrid}>{projects.map((project, index) => <Card key={project.slug} className={`${styles.projectCard} ${[styles.projectWarm, styles.projectEmerald, styles.projectAmber][index]}`}><CardActionArea component={Link} href={`/portfolio/${project.slug}`} className={styles.projectAction} aria-label={`View ${project.client === 'www.ailettergen.com' ? 'AI Letter Generator' : project.client} project`}>
            {index === 1 && <span className={styles.projectCapsule} aria-hidden="true" />}
            <div className={styles.projectContent}><span className={styles.projectCategory}>0{index + 1} / {project.category}</span><Typography component="h3">{project.client === 'www.ailettergen.com' ? 'AI Letter Generator' : project.client}</Typography><Typography component="p">{project.summary || projectSummaries[project.slug]}</Typography><span className={styles.projectCta}>View project <ArrowUpRight size={17} /></span></div>
          </CardActionArea></Card>)}</div>
        </Container></section>

        <section className={styles.featureSection} aria-labelledby="feature-heading">
          <Image src="/images/new-ui/studio-founder.webp" alt="A business founder working thoughtfully on a laptop in her studio" fill sizes="100vw" className={styles.featureImage} />
          <Container maxWidth="xl" className={styles.featureInner}>
            <div className={styles.featureCopy}>
              <Typography component="p" className={styles.sectionKicker}>BUILT FOR WHAT COMES NEXT</Typography>
              <Typography component="h2" id="feature-heading">Make every digital moment count.</Typography>
              <Typography component="p" className={styles.featureText}>A clear website, helpful AI, and connected workflows can make a small team feel ready for bigger opportunities. We bring them together around the way your business really works.</Typography>
              <div className={styles.featureLinks}>
                <Link href="/services/web-design">Design a stronger first impression <ArrowUpRight size={19} /></Link>
                <Link href="/services/ai-integrations">Make customer conversations easier <ArrowUpRight size={19} /></Link>
                <Link href="/services/ai-automation">Give your team time back <ArrowUpRight size={19} /></Link>
              </div>
            </div>
          </Container>
        </section>

        <section className={styles.processSection} aria-labelledby="process-heading"><Container maxWidth="xl"><div className={styles.sectionIntro}><Typography component="p" className={styles.sectionKicker}>HOW WE WORK</Typography><Typography component="h2" id="process-heading" className={styles.sectionTitle}>Big ambition.<br />A clear path forward.</Typography><Typography component="p" className={styles.sectionDescription}>{processDescription || 'A collaborative process that takes your project from the first conversation to launch.'}</Typography></div><div className={styles.processGrid}>{steps.map(([title, description], index) => <div key={title}><span>0{index + 1}<ArrowRight size={18} /></span><Typography component="h3">{title}</Typography><Typography component="p">{description}</Typography></div>)}</div><Button component={Link} href="/process" variant="outlined" endIcon={<ArrowUpRight size={17} />}>Meet our process</Button></Container></section>

        {embedded && <section className={styles.aboutSection} aria-labelledby="about-heading"><Container maxWidth="xl"><Typography component="p" className={styles.sectionKicker}>A SMALL INTRODUCTION</Typography><div><Typography component="h2" id="about-heading">Creative minds.<br />Practical solutions.</Typography><div><Typography component="p">We’re AzeemLab, a digital partner for ambitious businesses. We connect thoughtful design with dependable development and useful AI, so your online presence works as hard as you do.</Typography><Link href="/about">Get to know AzeemLab <ArrowUpRight size={18} /></Link></div></div></Container></section>}

        <section className={styles.faqSection} aria-labelledby="faq-heading"><Container maxWidth="xl"><div className={styles.faqLayout}><div><Typography component="p" className={styles.sectionKicker}>BEFORE WE BEGIN</Typography><Typography component="h2" id="faq-heading" className={styles.sectionTitle}>A few helpful answers.</Typography><Typography component="p" className={styles.sectionDescription}>Have a question about your next digital project? Start here, then get in touch.</Typography><Button component={Link} href="/contact" endIcon={<ArrowUpRight size={17} />}>Talk through your project</Button></div><div>{faqs.map(faq => <Accordion key={faq.question} disableGutters><AccordionSummary expandIcon={<ChevronDown size={19} />}><Typography component="h3">{faq.question}</Typography></AccordionSummary><AccordionDetails><Typography>{faq.answer}</Typography></AccordionDetails></Accordion>)}</div></div></Container></section>

        {extra}

        <section className={styles.cta} aria-labelledby="cta-heading"><Container maxWidth="xl"><Typography component="p" className={styles.sectionKicker}>YOUR NEXT CHAPTER STARTS HERE</Typography><Typography component="h2" id="cta-heading">Have something<br /><em>great in mind?</em></Typography><div><Typography component="p">Let’s give it the digital presence it deserves.</Typography><Button component={Link} href="/contact" variant="contained" endIcon={<ArrowUpRight size={18} />}>Tell us about your project</Button></div></Container></section>
      </main>
      {!embedded && <footer className={styles.footer}>
        <Snowfall variant="footer" />
        <Container maxWidth="xl">
          <div className={styles.footerLead}>
            <div>
              <span className={styles.footerEyebrow}>A CREATIVE PARTNER FOR WHAT'S NEXT</span>
              <h2>Good ideas deserve<br /><em>great execution.</em></h2>
            </div>
            <Button component={Link} href="/contact" variant="contained" endIcon={<ArrowUpRight size={19} />}>Start a project</Button>
          </div>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <Link href="/" className={styles.brand} aria-label="AzeemLab home"><span className={styles.brandMark}><Image src="/brand-mark.png" alt="" width={42} height={42} /></span><SnowboardRider onDark /><span className={styles.brandWord}>azeemlab<span className={styles.brandDot}>.</span></span></Link>
              <p>Thoughtful design, dependable development, and practical AI for businesses ready to move forward.</p>
            </div>
            <nav className={styles.footerNav} aria-label="Footer navigation">
              <div><h3>Explore</h3><Link href="/about">About us</Link><Link href="/portfolio">Our work</Link><Link href="/process">Our process</Link><Link href="/blog">Insights</Link></div>
              <div><h3>Services</h3>{services.map(service => <Link key={service.slug} href={`/services/${service.slug}`}>{serviceLabels[service.slug] || service.title}</Link>)}</div>
              <div><h3>Company</h3><Link href="/pricing/plan_detail/business">Pricing</Link><Link href="/partners">Partners</Link><Link href="/careers">Careers</Link><Link href="/guest-post">Write for us</Link></div>
            </nav>
            <div className={styles.footerContact}>
              <h3>Say hello</h3>
              <a className={styles.footerEmail} href="mailto:merceralexrusskie@gmail.com">merceralexrusskie@gmail.com <ArrowUpRight size={17} /></a>
              <a href="tel:+923213009321">+92 (321) 300-9321</a>
              <div className={styles.footerSocials}>
                <a href="https://www.linkedin.com/company/azeem-lab/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
                <a href="https://www.instagram.com/azeem.lab/" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13} /></a>
                <a href="https://www.facebook.com/azeemlab.0" target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={13} /></a>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}><span>© {new Date().getFullYear()} AzeemLab. All rights reserved.</span><div><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of service</Link><Link href="/sitemap.xml">Sitemap</Link></div><a href="#top">Back to top ↑</a></div>
        </Container>
      </footer>}
    </div>
  </>;
}
