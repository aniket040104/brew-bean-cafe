import React from "react";
import { motion } from "motion/react";
import { Coffee, UtensilsCrossed, Sparkles } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delayIndex: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  delayIndex,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: delayIndex * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative p-6 sm:p-8 bg-[#F9F7F2] border border-[#3D2B1F]/10 rounded-sm hover:border-[#3D2B1F]/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
    >
      <div className="space-y-4">
        {/* Geometric Icon Box */}
        <div className="w-12 h-12 rounded-sm bg-[#3D2B1F] text-[#FDFCF8] flex items-center justify-center group-hover:bg-[#7C8363] transition-colors duration-300 shadow-xs">
          {icon}
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3D2B1F] tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[#1F1F1F]/70 font-light leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Decorative accent bottom rule */}
      <div className="pt-6 mt-6 border-t border-[#3D2B1F]/8 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#7C8363] font-bold">
          Brew & Bean
        </span>
        <span className="w-2 h-2 rounded-full bg-[#3D2B1F]/20 group-hover:bg-[#7C8363] transition-colors" />
      </div>
    </motion.article>
  );
};

export const AboutSection: React.FC = () => {
  const stats = [
    { value: "2024", label: "Founded" },
    { value: "12+", label: "Signature Menu Items" },
    { value: "7 Days", label: "Open Every Week" },
  ];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FDFCF8] border-t border-[#3D2B1F]/10 overflow-hidden"
    >
      {/* Subtle Geometric Dot Pattern Background */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#3D2B1F 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative">
        {/* Main Editorial Story Section (2 Columns Asymmetric) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20 sm:mb-24 lg:mb-28">
          {/* Left Column: Visual Imagery Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Geometric Stage Frame */}
            <div className="relative p-4 sm:p-6 bg-[#F9F7F2] border border-[#3D2B1F]/10 rounded-sm overflow-hidden">
              {/* Asymmetrical Image Container */}
              <div className="relative h-[380px] sm:h-[480px] rounded-tl-[100px] sm:rounded-tl-[120px] rounded-br-[100px] sm:rounded-br-[120px] overflow-hidden bg-[#3D2B1F] shadow-xl border border-[#3D2B1F]/20 group">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85"
                  alt="Brew & Bean Café artisanal interior and coffee lounge"
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-95"
                  referrerPolicy="no-referrer"
                />

                {/* Visual Gradient Shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/70 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Story Tag */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[#FDFCF8]">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#E6EFE8] block">
                      Connaught Place Lounge
                    </span>
                    <span className="font-serif text-lg font-light">
                      Designed for Slow Living
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#7C8363] flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
              </div>

              {/* Architectural Accent Tag Badge */}
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 bg-[#7C8363] text-white px-5 py-3.5 rounded-sm shadow-xl border-4 border-[#FDFCF8] hidden sm:flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">
                  Craft • Atmosphere • Community
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 space-y-6 sm:space-y-8"
          >
            <div className="flex items-center space-x-3">
              <span className="w-10 sm:w-12 h-[1.5px] bg-[#7C8363]" />
              <span className="text-[#7C8363] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.3em]">
                Our Philosophy
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#3D2B1F] tracking-tight leading-[1.1]">
              More Than <span className="italic font-serif">Coffee.</span>
            </h2>

            <div className="space-y-4 text-[#1F1F1F]/80 font-light text-base sm:text-lg leading-relaxed">
              <p>
                Brew & Bean Café was created for people who believe a great café
                should be more than a quick stop. We bring carefully sourced
                coffee, fresh food, and thoughtful hospitality together in a
                space designed for slow mornings, creative afternoons, and
                meaningful conversations.
              </p>
              <p className="text-sm sm:text-base text-[#1F1F1F]/70 italic font-serif">
                "From our first pour to the last table of the evening,
                everything is prepared with care."
              </p>
            </div>

            {/* Stats Row */}
            <div className="pt-6 border-t border-[#3D2B1F]/10">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3D2B1F] block tracking-tight">
                      {stat.value}
                    </span>
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#7C8363] block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Why Brew & Bean Section */}
        <div className="space-y-10 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center justify-center space-x-3">
              <span className="w-8 h-[1.5px] bg-[#7C8363]" />
              <span className="text-[#7C8363] text-[10px] font-bold uppercase tracking-[0.3em]">
                The Experience
              </span>
              <span className="w-8 h-[1.5px] bg-[#7C8363]" />
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#3D2B1F] tracking-tight">
              Why <span className="italic font-serif">Brew & Bean</span>
            </h3>
          </div>

          {/* 3 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <FeatureCard
              icon={<Coffee className="w-6 h-6 text-[#E6EFE8]" />}
              title="Single-Origin Coffee"
              description="Thoughtfully sourced beans roasted to bring out their natural character."
              delayIndex={0}
            />
            <FeatureCard
              icon={<UtensilsCrossed className="w-6 h-6 text-[#E6EFE8]" />}
              title="Fresh Every Day"
              description="Freshly prepared food, pastries and desserts made for the day's first bite."
              delayIndex={1}
            />
            <FeatureCard
              icon={<Sparkles className="w-6 h-6 text-[#E6EFE8]" />}
              title="Made to Stay"
              description="A comfortable, work-friendly space with high-speed Wi-Fi and welcoming service."
              delayIndex={2}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
