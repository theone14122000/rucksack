break this fileimport React from "react";
import Link from "next/link";
import { ArrowRight, Mountain, Train, Compass, Star, MapPin, MessageSquare } from "lucide-react";
import { Reveal, Parallax } from "@/components/ui/Reveal";
import { HeroSection } from "@/components/hero/HeroSection";
import { StatsBar } from "@/components/ui/StatsBar";
import { Carousel } from "@/components/ui/Carousel";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { PackageCard } from "@/components/cards/PackageCard";
import { TrekCard } from "@/components/cards/TrekCard";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { FAQSection } from "@/components/sections/FAQSection";
import { ClientMoments } from "@/components/sections/ClientMoments";
import { HomeActivities } from "@/components/sections/HomeActivities";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CommunityCTA } from "@/components/sections/CommunityCTA";
import { InternationalCarousel } from "@/components/sections/InternationalCarousel";
import { getDestinations, getPackages, getTreks, getExperiences, getTestimonials, getFAQs, getServices, getContentMap, getGalleryItems, getSiteSettings } from "@/lib/cms/store";
import { waHref } from "@/lib/contact-links";

export const revalidate = 0;

export default async function HomePage() {
  const [destinations, featuredPackages, featuredTreks, experiences, testimonials, faqs, services, content, galleryItems, settings] = await Promise.all([
    getDestinations(),
    getPackages({ featured: true }),
    getTreks({ featured: true }),
    getExperiences(),
    getTestimonials(),
    getFAQs(),
    getServices(),
    getContentMap(),
    getGalleryItems({ featured: true }),
    getSiteSettings(),
  ]);

  const text = (key: string, fallback: string) => (content[key] ?? fallback);
  const momentImages = galleryItems.length > 0 ? galleryItems.map((g) => g.src) : undefined;

  const domesticDestinations = destinations.filter((d) => d.isDomestic);
  const internationalDestinations = destinations.filter((d) => !d.isDomestic);

  // Fallback showcase keeps the auto-toggle image carousel alive when no
  // international CMS destinations exist. Slides link to the custom flow.
  interface IntlShowcaseItem {
    id: string;
    slug: string;
    name: string;
    href?: string;
  }
  const intlShowcase: IntlShowcaseItem[] =
    internationalDestinations.length > 0
      ? internationalDestinations
      : [
          { id: "showcase-bali", slug: "bali", name: "Bali", href: "/custom-destination" },
          { id: "showcase-dubai", slug: "dubai", name: "Dubai", href: "/custom-destination" },
          { id: "showcase-thailand", slug: "thailand", name: "Thailand", href: "/custom-destination" },
        ];

  const editorialImageMap: Record<string, string> = {
    "himachal-pradesh": "/images/editorial/philosophy.jpg",
    "kashmir": "/images/editorial/international.jpg",
    "leh-ladakh": "/images/destinations/leh-ladakh.jpg",
    "kinnaur": "/images/destinations/kinnaur.jpg",
    "uttarakhand": "/images/destinations/uttarakhand.jpg",
    "north-east": "/images/destinations/north-east.jpg",
    "andaman": "/images/destinations/andaman.jpg",
    "bali": "/images/destinations/bali.jpg",
    "dubai": "/images/destinations/dubai.jpg",
    "nepal": "/images/destinations/nepal.jpg",
    "singapore": "/images/destinations/singapore.jpg",
    "thailand": "/images/destinations/thailand.jpg",
  };

  return (
    <div>
      {/* 1. HERO - Auto-Toggle Image Carousel */}
      <HeroSection
        eyebrow={text("home.hero.eyebrow", "Kasumpti, Shimla \u2022 Since 2018")}
        line1={text("home.hero.line1", "Discover the")}
        line2={text("home.hero.line2", "Himalayas")}
        line3={text("home.hero.line3", "Like Never Before")}
        subtitle={text(
          "home.hero.subtitle",
          "Curated Himalayan journeys, high altitude trekking expeditions, custom domestic & international tour packages, and trusted cab services \u2014 all from our mountain headquarters in Shimla."
        )}
      />

      {/* 2. STATS BAR - Single Strip */}
      <StatsBar />

      {/* 3. EDITORIAL INTRO - Light, Spacious */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center">
            <Reveal className="space-y-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise flex items-center gap-2">
                <div className="w-8 h-px bg-brand-turquoise" /> {text("home.philosophy.eyebrow", "Our Philosophy")}
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-dark tracking-tight leading-[1.05]">
                {text("home.philosophy.titleA", "Travel Should Be")}{" "}
                <span className="font-hand text-shimmer text-[1.1em]">{text("home.philosophy.titleB", "Deliberate")}</span>
              </h2>
              <p className="text-base sm:text-lg text-brand-dark/60 leading-relaxed max-w-lg">
                {text(
                  "home.philosophy.body",
                  "From the first conversation to the last mile of your journey, we handle every detail. Curated itineraries, verified accommodations, experienced guides, and round-the-hour support \u2014 all from our mountain headquarters in Shimla."
                )}
              </p>
            </Reveal>
            <Reveal delay={0.15} className="relative">
              <Parallax speed={36} className="aspect-[4/5] rounded-card-2xl shadow-luxury group">
                <img src="/images/editorial/philosophy.jpg" alt="Himalayan landscape" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" loading="lazy" />
              </Parallax>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-card-xl p-5 shadow-luxury border border-brand-turquoise/5">
                <p className="font-hand text-2xl text-brand-turquoise">&ldquo;Mountains are calling&rdquo;</p>
                <p className="text-[10px] text-brand-taupe mt-1">— Every adventurer ever</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. FEATURED DESTINATIONS - Domestic Carousel */}
      <section className="py-16 lg:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" /> Explore India
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-brand-dark tracking-tight">
                Domestic <span className="font-hand text-shimmer text-[1.1em]">Destinations</span>
              </h2>
            </div>
            <Link href="/destinations?region=domestic" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-turquoise hover:text-brand-turquoise-light transition-colors">
              View All ({domesticDestinations.length}) <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
        <Carousel itemClassName="w-[320px] sm:w-[360px] lg:w-[400px]">
          {domesticDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </Carousel>
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <Link href="/custom-destination" className="group bg-white rounded-card-2xl overflow-hidden border border-brand-turquoise/5 hover:border-brand-turquoise/12 hover:shadow-luxury-hover transition-all duration-500 flex flex-col sm:flex-row">
            <div className="relative overflow-hidden sm:w-72 shrink-0 aspect-[16/10] sm:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/editorial/international.jpg"
                alt="Custom destination"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-brand-dark/10 to-transparent" />
              <div className="absolute top-3 left-3 z-20">
                <span className="text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 bg-white/95 text-brand-dark rounded-full shadow-soft backdrop-blur-sm">
                  You Choose
                </span>
              </div>
            </div>
            <div className="p-5 sm:p-6 flex-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-turquoise flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />Can&apos;t find your destination?
              </span>
              <h3 className="font-editorial text-2xl font-bold text-brand-dark tracking-tight group-hover:text-brand-turquoise transition-colors mt-2">Custom Destination</h3>
              <p className="text-xs sm:text-sm text-brand-dark/55 line-clamp-2 leading-relaxed mt-2">Name any place in India or worldwide — regions, dates, travellers, stays, cabs, and mountain experiences included.</p>
              <div className="pt-3 mt-3 border-t border-brand-turquoise/5 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] text-brand-taupe bg-brand-cream px-2.5 py-1 rounded-full">Any region</span>
                <span className="text-[10px] text-brand-taupe bg-brand-cream px-2.5 py-1 rounded-full">Any dates</span>
                <span className="text-[10px] text-brand-taupe bg-brand-cream px-2.5 py-1 rounded-full">Your pace</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-turquoise ml-auto">
                  Request Custom Destination <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* 4. INTERNATIONAL ESCAPES - Auto-Toggle Carousel + Links */}
      <section className="py-16 lg:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            {/* Auto-Toggle Image Carousel */}
            <div className="relative order-2 lg:order-1">
              <InternationalCarousel destinations={intlShowcase} />
            </div>

            {/* Text + Links */}
            <Reveal className="space-y-6 order-1 lg:order-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold flex items-center gap-2">
                <div className="w-8 h-px bg-brand-gold" /> International Escapes
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-brand-dark tracking-tight leading-[1.05]">
                Beyond the{" "}
                <span className="font-hand text-shimmer text-[1.1em]">Borders</span>
              </h2>
              <p className="text-base text-brand-dark/60 leading-relaxed">
                Boutique international getaways featuring private villas, secluded island shores, and desert luxury with complete visa and concierge support.
              </p>
              <div className="space-y-3">
                {intlShowcase.slice(0, 4).map((dest) => (
                  <Link key={dest.id} href={dest.href ?? `/destinations/${dest.slug}`} className="flex items-center justify-between p-4 rounded-card-lg hover:bg-brand-turquoise-50 transition-all group border border-transparent hover:border-brand-turquoise/10">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-brand-turquoise" />
                      <span className="text-sm font-semibold text-brand-dark group-hover:text-brand-turquoise transition-colors">{dest.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-taupe group-hover:text-brand-turquoise group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
              {internationalDestinations.length > 0 ? (
                <Link href="/destinations?region=international" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-turquoise hover:text-brand-turquoise-light transition-colors pt-2">
                  Explore All Global <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link href="/custom-destination" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-turquoise hover:text-brand-turquoise-light transition-colors pt-2">
                  Plan an International Getaway <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. FEATURED ADVENTURES - Carousel */}
      <section className="py-16 lg:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold flex items-center gap-2">
                <Compass className="w-3.5 h-3.5" /> Handcrafted Itineraries
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-brand-dark tracking-tight">
                Featured <span className="font-hand text-shimmer text-[1.1em]">Adventures</span>
              </h2>
            </div>
            <Link href="/packages" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-turquoise hover:text-brand-turquoise-light transition-colors">
              Browse All <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
        <Carousel itemClassName="w-[320px] sm:w-[380px] lg:w-[420px]">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </Carousel>
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <Link href="/custom-package" className="group bg-white rounded-card-2xl border border-brand-turquoise/10 hover:border-brand-turquoise/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-luxury transition-all duration-500">
            <div className="flex items-center gap-4 flex-1">
              <span className="text-3xl shrink-0">🧳</span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
                  Can&apos;t find your perfect journey?
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-brand-dark tracking-tight group-hover:text-brand-turquoise transition-colors">
                  Custom Package
                </h3>
                <p className="text-xs sm:text-sm text-brand-dark/55 leading-relaxed mt-1">
                  Choose your regions, duration, travellers, stays, cabs, and mountain experiences — we craft the rest.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-turquoise shrink-0">
              Build Custom Package <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </Reveal>
      </section>

      {/* 5b. ACTIVITIES - Adventure Levels */}
      <HomeActivities />

      {/* 6. TREKS - Light Section with Timeline Feel */}
      <section className="py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-14 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise flex items-center justify-center gap-2">
              <Mountain className="w-3.5 h-3.5" /> {text("home.treks.eyebrow", "High Himalayan Ascents")}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-brand-dark tracking-tight">
              {text("home.treks.titleA", "Into the")} <span className="font-hand text-shimmer text-[1.1em]">{text("home.treks.titleB", "Mountains")}</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-dark/60 leading-relaxed">
              {text("home.treks.description", "Curated Himalayan trekking experiences for explorers seeking something beyond conventional travel.")}
            </p>
          </Reveal>
        </div>
        <Carousel itemClassName="w-[300px] sm:w-[340px] lg:w-[380px]">
          {featuredTreks.map((trek) => (
            <TrekCard key={trek.id} trek={trek} />
          ))}
        </Carousel>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center">
          <Button variant="outline" size="lg" href="/treks">
            Explore All Trek Routes &rarr;
          </Button>
        </div>
      </section>

      {/* 7. SERVICES - Interactive List */}
      <section className="py-16 lg:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
              {text("home.services.eyebrow", "Reliable Ground Logistics")}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-brand-dark tracking-tight">
              {text("home.services.titleA", "Specialized Transport &")}{" "}
              <span className="font-hand text-shimmer text-[1.1em]">{text("home.services.titleB", "Pilgrimage")}</span>{" "}
              {text("home.services.titleC", "Desk")}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            {services.map((service, idx) => (
              <Link key={service.href} href={service.href} className="group bg-white rounded-card-xl p-5 sm:p-7 hover:shadow-luxury transition-all duration-500 hover:-translate-y-1 border border-brand-turquoise/5 hover:border-brand-turquoise/15 relative overflow-hidden">
                <div className="absolute top-5 right-5 text-[80px] font-editorial font-bold text-brand-turquoise/[0.03] leading-none select-none pointer-events-none">0{idx + 1}</div>
                <span className="text-3xl mb-4 block">{service.icon}</span>
                <h3 className="font-editorial text-xl font-bold text-brand-dark group-hover:text-brand-turquoise transition-colors mb-2">{service.title}</h3>
                <p className="text-sm text-brand-dark/60 leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-xs text-brand-taupe flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-turquoise mt-1.5 shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-turquoise group-hover:gap-2.5 transition-all">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
          <Reveal className="mt-10 sm:mt-14 text-center space-y-4">
            <p className="text-sm text-brand-dark/60 max-w-xl mx-auto">
              {text("home.services.note", "Need cabs, pilgrimage support, or something entirely bespoke? Talk directly to our Shimla travel desk.")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button variant="primary" size="lg" href="/custom-package">
                Request a Custom Trip
              </Button>
              <a
                href={waHref(settings.whatsapp, "Hello Rucksack Adventures! I need help with transport and travel planning.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-300 btn-premium bg-white text-brand-dark border border-brand-turquoise/15 hover:border-brand-turquoise/30 hover:bg-brand-turquoise-50 shadow-soft py-4 px-8"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" /> Talk to Our Travel Team
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. TESTIMONIALS - Carousel */}
      <section className="py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-14 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold flex items-center justify-center gap-2">
              <Star className="w-3.5 h-3.5" /> {text("home.testimonials.eyebrow", "Guest Reflections")}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-brand-dark tracking-tight">
              {text("home.testimonials.titleA", "Words From Our")}{" "}
              <span className="font-hand text-shimmer text-[1.1em]">{text("home.testimonials.titleB", "Travelers")}</span>
            </h2>
          </Reveal>
        </div>
        <Carousel itemClassName="w-[320px] sm:w-[380px] lg:w-[420px]">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </Carousel>
      </section>

      {/* 8b. CLIENT MOMENTS - Auto-Playing Gallery */}
      <ClientMoments images={momentImages} />

      {/* 8c. WHY CHOOSE US */}
      <section className="py-16 lg:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <WhyChooseUs />
        </div>
      </section>

      {/* 8d. COMMUNITY */}
      <section className="py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CommunityCTA />
        </div>
      </section>

      {/* 9. FAQ - Dynamic Section */}
      {faqs.length > 0 && (
        <section className="py-16 lg:py-28 bg-brand-cream">
          <FAQSection faqs={faqs} />
        </section>
      )}

      {/* 10. ENQUIRY - Clean, Light */}
      <section className="py-16 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">{text("home.enquiry.eyebrow", "Direct Himalayan Concierge")}</span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-brand-dark">
              {text("home.enquiry.titleA", "Begin Your Travel")}{" "}
              <span className="font-hand text-shimmer text-[1.1em]">{text("home.enquiry.titleB", "Story")}</span>
            </h2>
            <p className="text-xs sm:text-sm text-brand-taupe max-w-md mx-auto">{text("home.enquiry.note", "Share your travel aspirations. Our planners in Kasumpti, Shimla craft each journey individually.")}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bg-brand-cream border border-brand-turquoise/5 p-6 sm:p-10 rounded-card-2xl shadow-luxury">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
