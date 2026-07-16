import Image from "next/image";
import {
  ArrowRight,
  Bed,
  Calendar,
  Check,
  DollarSign,
  Home as HomeIcon,
  MapPin,
  Ruler,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Header from "@/components/Header";
import LeadForm from "@/components/LeadForm";
import StickyCTA from "@/components/StickyCTA";
import FAQAccordion from "@/components/FAQAccordion";
import { images, interiorGallery } from "@/lib/images";
import { getSiteUrl } from "@/lib/site";

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: "Westfield by Great Gulf",
    description:
      "Master-planned Brampton community offering 38' single detached homes with family-sized floorplans.",
    image: images.hero,
    url: getSiteUrl("/"),
    offers: {
      "@type": "Offer",
      priceCurrency: "CAD",
      price: "1254990",
      availability: "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brampton",
      addressRegion: "ON",
      addressCountry: "CA",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the starting price for Westfield by Great Gulf?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pricing for the 38' detached homes at Westfield starts from $1,254,990*.",
        },
      },
      {
        "@type": "Question",
        name: "How large are the 38' detached homes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The homes range from approximately 2,387 to 3,200 sq. ft., providing ample space for growing families and multi-generational living.",
        },
      },
    ],
  };

  return (
    <main className="flex flex-col min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <StickyCTA />
      <Header />

      {/* Hero */}
      <section id="register-hero" className="relative min-h-screen flex flex-col overflow-hidden pt-[72px]">
        <div className="absolute inset-0 z-0">
          <Image
            src={images.hero}
            alt="Westfield by Great Gulf hero rendering of new detached homes in Brampton"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            quality={90}
          />
          {/* Natural dark gradient for text readability, no plum tint */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
        </div>

        <div className="relative z-10 flex-1 flex items-center py-12 md:py-20">
          <div className="container mx-auto px-4 md:px-8 w-full">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: Headline & stats */}
              <div className="lg:col-span-7 xl:col-span-7 hero-animate">
                <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 backdrop-blur-md rounded-full px-4 py-1.5 mb-6">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    New Release · Brampton
                  </span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-white leading-[1.08] mb-5 drop-shadow-md">
                  Westfield by{" "}
                  <span className="italic font-light">Great Gulf</span>
                </h1>

                <p className="text-lg md:text-xl text-white/90 max-w-xl mb-8 leading-relaxed hero-animate hero-animate-delay-1 drop-shadow">
                  Spacious 38&apos; detached homes in a master-planned, family-friendly
                  community — built for growing families.
                </p>

                <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-sm px-6 py-4 mb-8 hero-animate hero-animate-delay-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/80 mb-1">Starting From</p>
                  <p className="font-serif text-3xl md:text-4xl text-white drop-shadow-sm">$1,254,990*</p>
                </div>

                <div className="flex flex-wrap gap-3 mb-8 hero-animate hero-animate-delay-2">
                  <HeroBadge icon={<HomeIcon className="w-4 h-4" />} text="38' Detached" />
                  <HeroBadge icon={<Ruler className="w-4 h-4" />} text="Up to 3,200 Sq. Ft." />
                  <HeroBadge icon={<Bed className="w-4 h-4" />} text="Up to 6 Beds" />
                </div>

                <div className="hidden lg:grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-white/90 hero-animate hero-animate-delay-3 drop-shadow-sm">
                  {[
                    "$120,000 total deposit structure",
                    "Finished basement options available",
                    "Enhanced HST rebate of $106,000*",
                    "Priority appointment booking",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-white shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Form */}
              <div className="lg:col-span-5 xl:col-span-5 w-full max-w-md mx-auto lg:max-w-none hero-animate hero-animate-delay-2">
                <div className="relative">
                  <div className="absolute -inset-4 bg-black/20 rounded-2xl blur-xl" />
                  <LeadForm location="hero" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom trust strip */}
        <div className="relative z-10 border-t border-white/20 bg-black/40 backdrop-blur-md">
          <div className="container mx-auto px-4 md:px-8 py-4">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-white/90 text-center">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-white" />
                Limited 38&apos; detached release
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-white" />
                From $1,254,990*
              </span>
              <span className="hidden sm:flex items-center gap-2">
                <Check className="w-4 h-4 text-white" />
                $120,000 deposit structure
              </span>
              <span className="hidden md:flex items-center gap-2">
                <Check className="w-4 h-4 text-white" />
                Built by Great Gulf
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <p className="section-label mb-4">The Community</p>
              <h2 className="font-serif text-3xl md:text-5xl text-primary mb-6 leading-tight">
                New Detached Homes in Brampton
              </h2>
              <div className="decorative-line mb-8" />
              <p className="text-stone leading-relaxed mb-5">
                <strong className="text-foreground">Westfield by Great Gulf</strong> is a
                master-planned Brampton community offering spacious 38&apos; single detached homes
                with family-focused layouts, modern features, and access to future community
                amenities.
              </p>
              <p className="text-stone leading-relaxed">
                These Brampton pre-construction homes are perfectly situated near future schools,
                parks, open spaces, commercial conveniences, the future Embleton Community Centre,
                and natural heritage areas.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={images.frontElevation}
                  alt="Westfield by Great Gulf front elevation of 38 foot detached home"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-4 border border-white/40 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-primary text-white" id="highlights">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <p className="section-label text-accent-light mb-4">Why Westfield</p>
            <h2 className="font-serif text-3xl md:text-4xl">Project Highlights</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            <HighlightItem icon={<HomeIcon className="w-6 h-6" />} title="38' Detached" desc="Single-family living" />
            <HighlightItem icon={<Ruler className="w-6 h-6" />} title="Up to 3,200 Sq. Ft." desc="Generous floorplans" />
            <HighlightItem icon={<Bed className="w-6 h-6" />} title="4 to 6 Bedrooms" desc="Loft & multi-gen layouts" />
            <HighlightItem icon={<DollarSign className="w-6 h-6" />} title="From $1,254,990*" desc="Premium Brampton value" />
            <HighlightItem icon={<Calendar className="w-6 h-6" />} title="$120K Deposit" desc="Flexible structure" />
            <HighlightItem icon={<MapPin className="w-6 h-6" />} title="Amenities" desc="Schools, parks & more" />
            <HighlightItem icon={<ShieldCheck className="w-6 h-6" />} title="Heritage Areas" desc="Natural surroundings" />
            <HighlightItem icon={<Sparkles className="w-6 h-6" />} title="Great Gulf" desc="Award-winning builder" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 md:py-28" id="pricing">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-14">
            <p className="section-label mb-4">Collections</p>
            <h2 className="font-serif text-3xl md:text-5xl text-primary mb-4">Pricing & Availability</h2>
            <p className="text-stone">38&apos; Single Detached Homes Collection</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
            <PriceCard model="The Ellington" size="2,387–2,402 sq. ft." price="$1,254,990" featured />
            <PriceCard model="The Hartwell" size="2,590 sq. ft." price="$1,284,990" />
            <PriceCard model="The Dover" size="2,830 sq. ft." price="$1,334,990" />
            <PriceCard model="The Devon" size="3,005 sq. ft." price="$1,359,990" />
            <PriceCard model="The Ashfield" size="2,875–2,985 sq. ft." price="$1,379,990" />
            <PriceCard model="The Callington" size="3,085 sq. ft." price="$1,374,990" />
            <PriceCard model="The Enfield" size="3,155–3,200 sq. ft." price="$1,391,990" />
          </div>

          <p className="text-xs text-stone mb-8 max-w-3xl">
            *Prices, incentives, availability, rebates, and lot premiums are subject to change
            without notice. Buyer to verify all details with sales representative.
          </p>

          <a
            href="#register"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-white font-semibold py-4 px-8 rounded-sm transition-colors"
          >
            Get Updated Price List
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Deposit */}
      <section className="py-20 bg-muted border-y border-border">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <p className="section-label mb-4">Payment Plan</p>
          <h2 className="font-serif text-3xl md:text-4xl text-primary mb-12">
            Flexible Deposit Structure
          </h2>

          <div className="relative max-w-4xl mx-auto mb-12">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-border" />
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                { amount: "$24,000", time: "With Offer" },
                { amount: "$24,000", time: "In 30 Days" },
                { amount: "$24,000", time: "In 60 Days" },
                { amount: "$24,000", time: "In 90 Days" },
                { amount: "$24,000", time: "In 180 Days" },
              ].map((step) => (
                <div key={step.time} className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm mb-3 relative z-10">
                    $24k
                  </div>
                  <span className="font-semibold text-primary">{step.amount}</span>
                  <span className="text-sm text-stone">{step.time}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="font-serif text-2xl text-primary mb-8">Total Deposit: $120,000</p>

          <a
            href="#register"
            className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold py-3 px-8 rounded-sm transition-colors"
          >
            Check Available Lots
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Floorplans */}
      <section className="py-20 md:py-28" id="floorplans">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="section-label mb-4">Layouts</p>
              <h2 className="font-serif text-3xl md:text-5xl text-primary">Featured Floorplans</h2>
            </div>
            <p className="text-stone max-w-md">
              Thoughtfully designed layouts for modern family living.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FloorplanCard
              title="The Dover"
              specs="4 Bedroom + Loft | 2,830 sq. ft."
              desc="Great room, dining room, den, second-floor laundry, loft, unfinished basement."
            />
            <FloorplanCard
              title="The Devon"
              specs="4 Bedroom + Loft | 3,005 sq. ft."
              desc="Spacious family layout with den, loft, multiple bathrooms, and large primary bedroom."
            />
            <FloorplanCard
              title="The Callington"
              specs="4 Bedroom + Loft | 3,085 sq. ft."
              desc="Large family room, dining room, den, loft, second-floor laundry, generous bedrooms."
            />
            <FloorplanCard
              title="The Ashfield"
              specs="5 Bedroom | 2,875–2,985 sq. ft."
              desc="Ideal for large families, includes living room, family room, dining room, and five-bedroom second floor."
            />
            <FloorplanCard
              title="The Enfield"
              specs="6 Bedroom | 3,155–3,200 sq. ft."
              desc="Best for larger families or multi-generational living with expansive space."
            />
          </div>
        </div>
      </section>

      {/* Basement */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <p className="section-label text-accent-light mb-4">Upgrade Options</p>
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                Select Finished Basement Options
              </h2>
              <p className="text-white/70 mb-8">
                Some 38&apos; detached homes may include finished basement packages featuring:
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "Finished basement area",
                  "3-piece bathroom",
                  "5th bedroom",
                  "Larger basement windows",
                  "Side door entry (as grade permits)",
                  "Full under-slab insulation (as per model/elevation)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/80">
                    <Check className="w-4 h-4 text-accent-light shrink-0 mt-1" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#register"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-white font-semibold py-3 px-6 rounded-sm transition-colors"
              >
                Ask About Finished Basement Homes
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-xl mb-6">Available Finished Basement Models</h3>
              <BasementCard
                model="Ashfield"
                size="2,875–2,985 sq. ft. + 1,140 sq. ft. finished"
                price="from $1,438,990"
              />
              <BasementCard
                model="Bristol"
                size="3,190–3,210 sq. ft. + 1,025 sq. ft. finished"
                price="from $1,458,990"
              />
              <BasementCard
                model="Hemsworth"
                size="3,685–3,695 sq. ft. + 1,155 sq. ft. finished"
                price="from $1,552,990"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-20 md:py-28" id="community">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="section-label mb-4">Location</p>
            <h2 className="font-serif text-3xl md:text-5xl text-primary mb-6">
              The Brampton Master-Planned Community
            </h2>
            <p className="text-stone leading-relaxed">
              Westfield is perfectly positioned in a growing Brampton master-planned community
              designed for family life. The neighbourhood is planned to include a future public
              secondary school, proposed school and residential blocks, and the future Embleton
              Community Centre.
            </p>
          </div>

          <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden mb-10">
            <Image
              src={images.cornerLot}
              alt="Westfield by Great Gulf corner lot community rendering in Brampton"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
              loading="lazy"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <InfoCard
              icon={<MapPin className="w-5 h-5 text-accent" />}
              title="Connectivity"
              text="Located near major roads such as Mississauga Road, Heritage Road, Financial Drive, Embleton Road, and Rivermont Road for convenient commuting."
            />
            <InfoCard
              icon={<ShieldCheck className="w-5 h-5 text-accent" />}
              title="Nature & Lifestyle"
              text="Surrounded by parks, open spaces, a natural heritage system, and future commercial conveniences right in your neighbourhood."
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28 bg-muted border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Quality</p>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
              Premium Features & Finishes
            </h2>
            <p className="text-stone">
              Every home at Westfield is built with Great Gulf&apos;s commitment to quality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            <FeatureGroup title="Exterior">
              <FeatureItem text="Brick construction (as per model/elevation)" />
              <FeatureItem text="Architectural stone/stucco/siding details" />
              <FeatureItem text="Triple-glazed PVC low-E windows" />
              <FeatureItem text="Insulated garage doors with glazed inserts" />
              <FeatureItem text="Sodded yards & precast concrete walkway" />
            </FeatureGroup>
            <FeatureGroup title="Interior">
              <FeatureItem text="Approx. 9 ft. main floor ceilings" />
              <FeatureItem text="Finished oak stairs & metal pickets" />
              <FeatureItem text="Zero-VOC paint" />
              <FeatureItem text="Smooth ceilings in kitchen, baths, laundry" />
              <FeatureItem text="Hardwood flooring in main/second floor areas" />
            </FeatureGroup>
            <FeatureGroup title="Kitchen & Baths">
              <FeatureItem text="Choice of finished kitchen cabinets" />
              <FeatureItem text="Approx. 2 cm quartz countertops" />
              <FeatureItem text="Double stainless steel undermount sink" />
              <FeatureItem text="Primary ensuite with soaker/free-standing tub" />
              <FeatureItem text="Framed glass shower enclosure & tiled walls" />
            </FeatureGroup>
            <FeatureGroup title="Future-Ready">
              <FeatureItem text="200 amp electrical service" />
              <FeatureItem text="Rough-in conduit for future EV charger" />
              <FeatureItem text="Rough-in conduit for future solar energy" />
              <FeatureItem text="HRV system & High-efficiency furnace" />
              <FeatureItem text="Third-party tested and inspected homes" />
            </FeatureGroup>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {interiorGallery.map((item) => (
              <div key={item.src} className="relative aspect-[4/3] overflow-hidden group">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 50vw, 25vw"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Buy */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Investment</p>
            <h2 className="font-serif text-3xl md:text-4xl text-primary">Why Buy at Westfield?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
            {[
              "Built by Great Gulf, a recognized and trusted builder",
              "Detached home ownership in Brampton",
              "Multiple family-sized floorplans to choose from",
              "Up to 6-bedroom options for large families",
              "Strong master-planned community setting",
              "Future schools, parks, commercial uses, and community centre nearby",
              "Spacious 38' lot detached collection",
              "Modern features and premium finishes included",
              "Finished basement options available on select models",
              "Long-term family and investment appeal",
            ].map((text) => (
              <div key={text} className="flex items-start gap-3 py-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2.5" />
                <span className="text-stone">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Register */}
      <section className="py-20 md:py-28 bg-primary" id="register">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="text-white">
              <p className="section-label text-accent-light mb-4">Buyer Package</p>
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                Get the Full Westfield Buyer Package
              </h2>
              <p className="text-white/70 mb-8">
                Register today to receive complete details for this limited release.
              </p>
              <ul className="space-y-3">
                {[
                  "Updated price list",
                  "Detailed floorplans",
                  "Community site plan",
                  "Deposit structure details",
                  "Available lots",
                  "Incentives & rebates (if applicable)",
                  "Priority appointment booking",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/80">
                    <Check className="w-4 h-4 text-accent-light shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <LeadForm location="footer" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Questions</p>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-stone">Everything you need to know about Westfield by Great Gulf.</p>
          </div>
          <FAQAccordion />
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 text-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src={images.hero} alt="" fill className="object-cover" sizes="100vw" loading="lazy" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-4 max-w-2xl relative z-10">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
            Secure Details for Westfield by Great Gulf
          </h2>
          <p className="text-white/70 mb-10 leading-relaxed">
            Get the latest pricing, floorplans, available lots, deposit structure, and appointment
            options for this limited release of 38&apos; detached homes in Brampton.
          </p>
          <a
            href="#register"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-white font-semibold py-4 px-10 rounded-sm transition-colors"
          >
            Get Westfield Details
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-stone py-12 text-sm">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <p className="mb-6 leading-relaxed text-white/50">
            Prices, promotions, incentives, rebates, availability, floorplans, lot premiums, deposit
            structure, dimensions, specifications, and features are subject to change without notice.
            Renderings and illustrations are artist&apos;s concept. E. & O.E. Buyer must verify all
            details with sales representative. We are an independent real estate agency. We are not the builder and do not represent them. This landing page is for marketing purposes only.
          </p>
          <p className="text-white/30">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function HeroBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/20 border border-white/30 backdrop-blur-md rounded-full px-4 py-2 text-sm text-white">
      <span className="text-white">{icon}</span>
      {text}
    </div>
  );
}

function HighlightItem({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-primary p-6 md:p-8 text-center hover:bg-primary-light transition-colors">
      <div className="inline-flex items-center justify-center w-12 h-12 text-accent-light mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-white mb-1">{title}</h3>
      <p className="text-sm text-white/60">{desc}</p>
    </div>
  );
}

function PriceCard({
  model,
  size,
  price,
  featured,
}: {
  model: string;
  size: string;
  price: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`p-6 border rounded-sm transition-colors hover:border-accent ${
        featured ? "border-accent bg-white shadow-sm" : "border-border bg-white"
      }`}
    >
      <h3 className="font-serif text-lg text-primary mb-1">{model}</h3>
      <p className="text-xs text-stone mb-4">{size}</p>
      <p className="text-xl font-semibold text-accent">{price}</p>
    </div>
  );
}

function FloorplanCard({
  title,
  specs,
  desc,
}: {
  title: string;
  specs: string;
  desc: string;
}) {
  return (
    <div className="border border-border bg-white rounded-sm overflow-hidden flex flex-col h-full hover:border-primary/30 transition-colors">
      <div className="p-6 border-b border-border bg-muted/50">
        <p className="section-label text-xs mb-2">Floorplan</p>
        <h3 className="font-serif text-2xl text-primary mb-1">{title}</h3>
        <p className="text-sm text-accent font-medium">{specs}</p>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-stone text-sm mb-6 flex-grow">{desc}</p>
        <a
          href="#register"
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors"
        >
          Request This Floorplan
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function BasementCard({
  model,
  size,
  price,
}: {
  model: string;
  size: string;
  price: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5 bg-white/10 border border-white/10 rounded-sm">
      <div>
        <h4 className="font-semibold text-white">{model}</h4>
        <p className="text-sm text-white/60">{size}</p>
      </div>
      <p className="font-semibold text-accent-light whitespace-nowrap">{price}</p>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="p-8 border border-border bg-white rounded-sm">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="font-serif text-xl text-primary">{title}</h3>
      </div>
      <p className="text-stone text-sm leading-relaxed">{text}</p>
    </div>
  );
}

function FeatureGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white p-6 border border-border rounded-sm">
      <h3 className="font-serif text-lg text-primary mb-4 pb-3 border-b border-border">{title}</h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 text-sm text-stone">
      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
      {text}
    </li>
  );
}
