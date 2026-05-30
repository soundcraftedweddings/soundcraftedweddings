import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarHeart,
  CheckCircle2,
  ChevronDown,
  Clock,
  Camera,
  HeartHandshake,
  ListMusic,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic2,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Volume2,
  X,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Estimate", href: "#estimate" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const experienceItems = [
  { label: "Why Soundcrafted", href: "#why-soundcrafted" },
  { label: "Our Process", href: "#process" },
];

const contactInfo = {
  email: "soundcraftedweddings@gmail.com",
  emailHref: "mailto:soundcraftedweddings@gmail.com",
  phone: "(850) 325-0734",
  phoneHref: "tel:+18503250734",
  instagram: "@soundcrafted.weddings",
  instagramUrl: "https://instagram.com/soundcrafted.weddings",
};

const heroImage = "/images/hero.jpg";

const whyCards = [
  {
    title: "Personalized From Start to Finish",
    copy: "No cookie-cutter playlists or generic DJ sets. Every wedding is thoughtfully built around your style, your guests, and the atmosphere you want to create.",
    icon: ListMusic,
  },
  {
    title: "Effortless Planning",
    copy: "From your first consultation to your final dance, Soundcrafted is built around a simple, collaborative wedding DJ planning experience that keeps things organized and stress-free.",
    icon: HeartHandshake,
  },
  {
    title: "Professional, Thoughtful Execution",
    copy: "Professionally prepared and carefully tailored, every wedding is approached with attention to detail - with the flexibility to adapt in real time and keep the energy exactly where it should be.",
    icon: ShieldCheck,
  },
];

const trustCards = [
  { title: "5+ Years of Professional DJ Experience", icon: Clock },
  { title: "Professional Equipment", icon: Volume2 },
  { title: "Tallahassee-Based", icon: MapPin },
  { title: "Prepared for the Unexpected", icon: CheckCircle2 },
  { title: "Professional Announcements - Never Cheesy or Overdone", icon: Mic2 },
];

const steps = [
  {
    title: "Book Your Consultation",
    copy: "Tell us a little about your wedding and schedule a quick consultation to begin shaping the music, flow, and overall feel of your day.",
  },
  {
    title: "Wedding Music Design Consultation",
    copy: "We'll walk through your wedding section by section to understand the energy, genres, and moments you want - from cocktail hour to dance floor.",
  },
  {
    title: "Playlist Preview & Refinement",
    copy: "Receive curated sample playlists for each part of your wedding and refine the feel together until everything feels just right.",
  },
  {
    title: "Wedding Day",
    copy: "Relax and enjoy the moment. Soundcrafted arrives prepared, professional, and ready to create a seamless experience tailored to your vision.",
  },
];

const priceMap = {
  3: 650,
  4: 770,
  5: 890,
  6: 1000,
  7: 1110,
  8: 1210,
  9: 1310,
  10: 1400,
};

const galleryImages = [
  {
    src: "/images/gallery-couple.jpg",
    alt: "Couple laughing together after their wedding ceremony",
    label: "Couple Moments",
  },
  {
    src: "/images/gallery-portrait.jpg",
    alt: "Wedding couple walking through a garden",
    label: "Portrait Energy",
  },
  {
    src: "/images/gallery-reception.jpg",
    alt: "Wedding reception table with warm candles",
    label: "Reception Atmosphere",
  },
  {
    src: "/images/gallery-dancefloor.jpg",
    alt: "Wedding dancefloor during a lively reception",
    label: "Dancefloor Energy",
  },
  {
    src: "/images/gallery-details.jpg",
    alt: "Elegant wedding setup with floral details",
    label: "Thoughtful Details",
  },
  {
    src: "/images/gallery-rings.jpg",
    alt: "Wedding rings and professional detail styling",
    label: "Professional Touches",
  },
];

const testimonials = [
  {
    quote:
      "Orion made the whole night feel like us. The planning was easy, the music felt personal, and our guests stayed on the floor all night.",
    name: "Mackenzie & Nathan",
    role: "Couple testimonial placeholder",
  },
  {
    quote:
      "Soundcrafted was organized, calm, and thoughtful from timeline prep to final song. The announcements were polished and the pacing felt effortless.",
    name: "Planner Name",
    role: "Planner/coordinator testimonial placeholder",
  },
];

const faqs = [
  {
    question: "Can guests request songs?",
    answer:
      "Absolutely. Soundcrafted offers an optional guest request experience through a simple QR code system, allowing guests to submit song requests throughout the night. Requests are reviewed in real time and thoughtfully worked into the evening when they fit the overall energy and vision of your wedding.",
  },
  {
    question: "What is the Wedding Music Design Consultation?",
    answer:
      "Your wedding shouldn't feel generic - and your music shouldn't either. During your consultation, we'll walk through the flow, feeling, and energy of each part of your wedding to shape a DJ experience that feels personal to you.",
  },
  {
    question: "Do you provide sound equipment?",
    answer:
      "Yes. Professional sound equipment can be added for venues that need full reception audio coverage. If your venue already has sound, DJ-only coverage is also available.",
  },
  {
    question: "Do you MC?",
    answer:
      "Yes - when needed. Soundcrafted focuses on clear, professional announcements and coordination without anything over-the-top, cheesy, or distracting.",
  },
  {
    question: "What if we don't know what music we want?",
    answer:
      "That's completely normal - and honestly, one of the biggest reasons couples book Soundcrafted. The consultation process is designed to help turn your ideas, preferences, and overall vibe into something that feels intentional and personal.",
  },
  {
    question: "Can we meet before booking?",
    answer:
      "Absolutely. Consultations can be done in person, over Zoom, or through a guided questionnaire - whatever feels easiest for you.",
  },
  {
    question: "How far in advance should we book?",
    answer:
      "The earlier the better - especially during busy wedding seasons. If your date is available, we'd love to talk through your vision and see if Soundcrafted is the right fit.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Based in Tallahassee, Soundcrafted Weddings serves Tallahassee and surrounding areas. Travel outside the area may be available depending on location.",
  },
];

const formFields = [
  { label: "Couple Names", type: "text", name: "Couple Names" },
  { label: "Email", type: "email", name: "Email" },
  { label: "Phone Number", type: "tel", name: "Phone Number" },
  { label: "Wedding Date", type: "date", name: "Wedding Date" },
  { label: "Venue", type: "text", name: "Venue" },
  {
    label: "Estimated Coverage Time",
    type: "text",
    name: "Estimated Coverage Time",
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function FadeIn({ children, className = "", delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ eyebrow, title, copy, align = "center", tone = "light" }) {
  const isDark = tone === "dark";

  return (
    <FadeIn
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "text-left",
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase text-gold">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-serif text-4xl font-semibold leading-[1.05] md:text-5xl",
          isDark ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-5 text-base leading-8 md:text-lg",
            isDark ? "text-ivory/75" : "text-graphite",
          )}
        >
          {copy}
        </p>
      ) : null}
    </FadeIn>
  );
}

function ButtonLink({ href, children, variant = "primary", icon: Icon }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ivory",
        variant === "primary"
          ? "bg-ink text-ivory shadow-soft hover:bg-gold"
          : "border border-ivory/70 bg-ivory/10 text-ivory backdrop-blur hover:bg-ivory hover:text-ink",
      )}
    >
      {Icon ? <Icon aria-hidden="true" size={18} /> : null}
      {children}
    </a>
  );
}

function GalleryImage({ image, index }) {
  const [failed, setFailed] = useState(false);
  const isTall = index === 0 || index === 3;

  return (
    <FadeIn
      key={image.src}
      delay={index * 0.04}
      className={cn(
        "group relative overflow-hidden rounded-lg bg-linen",
        isTall ? "sm:row-span-2" : "",
      )}
    >
      {failed ? (
        <div
          role="img"
          aria-label={image.alt}
          className={cn(
            "flex h-full min-h-72 w-full items-center justify-center bg-linen",
            isTall ? "sm:min-h-[37rem]" : "",
          )}
        >
          <div className="grid place-items-center gap-3 text-center text-graphite">
            <Camera aria-hidden="true" size={26} className="text-gold" />
            <span className="text-sm font-semibold">{image.label}</span>
          </div>
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          onError={() => setFailed(true)}
          className={cn(
            "h-full min-h-72 w-full object-cover transition duration-500 group-hover:scale-[1.035]",
            isTall ? "sm:min-h-[37rem]" : "",
          )}
        />
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-5">
        <p className="text-sm font-semibold text-ivory">{image.label}</p>
      </div>
    </FadeIn>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [experienceOpen, setExperienceOpen] = useState(false);
  const closeTimer = useRef(null);

  const openExperience = () => {
    window.clearTimeout(closeTimer.current);
    setExperienceOpen(true);
  };

  const closeExperience = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setExperienceOpen(false);
    }, 180);
  };

  return (
    <header className="glass-nav sticky top-0 z-50 border-b border-ink/10">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
      >
        <a href="#home" className="font-serif text-2xl font-semibold text-ink">
          Soundcrafted Weddings
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          <a
            href="#home"
            className="text-sm font-medium text-graphite transition hover:text-gold"
          >
            Home
          </a>
          <div
            className="relative"
            onMouseEnter={openExperience}
            onMouseLeave={closeExperience}
            onFocus={openExperience}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                closeExperience();
              }
            }}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-medium text-graphite transition hover:text-gold focus:outline-none focus:text-gold"
              aria-haspopup="true"
              aria-expanded={experienceOpen}
              onClick={() => setExperienceOpen((value) => !value)}
            >
              Experience
              <ChevronDown
                aria-hidden="true"
                size={15}
                className={cn("transition", experienceOpen ? "rotate-180" : "")}
              />
            </button>
            <AnimatePresence>
              {experienceOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-4"
                >
                  <div className="rounded-lg border border-ink/10 bg-ivory p-2 shadow-soft">
                    {experienceItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setExperienceOpen(false)}
                        className="block rounded-md px-4 py-3 text-sm font-medium text-graphite transition hover:bg-linen hover:text-ink focus:bg-linen focus:text-ink focus:outline-none"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
          {navItems.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-graphite transition hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#consultation"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-ivory transition hover:bg-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ivory"
          >
            Book Consultation
          </a>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-gold hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="border-t border-ink/10 bg-ivory lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:px-6">
              <a
                href="#home"
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-graphite transition hover:bg-linen hover:text-ink"
              >
                Home
              </a>
              <div className="rounded-md px-2 py-2">
                <p className="text-base font-medium text-ink">Experience</p>
                <div className="mt-1 grid gap-1 pl-3">
                  {experienceItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-2 py-2 text-sm font-medium text-graphite transition hover:bg-linen hover:text-ink"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
              {navItems.slice(1).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-3 text-base font-medium text-graphite transition hover:bg-linen hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#consultation"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-ivory transition hover:bg-gold"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="section-offset relative flex min-h-[88svh] items-center overflow-hidden bg-ink text-ivory"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(31,27,23,0.86), rgba(79,54,42,0.54) 48%, rgba(46,35,29,0.32)), linear-gradient(180deg, rgba(181,138,76,0.10), rgba(37,35,33,0.24)), url(${heroImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-5 text-sm font-semibold uppercase text-linen">
            Tallahassee Wedding DJ Services
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.02] md:text-7xl">
            A Wedding Soundtrack Built Around You
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/90 md:text-xl">
            A personalized wedding DJ experience for modern Tallahassee couples
            - personally tailored music, expertly delivered.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#consultation" icon={CalendarHeart}>
              Book a Consultation
            </ButtonLink>
            <ButtonLink href="#estimate" variant="secondary" icon={SlidersHorizontal}>
              Build Your Estimate
            </ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      id="why-soundcrafted"
      className="section-offset bg-ivory py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          title="Why Soundcrafted"
          copy="A personalized wedding DJ experience, thoughtfully planned and professionally delivered around the celebration you want to create."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {whyCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <FadeIn
                key={card.title}
                delay={index * 0.08}
                className="rounded-lg border border-ink/10 bg-white/60 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mb-7 inline-flex size-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <Icon aria-hidden="true" size={22} />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-graphite">
                  {card.copy}
                </p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TrustSignals() {
  return (
    <section className="bg-linen py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          title="Thoughtfully Prepared. Professionally Delivered."
          copy="Professional wedding DJ services designed to make your wedding feel personal, polished, and effortless from the first announcement to the final dance."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {trustCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <FadeIn
                key={card.title}
                delay={index * 0.04}
                className="rounded-lg border border-ink/10 bg-ivory p-5 text-center shadow-sm"
              >
                <div className="mx-auto mb-4 inline-flex size-11 items-center justify-center rounded-full bg-sage/10 text-sage">
                  <Icon aria-hidden="true" size={21} />
                </div>
                <h3 className="text-sm font-semibold leading-6 text-ink">
                  {card.title}
                </h3>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section-offset bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          title="How It Works"
          copy="A thoughtful, collaborative process for a personalized wedding DJ experience that feels effortless, intentional, and unforgettable."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => {
            const content = (
              <>
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-ivory">
                  {index + 1}
                </span>
                <h3 className="mt-6 font-serif text-2xl font-semibold leading-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-5 text-sm leading-7 text-graphite">
                  {step.copy}
                </p>
              </>
            );

            return (
              <FadeIn key={step.title} delay={index * 0.06}>
                {index === 0 ? (
                  <a
                    href="#consultation"
                    aria-label="Book Your Consultation"
                    className="block h-full rounded-lg border border-ink/10 bg-white/60 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ivory md:p-8"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="h-full rounded-lg border border-ink/10 bg-white/60 p-7 shadow-sm md:p-8">
                    {content}
                  </div>
                )}
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function EstimateBuilder() {
  const [hours, setHours] = useState(6);
  const [soundEquipment, setSoundEquipment] = useState(false);

  const total = useMemo(() => {
    return priceMap[hours] + (soundEquipment ? 275 : 0);
  }, [hours, soundEquipment]);

  const formattedTotal = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(total),
    [total],
  );

  return (
    <section
      id="estimate"
      className="section-offset bg-ink py-24 text-ivory md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          tone="dark"
          title="Build Your Wedding Estimate"
          copy="Every wedding is different. Use the estimate builder to get a personalized starting point based on your coverage needs and setup preferences."
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <FadeIn className="rounded-lg border border-ivory/10 bg-ivory/10 p-6 shadow-soft md:p-8">
            <div className="flex items-center gap-3">
              <div className="inline-flex size-11 items-center justify-center rounded-full bg-gold text-ink">
                <Clock aria-hidden="true" size={21} />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  Coverage Time
                </h3>
                <p className="text-sm text-ivory/70">{hours} hours selected</p>
              </div>
            </div>

            <div className="mt-8">
              <label htmlFor="hours" className="sr-only">
                Coverage hours
              </label>
              <input
                id="hours"
                type="range"
                min="3"
                max="10"
                step="1"
                value={hours}
                onChange={(event) => setHours(Number(event.target.value))}
                className="range-track h-2 w-full cursor-pointer rounded-full"
              />
              <div className="mt-4 flex justify-between text-xs font-semibold text-ivory/60">
                {Object.keys(priceMap).map((hour) => (
                  <span key={hour}>{hour}</span>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  Professional Sound Equipment
                </h3>
                <p className="mt-1 text-sm text-ivory/70">Add-on: +$275 flat</p>
              </div>
              <div className="grid grid-cols-2 rounded-full border border-ivory/20 bg-ivory/10 p-1">
                {[
                  { label: "No", value: false },
                  { label: "Yes", value: true },
                ].map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => setSoundEquipment(option.value)}
                    className={cn(
                      "min-h-10 rounded-full px-6 text-sm font-semibold transition",
                      soundEquipment === option.value
                        ? "bg-ivory text-ink"
                        : "text-ivory/80 hover:text-ivory",
                    )}
                    aria-pressed={soundEquipment === option.value}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="flex flex-col justify-between rounded-lg border border-gold/30 bg-ivory p-7 text-ink shadow-soft md:p-9"
          >
            <div>
              <p className="text-sm font-semibold uppercase text-gold">
                Your Wedding Estimate
              </p>
              <div className="mt-4 min-h-[4.8rem] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={formattedTotal}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.24 }}
                    className="block font-serif text-6xl font-semibold leading-none md:text-7xl"
                  >
                    {formattedTotal}
                  </motion.span>
                </AnimatePresence>
              </div>
              <p className="mt-6 text-base leading-8 text-graphite">
                Includes personalized planning, your Wedding Music Design
                Consultation, curated playlist previews, and professional
                wedding DJ coverage.
              </p>
              <p className="mt-4 text-sm leading-6 text-graphite/80">
                Final quotes may vary slightly depending on venue logistics and
                wedding needs.
              </p>
            </div>
            <a
              href="#consultation"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ivory"
            >
              <CalendarHeart aria-hidden="true" size={18} />
              Book a Consultation
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="section-offset bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader title="Wedding Moments, Soundcrafted" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <GalleryImage key={image.src} image={image} index={index} />
          ))}
        </div>

        <FadeIn className="mt-14 flex flex-col items-start justify-between gap-6 border-y border-ink/10 py-8 md:flex-row md:items-center">
          <p className="max-w-2xl text-lg leading-8 text-graphite">
            Follow along for wedding moments, dancefloor clips, and
            behind-the-scenes looks.
          </p>
          <a
            href={contactInfo.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-gold hover:bg-gold hover:text-ivory focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ivory"
          >
            <Camera aria-hidden="true" size={18} />
            Follow on Instagram
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-linen py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader title="Kind Words" />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <FadeIn
              key={testimonial.name}
              delay={index * 0.08}
              className="rounded-lg border border-ink/10 bg-ivory p-7 shadow-sm md:p-8"
            >
              <p className="font-serif text-3xl font-semibold leading-tight text-ink">
                "{testimonial.quote}"
              </p>
              <div className="mt-7 border-t border-ink/10 pt-5">
                <p className="font-semibold text-ink">{testimonial.name}</p>
                <p className="mt-1 text-sm text-graphite">{testimonial.role}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-offset bg-ivory py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 sm:px-6 md:grid-cols-[0.86fr_1.14fr] md:gap-12 lg:px-8">
        <FadeIn className="relative min-h-[23rem] overflow-hidden rounded-lg bg-linen md:mt-10 md:min-h-[30rem] lg:mt-12">
          <img
            src="/images/about.jpg"
            alt="Warm wedding reception detail with music and celebration atmosphere"
            className="h-full w-full object-cover"
          />
        </FadeIn>
        <div className="md:pt-1 lg:pl-8 xl:pl-12">
          <FadeIn className="max-w-3xl">
            <h2 className="font-serif text-4xl font-semibold leading-[1.05] text-ink md:text-5xl">
              Wedding DJ Services Shouldn't Feel the Same
            </h2>
            <p className="mt-5 text-base leading-8 text-graphite md:text-lg">
              Every couple is different. Your music and the way your night is
              guided should reflect that.
            </p>
          </FadeIn>
          <FadeIn className="mt-8 max-w-3xl">
            <div className="space-y-5 text-base leading-8 text-graphite md:text-lg">
            <p>
              Soundcrafted Weddings is a Tallahassee-based wedding DJ service
              built around the feeling of the day: the songs that already mean
              something, the moments that need a little lift, and the energy you
              want guests to remember after the final dance.
            </p>
            <p>
              Orion built Soundcrafted Weddings around the idea that wedding
              music should feel personal, not generic. With 5+ years of DJ
              experience and a professional, Tallahassee-based perspective, the
              approach is collaborative, prepared, and calm from the first
              conversation to the last song.
            </p>
            <p>
              The result is a wedding DJ experience that feels like it belongs
              to you: polished enough for the timeline, flexible enough for the
              room, and warm enough to keep the night feeling human.
            </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggleFaq = (index) => {
    setOpenIndexes((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  return (
    <section id="faq" className="section-offset bg-linen py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <SectionHeader title="Frequently Asked Questions" />

        <div className="mt-14 divide-y divide-ink/10 rounded-lg border border-ink/10 bg-ivory">
          {faqs.map((faq, index) => {
            const isOpen = openIndexes.includes(index);
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition hover:bg-white/60 sm:px-7"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl font-semibold text-ink">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    size={20}
                    className={cn(
                      "shrink-0 text-gold transition",
                      isOpen ? "rotate-180" : "",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 text-sm leading-7 text-graphite sm:px-7 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Field({ label, type, name }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      <input
        type={type}
        name={name}
        className="min-h-12 rounded-md border border-ink/20 bg-white px-4 text-base font-normal text-ink outline-none transition placeholder:text-graphite/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
      />
    </label>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-offset bg-ink py-24 text-ivory md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionHeader
            tone="dark"
            align="left"
            title="Let's Plan Your Wedding DJ Experience"
            copy="Tell us a little about your day and we'll be in touch to schedule your Wedding Music Design Consultation."
          />
          <FadeIn className="mt-9 grid gap-4 text-sm text-ivory/80">
            <a
              href={contactInfo.emailHref}
              className="inline-flex items-center gap-3 transition hover:text-gold"
            >
              <Mail aria-hidden="true" size={18} />
              {contactInfo.email}
            </a>
            <a
              href={contactInfo.phoneHref}
              className="inline-flex items-center gap-3 transition hover:text-gold"
            >
              <Phone aria-hidden="true" size={18} />
              {contactInfo.phone}
            </a>
            <a
              href={contactInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 transition hover:text-gold"
            >
              <Camera aria-hidden="true" size={18} />
              {contactInfo.instagram}
            </a>
            <span className="inline-flex items-center gap-3">
              <MapPin aria-hidden="true" size={18} />
              Tallahassee-based wedding DJ
            </span>
          </FadeIn>
        </div>

        <FadeIn
          id="consultation"
          className="section-offset rounded-lg bg-ivory p-5 text-ink shadow-soft sm:p-7 md:p-8"
        >
          <iframe
            title="Consultation form submission"
            name="soundcrafted-form-frame"
            className="hidden"
          />
          <form
            action="https://formsubmit.co/soundcraftedweddings@gmail.com"
            method="POST"
            target="soundcrafted-form-frame"
            className="grid gap-6"
            onSubmit={(event) => {
              const form = event.currentTarget;
              window.setTimeout(() => {
                form.reset();
                setSubmitted(true);
              }, 250);
            }}
          >
            <input
              type="hidden"
              name="_subject"
              value="New Soundcrafted Weddings Consultation Inquiry"
            />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <div className="grid gap-6 md:grid-cols-2">
              {formFields.map((field) => (
                <Field key={field.name} {...field} />
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Preferred Contact Method
                <select
                  name="Preferred Contact Method"
                  className="min-h-12 rounded-md border border-ink/20 bg-white px-4 text-base font-normal text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option>Text</option>
                  <option>Email</option>
                  <option>Call</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Will Sound Equipment Be Needed?
                <select
                  name="Will Sound Equipment Be Needed?"
                  className="min-h-12 rounded-md border border-ink/20 bg-white px-4 text-base font-normal text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option>Unsure</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-ink">
              Tell Me About Your Wedding Vision
              <textarea
                name="Tell Me About Your Wedding Vision"
                rows="4"
                className="rounded-md border border-ink/20 bg-white px-4 py-3 text-base font-normal text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-ink">
              Questions / Notes
              <textarea
                name="Questions / Notes"
                rows="3"
                className="rounded-md border border-ink/20 bg-white px-4 py-3 text-base font-normal text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
              />
            </label>

            <p className="rounded-md bg-linen px-4 py-3 text-sm leading-6 text-graphite">
              Prefer email or text? Reach out directly at{" "}
              <a
                href={contactInfo.emailHref}
                className="font-semibold text-ink underline decoration-gold/50 underline-offset-4 transition hover:text-gold"
              >
                {contactInfo.email}
              </a>{" "}
              or{" "}
              <a
                href={contactInfo.phoneHref}
                className="font-semibold text-ink underline decoration-gold/50 underline-offset-4 transition hover:text-gold"
              >
                {contactInfo.phone}
              </a>
              .
            </p>

            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ivory"
            >
              <MessageCircle aria-hidden="true" size={18} />
              Book Your Consultation
            </button>
            <p className="text-center text-sm text-graphite">
              We'll reach out within 24 hours to schedule your consultation.
            </p>
            <AnimatePresence>
              {submitted ? (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="rounded-md border border-gold/30 bg-gold/10 px-4 py-3 text-center text-sm font-semibold text-ink"
                >
                  Thank you - your consultation inquiry has been sent. We'll be
                  in touch soon.
                </motion.p>
              ) : null}
            </AnimatePresence>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ivory py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 text-sm text-graphite sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-serif text-2xl font-semibold text-ink">
            Soundcrafted Weddings
          </p>
          <p className="mt-1">Personally tailored music, expertly delivered.</p>
          <p className="mt-1">Tallahassee-based wedding DJ</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <a
            href={contactInfo.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-gold"
          >
            <Camera aria-hidden="true" size={16} />
            {contactInfo.instagram}
          </a>
          <a
            href={contactInfo.emailHref}
            className="transition hover:text-gold"
          >
            {contactInfo.email}
          </a>
          <a
            href={contactInfo.phoneHref}
            className="transition hover:text-gold"
          >
            {contactInfo.phone}
          </a>
          <p>Copyright {new Date().getFullYear()} Soundcrafted Weddings</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <TrustSignals />
        <Process />
        <EstimateBuilder />
        <Gallery />
        <Testimonials />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
