"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "./utils.js";
import { Badge } from "./badge.js";
import { Button } from "./button.js";
import { Progress } from "./progress.js";
import { AspectRatio } from "./aspect-ratio.js";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar.js";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "./carousel.js";

export type EditorialItem = {
  id: string;
  href: string;
  image: string;
  imageAlt: string;
  category: string;
  title: string;
  description: string;
  meta?: string;
  icon?: React.ReactNode;
  avatarSrc?: string;
  avatarAlt?: string;
  avatarFallback?: string;
};

export function EditorialCard({
  item,
  className,
}: {
  item: EditorialItem;
  className?: string;
}) {
  return (
    <a
      className={cn("destiny-editorial-card", className)}
      href={item.href}
      data-slot="editorial-card"
    >
      <span className="destiny-editorial-media">
        <AspectRatio ratio={1.48}>
          <img
            className="destiny-editorial-cover destiny-motion-thumb"
            src={item.image}
            alt={item.imageAlt}
          />
        </AspectRatio>
        <span className="destiny-editorial-go destiny-motion-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </span>
      <span className="destiny-editorial-kicker">{item.category}</span>
      <strong className="destiny-editorial-card-title">{item.title}</strong>
      <span className="destiny-editorial-copy">{item.description}</span>
      <span className="destiny-editorial-meta">
        <span className="destiny-editorial-meta-start">
          {(item.icon || item.avatarSrc || item.avatarFallback) && (
            <Avatar className="destiny-editorial-avatar">
              {item.icon ? (
                <AvatarFallback>{item.icon}</AvatarFallback>
              ) : (
                <>
                  {item.avatarSrc ? (
                    <AvatarImage src={item.avatarSrc} alt={item.avatarAlt || ""} />
                  ) : null}
                  <AvatarFallback>
                    {item.avatarFallback || item.title.slice(0, 1)}
                  </AvatarFallback>
                </>
              )}
            </Avatar>
          )}
          {item.meta ? (
            <span className="destiny-editorial-meta-label">{item.meta}</span>
          ) : null}
        </span>
      </span>
    </a>
  );
}

export function EditorialShowcase({
  eyebrow,
  title,
  subtitle,
  actionHref,
  actionLabel,
  items,
  label,
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  actionHref?: string;
  actionLabel?: string;
  items: readonly EditorialItem[];
  label: string;
  className?: string;
}) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [index, setIndex] = React.useState(0);
  const [count, setCount] = React.useState(items.length);
  const headingId = React.useId();

  React.useEffect(() => {
    if (!api) return;
    const update = () => {
      setIndex(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length || items.length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api, items.length]);

  const progress = count <= 1 ? 100 : ((index + 1) / count) * 100;

  return (
    <section
      className={cn("destiny-editorial", className)}
      aria-labelledby={headingId}
      data-slot="editorial-showcase"
    >
      <Carousel
        setApi={setApi}
        opts={{ align: "start", containScroll: "trimSnaps" }}
        aria-label={label}
      >
        <div className="destiny-editorial-head">
          <div className="destiny-editorial-intro">
            <Badge variant="secondary" className="destiny-editorial-badge">
              {eyebrow}
            </Badge>
            <h2 className="destiny-editorial-title" id={headingId}>
              {title}
            </h2>
            <p className="destiny-editorial-subtitle">{subtitle}</p>
          </div>
          <div className="destiny-editorial-tools">
            {actionHref && actionLabel ? (
              <Button asChild className="destiny-editorial-cta destiny-motion-hover destiny-motion-press">
                <a href={actionHref}>{actionLabel}</a>
              </Button>
            ) : null}
            <div className="destiny-editorial-nav">
              <Progress
                value={progress}
                className="destiny-editorial-progress"
                aria-label={label + " progress"}
              />
              <p className="destiny-editorial-status">
                {Math.min(index + 1, items.length)} of {items.length}
              </p>
              <div className="destiny-editorial-controls">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="destiny-motion-hover destiny-motion-press"
                  aria-label="Previous slide"
                  disabled={!api?.canScrollPrev()}
                  onClick={() => api?.scrollPrev()}
                >
                  <ArrowLeft />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="destiny-motion-hover destiny-motion-press"
                  aria-label="Next slide"
                  disabled={!api?.canScrollNext()}
                  onClick={() => api?.scrollNext()}
                >
                  <ArrowRight />
                </Button>
              </div>
            </div>
          </div>
        </div>
        <CarouselContent className="destiny-motion-slide">
          {items.map((item) => (
            <CarouselItem key={item.id}>
              <EditorialCard item={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
