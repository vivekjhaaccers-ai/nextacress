"use client";

import { motion } from "framer-motion";
import { Heart, MapPin, CheckCircle } from "lucide-react";

export default function PropertyCard({
  title,
  location,
  price,
  landArea,
  possession,
  paymentPlan,
  imageUrl,
  isRera = true,
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
      className="group relative flex flex-col bg-card rounded-[20px] overflow-hidden min-w-[320px] max-w-[380px] snap-start"
      style={{ boxShadow: "var(--card-shadow)" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--card-shadow-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "var(--card-shadow)";
      }}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* RERA Badge */}
        {isRera && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-card/90 backdrop-blur-sm px-3 py-1.5 shadow-sm">
            <CheckCircle
              className="h-3.5 w-3.5 text-[hsl(var(--success))]"
              fill="hsl(var(--success))"
              stroke="white"
            />
            <span className="text-[12px] font-bold text-card-foreground tracking-wide">
              RERA
            </span>
          </div>
        )}

        {/* Heart Button */}
        <button className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 backdrop-blur-sm shadow-sm transition-colors hover:bg-card">
          <Heart className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5">
        <h3 className="text-base font-bold text-card-foreground line-clamp-1 tracking-tight">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
          {location}
        </p>

        {/* Specs Row */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Land Area
            </span>
            <span className="text-xs font-semibold text-card-foreground">
              {landArea}
            </span>
          </div>

          <div className="h-6 w-px bg-border" />

          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Possession
            </span>
            <span className="text-xs font-semibold text-card-foreground">
              {possession}
            </span>
          </div>
        </div>

        {/* Payment Plan */}
        {paymentPlan && paymentPlan.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Payment Plan
            </span>

            <div className="flex items-center gap-1">
              {paymentPlan.map((pct, i) => (
                <div key={i} className="flex items-center gap-1">
                  <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                    {pct}%
                  </span>

                  {i < paymentPlan.length - 1 && (
                    <span className="text-muted-foreground text-xs">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Price */}
        <div className="mt-1 flex items-baseline justify-between border-t border-border pt-3">
          <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
            Starting From
          </span>

          <span className="text-lg font-bold text-card-foreground tabular-nums tracking-tight">
            {price}
          </span>
        </div>
      </div>
    </motion.div>
  );
}