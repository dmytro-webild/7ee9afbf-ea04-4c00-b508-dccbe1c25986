"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, Clock, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="none"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Chi Siamo",
          id: "about",
        },
        {
          name: "Contatti",
          id: "contact",
        },
      ]}
      brandName="Piadineria Primavera"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static",
      }}
      title="La Tradizione Romagnola, a Viserba"
      description="Scopri il gusto autentico delle piadine e dei crescioni preparati al momento nel cuore di Piazzetta Dossi."
      buttons={[
        {
          text: "Ordina Ora",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/italian-bread-calzone-restaurant_501050-901.jpg?_wi=1",
          imageAlt: "Piadina gourmet",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/greenies-qutab-greens-herbs-dough-cook-brown-wood-rustic-desk_140725-14966.jpg",
          imageAlt: "Preparazione artigianale",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/pizza-with-large-wine-bottle_23-2148357155.jpg",
          imageAlt: "Ingredienti freschi",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893411.jpg",
          imageAlt: "Locale accogliente",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-italian-food-composition-with-copyspace_23-2148202579.jpg",
          imageAlt: "Piadizza al taglio",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-sliced-delicious-shaurma-salad-sandwich-with-fresh-vegetables-grey-surface-meal-pita-salad-sandwich-burger_140725-102050.jpg",
          imageAlt: "Street food Viserba",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Il Nostro Cuore a Viserba"
      description="Nati dalla passione per le ricette della nonna e l'amore per il territorio, offriamo sapori genuini in un ambiente che vi farà sentire a casa."
      metrics={[
        {
          value: "446+",
          title: "Recensioni a 5 stelle",
        },
        {
          value: "100%",
          title: "Fatto al momento",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/traditionla-food-kutab-with-herbs-spices_114579-2394.jpg?_wi=1"
      mediaAnimation="slide-up"
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Ingredienti freschi",
          descriptions: [
            "Selezionati localmente per garantire freschezza quotidiana.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-vegetable-quesadilla_23-2147893124.jpg",
          imageAlt: "Fresh vegetable quesadilla",
        },
        {
          id: "f2",
          title: "Preparazione immediata",
          descriptions: [
            "Ogni piadina viene cotta sul momento per voi.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/italian-bread-calzone-restaurant_501050-901.jpg?_wi=2",
          imageAlt: "Fresh vegetable quesadilla",
        },
        {
          id: "f3",
          title: "Tradizione Romagnola",
          descriptions: [
            "Ricette storiche tramandate da generazioni.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/traditionla-food-kutab-with-herbs-spices_114579-2394.jpg?_wi=2",
          imageAlt: "Fresh vegetable quesadilla",
        },
      ]}
      title="Cosa Ci Rende Speciali"
      description="La qualità incontra la rapidità, garantendo un'esperienza culinaria sempre al top."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Piadina Crudo e Rucola",
          price: "7.50€",
          imageSrc: "http://img.b2bpic.net/free-photo/wrap-salad-roll_1339-4088.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Crescione Alle Erbe",
          price: "4.50€",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pistachio-eclairs_114579-1606.jpg?_wi=1",
        },
        {
          id: "p3",
          name: "Piadizza Margherita",
          price: "6.00€",
          imageSrc: "http://img.b2bpic.net/free-photo/pizza-cutter-table_23-2147772075.jpg",
        },
        {
          id: "p4",
          name: "Rotolo Del Giorno",
          price: "8.00€",
          imageSrc: "http://img.b2bpic.net/free-photo/elevated-view-garnished-delicious-mexican-nachos-plate-with-wrap-tacos-cutting-board_23-2148042532.jpg",
        },
        {
          id: "p5",
          name: "Piadina Classica",
          price: "5.50€",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-sandwich-with-salmon-copy-space_23-2148640239.jpg",
        },
        {
          id: "p6",
          name: "Crescione Farcito",
          price: "5.00€",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-eating-sandwich-beach_53876-74595.jpg",
        },
      ]}
      title="Il Nostro Menu"
      description="Una selezione curata per soddisfare ogni palato, dal classico al gourmet."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "4.7",
          title: "Valutazione Google",
          description: "Basata su 446 recensioni",
          icon: Star,
        },
        {
          id: "m2",
          value: "10 min",
          title: "Permanenza Media",
          description: "Dalla qualità alla velocità",
          icon: Clock,
        },
        {
          id: "m3",
          value: "100%",
          title: "Sapore Autentico",
          description: "Tradizione 100% Romagnola",
          icon: Award,
        },
      ]}
      title="Numeri che parlano"
      description="La soddisfazione dei nostri clienti è la nostra ricompensa più grande."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Eccellente",
          quote: "Posto del cuore per pranzare con un'ottima piadina.",
          name: "Fabrizio Tinelli",
          role: "Cliente",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-delicious-slice-pizza_23-2148753758.jpg",
          imageAlt: "Close-up of delicious slice of pizza",
        },
        {
          id: "t2",
          title: "Una garanzia",
          quote: "Qualità e gentilezza ogni volta che veniamo.",
          name: "Giusy M.",
          role: "Cliente",
          imageSrc: "http://img.b2bpic.net/free-photo/italian-bread-calzone-restaurant_501050-901.jpg?_wi=3",
          imageAlt: "Close-up of delicious slice of pizza",
        },
        {
          id: "t3",
          title: "Top Romagna",
          quote: "Tra i migliori crescioni di tutta la zona.",
          name: "Nunzio D.",
          role: "Cliente",
          imageSrc: "http://img.b2bpic.net/free-photo/traditionla-food-kutab-with-herbs-spices_114579-2394.jpg?_wi=3",
          imageAlt: "Close-up of delicious slice of pizza",
        },
        {
          id: "t4",
          title: "Consigliato",
          quote: "Servizio rapido e sapore super.",
          name: "Marco Rossi",
          role: "Cliente",
          imageSrc: "http://img.b2bpic.net/free-photo/wrap-salad-roll_1339-4088.jpg?_wi=2",
          imageAlt: "Close-up of delicious slice of pizza",
        },
        {
          id: "t5",
          title: "Top",
          quote: "La mia tappa fissa a Viserba.",
          name: "Anna Bianchi",
          role: "Cliente",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pistachio-eclairs_114579-1606.jpg?_wi=2",
          imageAlt: "Close-up of delicious slice of pizza",
        },
      ]}
      title="Cosa Dicono i Nostri Clienti"
      description="Passione, qualità e gentilezza sono il nostro biglietto da visita."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Dove si trova?",
          content: "Siamo in Piazzetta Giuseppe Dossi, 9/10, a Viserba di Rimini.",
        },
        {
          id: "q2",
          title: "Quando siete aperti?",
          content: "Aperti tutti i giorni a partire dalle ore 17:00.",
        },
        {
          id: "q3",
          title: "Effettuate consegna?",
          content: "Contattaci al 342 744 8081 per verificare la disponibilità.",
        },
      ]}
      title="Domande Frequenti"
      description="Ecco tutto ciò che devi sapere sulla Piadineria Primavera."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      text="Vieni a trovarci o chiamaci per le tue ordinazioni: 342 744 8081. Ti aspettiamo!"
      buttons={[
        {
          text: "Chiama ora",
          href: "tel:3427448081",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Piadineria Primavera"
      columns={[
        {
          title: "Info",
          items: [
            {
              label: "Menu",
              href: "#products",
            },
            {
              label: "Chi Siamo",
              href: "#about",
            },
          ],
        },
        {
          title: "Contatti",
          items: [
            {
              label: "342 744 8081",
              href: "tel:3427448081",
            },
            {
              label: "Piazzetta Dossi, Viserba",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
