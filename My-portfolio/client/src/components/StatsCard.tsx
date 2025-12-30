import { motion } from "framer-motion";

interface StatsCardProps {
  value: string;
  label: string;
  delay?: number;
}

export function StatsCard({ value, label, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white p-6 rounded-2xl shadow-lg border border-border/40 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <h3 className="text-4xl md:text-5xl font-bold text-primary font-display mb-2">
        {value}
      </h3>
      <p className="text-muted-foreground font-medium">{label}</p>
    </motion.div>
  );
}
