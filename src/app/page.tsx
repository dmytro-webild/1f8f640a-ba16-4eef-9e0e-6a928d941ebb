"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="grid"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Request Enterprise Demo",
        href: "#contact",
      }}
      brandName="Noyd"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated-grid",
      }}
      title="Quantum-Resistant Security Today"
      description="Noyd protects critical infrastructure, financial institutions, and government data from future quantum threats using a production-grade 11-layer Hybrid KEM framework X25519 + MLKEM. Deploy now, stay secure forever."
      buttons={[
        {
          text: "Request Enterprise Demo",
          href: "#contact",
        },
        {
          text: "Read Security Whitepaper",
          href: "#",
        },
      ]}
      carouselItems={[
        {
          id: "carousel-1",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-russian-army-base-operations-equipped-with-high-tech-gear_482257-106934.jpg",
          imageAlt: "Futuristic dashboard with quantum data visualizations",
        },
        {
          id: "carousel-2",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-geometric-background-shapes-texture_1194-305456.jpg",
          imageAlt: "Abstract network security with cryptographic keys",
        },
        {
          id: "carousel-3",
          imageSrc: "http://img.b2bpic.net/free-photo/it-professional-supervising-data-center-workplace-checking-hardware_482257-122186.jpg",
          imageAlt: "Secure data center with glowing server racks",
        },
        {
          id: "carousel-4",
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-attack-with-unrecognizable-hooded-hacker-using-virtual-reality-digital-glitch-effect_146671-18955.jpg",
          imageAlt: "Digital padlock with quantum symbols",
        },
        {
          id: "carousel-5",
          imageSrc: "http://img.b2bpic.net/free-photo/padlock-computer-circuit-board_93675-128377.jpg",
          imageAlt: "Holographic globe with secure digital overlay",
        },
        {
          id: "carousel-6",
          imageSrc: "http://img.b2bpic.net/free-photo/covid-concept-with-paper-shapes_23-2148911614.jpg",
          imageAlt: "Abstract visualization of hybrid KEM framework",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Future-Proof Your Defenses"
      description="The quantum computing era demands a new standard of encryption. Noyd's production-grade hybrid KEM framework ensures your critical infrastructure, financial data, and government secrets remain secure against emerging threats. Stay ahead of regulatory compliance and mitigate future risks with our unparalleled cryptographic solutions."
      imageSrc="http://img.b2bpic.net/free-photo/cybersecurity-concept-with-digital-lock_23-2152004061.jpg"
      imageAlt="Quantum encryption infrastructure"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "feature-1",
          label: "Quantum-Resistant Algorithms",
          title: "Next-Gen Cryptography",
          items: [
            "Post-Quantum Cryptography (PQC) readiness",
            "ML-KEM and CRYSTALS-Dilithium support",
            "NIST-compliant and future-proof standards",
          ],
        },
        {
          id: "feature-2",
          label: "11-Layer Hybrid KEM",
          title: "Adaptive Security Framework",
          items: [
            "Production-grade, multi-algorithm support",
            "Layered key encapsulation mechanisms",
            "Automated threat adaptation and response",
          ],
        },
        {
          id: "feature-3",
          label: "Sub-Millisecond Latency",
          title: "Performance at Enterprise Scale",
          items: [
            "Optimized for high-throughput FinTech operations",
            "Minimal overhead on distributed systems",
            "Seamless cloud-native integration with existing infrastructure",
          ],
        },
      ]}
      title="Uncompromising Security Features"
      description="Noyd offers an advanced suite of features designed for maximum resilience and seamless integration into enterprise environments."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "metric-1",
          value: "99.999%",
          description: "Uptime & Availability",
        },
        {
          id: "metric-2",
          value: "<1ms",
          description: "Encryption Latency",
        },
        {
          id: "metric-3",
          value: "FIPS 140-3",
          description: "Compliance Ready",
        },
      ]}
      title="Performance & Trust at Scale"
      description="Our robust architecture delivers uncompromised security with industry-leading performance metrics."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "GlobalDefense Solutions",
        "Apex Financial Group",
        "Sentinel Government Services",
        "QuantumCore Innovations",
        "DataGuardian Enterprise",
        "CipherTrust Systems",
        "Ironclad Defence Tech",
      ]}
      title="Trusted by Industry Leaders"
      description="Noyd protects the most sensitive data for enterprises, financial institutions, and government agencies worldwide."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "testimonial-1",
          name: "Sarah Johnson",
          role: "CISO",
          company: "GlobalDefense Solutions",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/specialist-sitting-desk-using-tablet-inspect-solar-plant-machinery_482257-119917.jpg",
          imageAlt: "Sarah Johnson, CISO",
        },
        {
          id: "testimonial-2",
          name: "Michael Chen",
          role: "Gov. Security Director",
          company: "Sentinel Government Services",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/general-wearing-uniform-low-angle_23-2149742898.jpg",
          imageAlt: "Michael Chen, Government Security Director",
        },
        {
          id: "testimonial-3",
          name: "Emily Rodriguez",
          role: "VP of Engineering",
          company: "Apex Financial Group",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-young-man-casual-shirt-standing-with-laptop-hands_93675-134479.jpg",
          imageAlt: "Emily Rodriguez, VP of Engineering",
        },
        {
          id: "testimonial-4",
          name: "David Kim",
          role: "IT Director",
          company: "DataGuardian Enterprise",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-caucasian-happy-teacher-glasses_74855-9736.jpg",
          imageAlt: "David Kim, IT Director",
        },
        {
          id: "testimonial-5",
          name: "Jessica Lee",
          role: "CTO",
          company: "QuantumCore Innovations",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-team-sharing-ideas-about-industrial-project-using-two-monitors-with-d-gears-metalic_482257-2641.jpg",
          imageAlt: "Jessica Lee, CTO",
        },
      ]}
      title="What Our Partners Say"
      description="Hear from CISOs, Government Security Directors, and FinTech VPs of Engineering on how Noyd transformed their security posture."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "What makes Noyd's encryption quantum-resistant?",
          content: "Noyd employs a unique 11-layer Hybrid KEM framework that combines established classical cryptography with cutting-edge Post-Quantum Cryptography (PQC) algorithms like ML-KEM and CRYSTALS-Dilithium, ensuring robust security against current and future quantum threats.",
        },
        {
          id: "faq-2",
          title: "How does Noyd ensure compliance with industry standards?",
          content: "Our solutions are designed with NIST and FIPS compliance deadlines in mind, providing cryptographic agility and a clear roadmap for audit readiness, critical for enterprises, neobanks, and government agencies.",
        },
        {
          id: "faq-3",
          title: "What is the performance impact of Noyd's encryption?",
          content: "Noyd is engineered for sub-millisecond encryption latency, specifically optimized for high-throughput environments like FinTech. Our cloud-native integration ensures minimal performance overhead while maximizing security.",
        },
        {
          id: "faq-4",
          title: "Can Noyd integrate with our existing infrastructure?",
          content: "Yes, Noyd is built for seamless integration with diverse legacy and modern systems. Our API-first approach and extensive documentation facilitate smooth deployment into your current cryptographic infrastructure.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about Noyd's technology, deployment, and compliance."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Request an Enterprise Demo"
      description="Discover how Noyd can future-proof your organization's critical data. Our experts are ready to provide a tailored demonstration and discuss your specific security needs."
      inputPlaceholder="Your Email Address"
      buttonText="Schedule Demo"
      termsText="By scheduling a demo, you agree to our privacy policy and terms of service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Noyd"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
