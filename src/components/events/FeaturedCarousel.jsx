import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { formatDate, formatPrice } from "@/lib/utils";

function FeaturedCarousel({ events }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      rootNode: (emblaRoot) => emblaRoot.parentElement,
    }),
  ]);

  const goToPrev = () => {
    emblaApi?.scrollPrev();
    emblaApi.plugins().autoplay.reset();
  };
  const goToNext = () => {
    emblaApi?.scrollNext();
    emblaApi.plugins().autoplay.reset();
  };

  const scrollTo = (i) => {
    emblaApi.scrollTo(i);
  };

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", () =>
      setSelectedIndex(emblaApi.selectedScrollSnap()),
    );
  }, [emblaApi]);
  return (
    <div className="relative group">
      <div className="overflow-hidden rounded-3xl" ref={emblaRef}>
        <div className="flex">
          {events.map((event) => {
            const eventId = event._id || event.id;
            return (
              <div
                key={eventId}
                className="flex-[0_0_100%] min-w-0 relative h-112.5 sm:h-130 md:aspect-video lg:aspect-24/9"
              >
                {/* Background Image with warm rich gradient overlay */}
                <div className="absolute inset-0 bg-[#161513]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover opacity-60 mix-blend-luminosity filter brightness-95"
                  />
                  {/* Subtle editorial warm gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#141312] via-[#141312]/60 to-transparent" />
                  <div className="absolute inset-0 bg-linear-to-r from-[#141312] via-[#141312]/80 to-transparent" />
                </div>

                {/* Content Overlay */}
                <div className=" relative h-full flex flex-col justify-end p-4 sm:p-6 md:p-10 lg:p-12 pb-8 sm:pb-10 text-white w-full max-w-full md:max-w-3xl z-10">
                  <div className="space-y-3 md:space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wide bg-[#E65100]">
                        <Sparkles className="w-3.5 h-3.5" /> Featured Spotlight
                      </span>
                      {event.category?.name && (
                        <Badge
                          variant="outline"
                          size="sm"
                          className="text-stone-200 border-white/20 bg-white/10 backdrop-blur-sm"
                        >
                          {event.category.name}
                        </Badge>
                      )}
                      <Badge variant="forest" size="sm">
                        {event.format === "online"
                          ? "Online"
                          : event.format === "hybrid"
                            ? "Hybrid"
                            : "In-Person"}
                      </Badge>
                    </div>

                    <h2 className=" text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight  wrap-break-word">
                      <Link
                        to={`/events/${event.slug || eventId}`}
                        className="hover:underline underline-offset-4 decoration-[#E65100]"
                      >
                        {event.title}
                      </Link>
                    </h2>

                    <p className=" text-sm md:text-base text-stone-300 line-clamp-3 md:line-clamp-2 max-w-full md:max-w-2xl">
                      {event.description}
                    </p>

                    <div className=" flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 pt-2 text-xs sm:text-sm text-stone-300 font-medium">
                      <span className="flex items-center gap-1.5 text-orange-300 font-semibold">
                        <Calendar className="w-4 h-4" />
                        {formatDate(event.startDate)}
                      </span>
                      <span className="flex items-center gap-1.5 text-stone-300 max-w-full">
                        <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
                        {/* {event.venue}, {event.city} */}
                        <span className="truncate sm:whitespace-normal">
                          {event.venue}, {event.city}
                        </span>
                      </span>
                      <span className="w-fit flex items-center gap-1.5 font-bold text-white bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
                        {formatPrice(event.price, event.currency)}
                      </span>
                    </div>

                    <div className=" pt-3 flex flex-col sm:flex-row gap-3 w-full">
                      {/* <Link to={`/events/${event.slug || eventId}`}> */}
                      <Link
                        to={`/events/${event.slug || eventId}`}
                        className="w-full sm:w-auto"
                      >
                        <Button
                          variant="primary"
                          size="md"
                          className="w-full sm:w-auto gap-2"
                        >
                          <span>Explore Experience</span>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                      {
                        <Button
                          variant="secondary"
                          size="md"
                          className="w-full sm:w-auto justify-center bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                        >
                          Quick Register
                        </Button>
                      }
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={goToPrev}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11  rounded-full bg-white/80 hover:bg-white text-stone-800 shadow-md items-center justify-center transition-all  z-20 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        aria-label="Next slide"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-stone-800 shadow-md items-center justify-center transition-all  z-20 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 flex items-center gap-2 z-30">
        {events.map((e, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`transition-all duration-300 ease-in-out rounded-full ${i === selectedIndex ? "w-6 h-2 bg-[#E65100]" : "w-2 h-2 bg-white/50 hover:bg-white/80"} `}
          />
        ))}
      </div>
    </div>
  );
}

export default FeaturedCarousel;
