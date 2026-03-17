import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-gold/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-gold text-2xl">&#9830;</span>
            <div>
              <span className="text-white font-bold text-lg tracking-widest">
                ATLANTA
              </span>
              <span className="text-gold font-light text-sm block -mt-1 tracking-[0.25em]">
                LIMO TOURS
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#experiences" className="text-foreground/60 hover:text-gold transition-colors text-sm tracking-wide">
              Experiences
            </a>
            <a href="#fleet" className="text-foreground/60 hover:text-gold transition-colors text-sm tracking-wide">
              The Fleet
            </a>
            <a href="#events" className="text-foreground/60 hover:text-gold transition-colors text-sm tracking-wide">
              Upcoming Events
            </a>
            <a href="#book" className="bg-gold text-black px-6 py-2 rounded font-bold text-sm hover:bg-gold-light transition-colors tracking-wide">
              BOOK NOW
            </a>
          </div>
          {/* Mobile menu button */}
          <a href="#book" className="md:hidden bg-gold text-black px-4 py-2 rounded font-bold text-xs tracking-wide">
            BOOK
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-0 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black-light to-background" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px]" />

        <div className="relative max-w-6xl mx-auto px-6 text-center w-full">
          <div className="inline-block px-4 py-1.5 rounded-full bg-gold/10 text-gold text-xs font-semibold tracking-[0.3em] mb-8 border border-gold/20">
            LUXURY EXPERIENCES IN ATLANTA
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-6 tracking-tight">
            Arrive in{" "}
            <span className="text-gradient-gold">Style.</span>
            <br />
            Ride in{" "}
            <span className="text-gradient-gold">Comfort.</span>
          </h1>

          <p className="text-foreground/50 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Spacious, clean, and fully loaded. Luxury limo experiences for
            weddings, birthdays, proms, nights out, and unforgettable group
            events across the Atlanta area.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="#book"
              className="bg-gold text-black px-10 py-4 rounded font-bold text-lg hover:bg-gold-light transition-colors tracking-wide"
            >
              BOOK YOUR RIDE
            </a>
            <a
              href="tel:4047903632"
              className="border border-gold/30 text-gold px-10 py-4 rounded font-semibold text-lg hover:bg-gold/10 transition-colors"
            >
              Call (404) 790-3632
            </a>
          </div>

          {/* Limo Image */}
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute -inset-4 bg-gradient-to-t from-gold/10 to-transparent rounded-2xl blur-xl" />
            <div className="relative rounded-2xl overflow-hidden border border-gold/10 gold-border-glow">
              <Image
                src="/limo-flyer.png"
                alt="Atlanta LIMO TOURS - Luxury White Escalade Limo"
                width={900}
                height={600}
                className="object-cover w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Types */}
      <section id="experiences" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Luxury{" "}
              <span className="text-gradient-gold">Experiences</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto">
              Every ride is an event. Choose your experience and let us handle
              the rest.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "💒",
                title: "Weddings",
                desc: "Make your grand entrance unforgettable. Red carpet treatment for your special day.",
                price: "From $350",
              },
              {
                icon: "🎂",
                title: "Birthdays",
                desc: "Celebrate in style with your crew. Refreshments, music, and luxury vibes included.",
                price: "From $250",
              },
              {
                icon: "🎓",
                title: "Proms",
                desc: "Give them a night they'll never forget. Safe, stylish, and picture-perfect.",
                price: "From $300",
              },
              {
                icon: "🌃",
                title: "Nights Out",
                desc: "Hit the city in a luxury ride. No parking, no Ubers, just pure vibes.",
                price: "From $200",
              },
            ].map((exp) => (
              <div
                key={exp.title}
                className="bg-black-card border border-gold/10 rounded-xl p-8 card-hover shimmer text-center"
              >
                <span className="text-4xl block mb-4">{exp.icon}</span>
                <h3 className="text-lg font-bold mb-2 text-white">
                  {exp.title}
                </h3>
                <p className="text-foreground/40 text-sm leading-relaxed mb-4">
                  {exp.desc}
                </p>
                <div className="text-gold font-bold text-lg">{exp.price}</div>
              </div>
            ))}
          </div>

          {/* Group Experiences */}
          <div className="mt-12 bg-black-card border border-gold/10 rounded-xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center gold-border-glow">
            <div className="flex-1">
              <div className="inline-block px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold tracking-wider mb-4 border border-gold/20">
                FEATURED EXPERIENCE
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Group Limo{" "}
                <span className="text-gradient-gold">Outings</span>
              </h3>
              <p className="text-foreground/50 leading-relaxed mb-4">
                Join us for curated group experiences — ride together in the
                limo, hit the bowling alley, the arcade, dinner, or wherever
                the night takes you. Refreshments included. Limited seats per
                ride.
              </p>
              <ul className="space-y-2 text-sm text-foreground/50 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-gold">&#10003;</span> Luxury limo ride
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gold">&#10003;</span> Complimentary refreshments
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gold">&#10003;</span> Bowling, arcade &amp; more
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gold">&#10003;</span> Only 10 seats per ride
                </li>
              </ul>
              <a
                href="#book"
                className="inline-block bg-gold text-black px-8 py-3 rounded font-bold hover:bg-gold-light transition-colors tracking-wide"
              >
                RESERVE YOUR SEAT — $25
              </a>
            </div>
            <div className="flex-1 max-w-sm">
              <div className="rounded-xl overflow-hidden border border-gold/10">
                <Image
                  src="/limo-hero.jpg"
                  alt="Bowling & Arcade Night in the Limo"
                  width={500}
                  height={700}
                  className="object-cover w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section
        id="fleet"
        className="py-24 px-6 bg-black-light border-y border-gold/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              The <span className="text-gradient-gold">Fleet</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto">
              Our luxury white Cadillac Escalade stretch limousine —
              spacious, clean, and fully loaded for any occasion.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔊",
                title: "Premium Sound System",
                desc: "Connect your playlist and set the mood with our high-end audio system.",
              },
              {
                icon: "🥂",
                title: "Complimentary Refreshments",
                desc: "Chilled beverages and refreshments ready for you and your guests.",
              },
              {
                icon: "💡",
                title: "Ambient LED Lighting",
                desc: "Custom mood lighting to match your vibe — party mode or chill mode.",
              },
              {
                icon: "📱",
                title: "Device Charging",
                desc: "Keep your phones charged and your content flowing all night.",
              },
              {
                icon: "🧊",
                title: "Mini Bar Area",
                desc: "Fully stocked bar area with glasses, ice, and everything you need.",
              },
              {
                icon: "👤",
                title: "Professional Chauffeur",
                desc: "Licensed, professional, and discreet. You ride, we drive.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 p-4"
              >
                <span className="text-3xl">{feature.icon}</span>
                <div>
                  <h3 className="font-bold text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/40 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="events" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Upcoming{" "}
              <span className="text-gradient-gold">Events</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto">
              Grab your seat before they&apos;re gone. Limited spots available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-black-card border border-gold/10 rounded-xl p-8 card-hover">
              <div className="text-gold text-xs font-semibold tracking-wider mb-2">
                MARCH 22, 2026
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                Bowling &amp; Arcade Night
              </h3>
              <p className="text-foreground/40 text-sm mb-4">
                Ride in the limo, hit the bowling lanes, play arcade games,
                and vibe with the crew. Refreshments included.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold font-bold text-xl">$25</span>
                <span className="text-foreground/30 text-sm">
                  Meet up 7PM • Limited seats
                </span>
              </div>
              <a
                href="#book"
                className="mt-4 block w-full bg-gold text-black py-3 rounded font-bold text-center hover:bg-gold-light transition-colors tracking-wide"
              >
                RESERVE SEAT
              </a>
            </div>

            <div className="bg-black-card border border-gold/20 rounded-xl p-8 card-hover relative overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 bg-gold/10 text-gold text-xs rounded-full border border-gold/20">
                COMING SOON
              </div>
              <div className="text-gold text-xs font-semibold tracking-wider mb-2">
                APRIL 2026
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                Spring Night Out Tour
              </h3>
              <p className="text-foreground/40 text-sm mb-4">
                Multi-stop Atlanta nightlife tour. Dinner, lounges, and late
                night vibes — all from the comfort of the limo.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold font-bold text-xl">TBA</span>
                <span className="text-foreground/30 text-sm">
                  Details dropping soon
                </span>
              </div>
              <a
                href="#book"
                className="mt-4 block w-full border border-gold/30 text-gold py-3 rounded font-bold text-center hover:bg-gold/10 transition-colors tracking-wide"
              >
                GET NOTIFIED
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial / Social Proof */}
      <section className="py-16 px-6 bg-black-light border-y border-gold/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-gold text-5xl mb-4">&ldquo;</div>
          <p className="text-foreground/70 text-xl md:text-2xl italic leading-relaxed mb-6">
            The limo was immaculate, the vibes were unmatched, and Yaadii made
            sure everyone had the best time. Already booked for next month!
          </p>
          <div className="text-foreground/30 text-sm">
            — Atlanta LIMO TOURS Guest
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Ready to{" "}
            <span className="text-gradient-gold">Ride?</span>
          </h2>
          <p className="text-foreground/40 mb-10 text-lg">
            Whether it&apos;s a special occasion or just a night out with the
            crew — we make it unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:4047903632"
              className="bg-gold text-black px-10 py-4 rounded font-bold text-lg hover:bg-gold-light transition-colors tracking-wide"
            >
              CALL (404) 790-3632
            </a>
            <a
              href="#book"
              className="border border-gold/30 text-gold px-10 py-4 rounded font-bold text-lg hover:bg-gold/10 transition-colors tracking-wide"
            >
              BOOK ONLINE
            </a>
          </div>
        </div>
      </section>

      {/* Booking / Contact Section */}
      <section
        id="book"
        className="py-24 px-6 bg-black-light border-t border-gold/10"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
              Book Your{" "}
              <span className="text-gradient-gold">Experience</span>
            </h2>
            <p className="text-foreground/50 mb-8 leading-relaxed">
              Fill out the form and we&apos;ll get back to you within the hour.
              Or call us directly — we&apos;re always ready to ride.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-foreground/40">Call or Text</div>
                  <a href="tel:4047903632" className="text-gold font-semibold hover:text-gold-light text-lg">
                    (404) 790-3632
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-foreground/40">Email</div>
                  <a href="mailto:JTaylorPHP@gmail.com" className="text-gold font-semibold hover:text-gold-light">
                    JTaylorPHP@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-foreground/40">Service Area</div>
                  <div className="font-semibold">All Surrounding Atlanta Area</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-foreground/40">Instagram</div>
                  <a href="https://instagram.com/yaadii.realzz" target="_blank" rel="noopener noreferrer" className="text-gold font-semibold hover:text-gold-light">
                    @yaadii.realzz
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-black-card border border-gold/10 rounded-xl p-8 gold-border-glow">
            <h3 className="text-xl font-bold mb-6 text-gold tracking-wide">
              Request a Booking
            </h3>
            <form className="space-y-5">
              <div>
                <label className="block text-sm text-foreground/40 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-black-light border border-gold/10 rounded-lg px-4 py-3 text-foreground placeholder-foreground/20 focus:outline-none focus:border-gold/40"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-foreground/40 mb-2">Phone Number</label>
                <input
                  type="tel"
                  className="w-full bg-black-light border border-gold/10 rounded-lg px-4 py-3 text-foreground placeholder-foreground/20 focus:outline-none focus:border-gold/40"
                  placeholder="(xxx) xxx-xxxx"
                />
              </div>
              <div>
                <label className="block text-sm text-foreground/40 mb-2">Experience Type</label>
                <select className="w-full bg-black-light border border-gold/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-gold/40">
                  <option value="">Select an experience</option>
                  <option value="wedding">Wedding</option>
                  <option value="birthday">Birthday</option>
                  <option value="prom">Prom</option>
                  <option value="night-out">Night Out</option>
                  <option value="group-outing">Group Outing / Event</option>
                  <option value="corporate">Corporate / Business</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-foreground/40 mb-2">Preferred Date</label>
                <input
                  type="date"
                  className="w-full bg-black-light border border-gold/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-gold/40"
                />
              </div>
              <div>
                <label className="block text-sm text-foreground/40 mb-2">Number of Guests</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  className="w-full bg-black-light border border-gold/10 rounded-lg px-4 py-3 text-foreground placeholder-foreground/20 focus:outline-none focus:border-gold/40"
                  placeholder="How many people?"
                />
              </div>
              <div>
                <label className="block text-sm text-foreground/40 mb-2">Details</label>
                <textarea
                  rows={3}
                  className="w-full bg-black-light border border-gold/10 rounded-lg px-4 py-3 text-foreground placeholder-foreground/20 focus:outline-none focus:border-gold/40 resize-none"
                  placeholder="Tell us about your event..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold text-black py-4 rounded-lg font-bold text-lg hover:bg-gold-light transition-colors tracking-wide"
              >
                SUBMIT BOOKING REQUEST
              </button>
              <p className="text-foreground/20 text-xs text-center">
                We&apos;ll confirm your booking within 1 hour.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-gold/10 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-gold text-lg">&#9830;</span>
            <span className="text-foreground/30 text-sm">
              &copy; 2026 Atlanta LIMO TOURS. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-foreground/30">
            <span>Atlanta, GA</span>
            <a href="tel:4047903632" className="hover:text-gold transition-colors">
              (404) 790-3632
            </a>
            <a href="https://instagram.com/yaadii.realzz" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              @yaadii.realzz
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
