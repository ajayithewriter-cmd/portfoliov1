import { Service } from "@shared/schema";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "relative rounded-2xl p-8 transition-all duration-300 h-full flex flex-col",
        service.isPopular
          ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105 z-10 border-none"
          : "bg-white text-foreground border border-border hover:shadow-lg hover:border-primary/20"
      )}
    >
      {service.isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-950 text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 fill-current" /> Most Popular
        </div>
      )}

      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-2xl",
        service.isPopular ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
      )}>
        {service.icon}
      </div>

      <h3 className={cn(
        "text-2xl font-bold font-display mb-3",
        service.isPopular ? "text-white" : "text-foreground"
      )}>
        {service.title}
      </h3>

      <p className={cn(
        "mb-6 flex-grow",
        service.isPopular ? "text-white/90" : "text-muted-foreground"
      )}>
        {service.description}
      </p>

      <div className="space-y-4 mb-8">
        {service.features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className={cn(
              "w-5 h-5 flex-shrink-0 mt-0.5",
              service.isPopular ? "text-white" : "text-primary"
            )} />
            <span className={cn(
              "text-sm font-medium",
              service.isPopular ? "text-white/90" : "text-foreground/80"
            )}>
              {feature}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-current/10">
        <p className="text-3xl font-bold font-display mb-4">
          {service.price}
        </p>
        <button className={cn(
          "w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200",
          service.isPopular
            ? "bg-white text-primary hover:bg-white/90"
            : "bg-primary text-white hover:bg-primary/90"
        )}>
          Get Started
        </button>
      </div>
    </motion.div>
  );
}
