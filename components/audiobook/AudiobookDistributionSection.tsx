
import { Headphones } from "lucide-react";
import Container from "@/components/ui/Container";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import Image from "next/image";

const platforms: { name: string; mark?: string; alt: string }[] = [
  { name: "Audible", mark: "/platform-icons/audible.svg", alt: "Audible icon, an audiobook platform for Collingwood Press audiobooks" },
  { name: "Amazon", mark: "/platform-icons/kindle-icon.png", alt: "Kindle icon, Amazon's ebook reading platform" },
  { name: "Apple Books", mark: "/platform-icons/apple-icon.png", alt: "Apple Books icon, an ebook and audiobook store" },
  { name: "Google Play Books", mark: "/platform-icons/gplay-books.svg", alt: "Google Play Books icon, an ebook and audiobook platform" },
  { name: "Spotify", mark: "/platform-icons/spotify.svg", alt: "Spotify icon, a streaming platform that offers audiobooks" },
  { name: "Kobo", mark: "/platform-icons/kobo-icon.png", alt: "Kobo icon, an ebook retailer for Collingwood Press titles" },
  { name: "Scribd", mark: "/platform-icons/scribd-icon.png", alt: "Scribd icon, a subscription reading platform for ebooks and audiobooks" },
  { name: "Barnes & Noble", mark: "/platform-icons/barnes-icon.png", alt: "Barnes & Noble icon, a national bookstore retailer" },
  { name: "OverDrive", mark: "/platform-icons/overdrive-icon.png", alt: "OverDrive icon, a digital library platform for ebooks and audiobooks" },
  { name: "Hoopla", mark: "/platform-icons/hoopla-icon.png", alt: "Hoopla icon, a library app for borrowing ebooks and audiobooks" },
  { name: "Libro.fm", alt: "Libro.fm logo" },
  { name: "Storytel", alt: "Storytel logo" },
];

export default function AudiobookDistributionSection() {
  return (
    <section
      id="audiobook-distribution"
      className="py-20 lg:py-28 bg-[#fdfbf7] border-b border-line"
    >
      <Container>
        {/* Section Heading Animation */}
        <AnimatedReveal
          y={25}
          duration={0.7}
          amount={0.2}
          className="flex flex-col items-center text-center max-w-3xl mx-auto"
        >
          <span className="font-sans text-xs uppercase tracking-[0.16em] font-bold text-[#E7665D]">
            Global Audio Retail
          </span>

          <h2 className="mt-4 max-w-2xl font-serif text-[2.1rem] sm:text-[2.6rem] font-bold leading-[1.14] text-ink">
            Audiobook Distribution to {" "}
            <span className="italic text-[#E7665D]">
              Audible, Apple Books and More
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-ink-muted leading-relaxed">
            Once approved, we prepare your files for distribution across Audible, Amazon, Apple Books, Google Play Books, Spotify, Kobo, Scribd, Barnes & Noble, OverDrive, Hoopla, Libro.fm and Storytel. You choose the platforms and keep full rights and royalties.
          </p>
        </AnimatedReveal>

        {/* Supported Platforms */}
        <div className="mt-12">
          {/* Supported Platforms Heading Animation */}
          <AnimatedReveal
            y={20}
            duration={0.6}
            delay={0.1}
            amount={0.2}
          >
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink text-center mb-7">
              Supported platforms
            </h3>
          </AnimatedReveal>

          {/* Carousel Reveal Animation */}
          <AnimatedReveal
            y={35}
            duration={0.8}
            delay={0.15}
            amount={0.1}
          >
            <div
              className="mk-platform-viewport relative pt-8 mt-8"
              role="region"
              aria-label="Audiobook distribution platforms"
            >
              <div className="mk-platform-track">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="mk-platform-group"
                    aria-hidden={copy === 1 ? true : undefined}
                  >
                    {platforms.map((r) => (
                      <div
                        key={`${r.name}-${copy}`}
                        className="flip-card mk-platform-card"
                        tabIndex={copy === 0 ? 0 : -1}
                        aria-label={`${r.name} audiobook distribution platform`}
                      >
                        <div className="flip-inner">
                          <div className="flip-face mk-platform-front">
                            {r.mark ? (
                              <Image
                                src={r.mark}
                                alt={r.alt}
                                aria-hidden="true"
                                width={150}
                                height={42}
                                className="max-h-[42px] max-w-[150px] w-auto object-contain"
                              />
                            ) : (
                              <Headphones
                                size={32}
                                aria-hidden="true"
                                className="text-[#A83E39]"
                              />
                            )}
                          </div>

                          <div className="flip-face flip-back mk-platform-back">
                            {r.mark ? (
                              <Image
                                src={r.mark}
                                alt=""
                                aria-hidden="true"
                                width={150}
                                height={42}
                                className="max-h-[42px] max-w-[150px] w-auto object-contain"
                              />
                            ) : (
                              <Headphones
                                size={32}
                                aria-hidden="true"
                                className="text-[#A83E39]"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        </div>

        {/* Distribution Details Animation */}
        <AnimatedReveal
          y={25}
          duration={0.7}
          delay={0.1}
          amount={0.2}
          className="mt-12 max-w-4xl mx-auto"
        >
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-center">
            Prefer to publish yourself? We deliver upload ready files and metadata for ACX, Findaway Voices or any distributor. If you want us to handle it, we manage the upload and confirm each listing is live.
          </p>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
