"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Download, Award, Trophy, Globe } from "lucide-react";

function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref}>
      {prefix}
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        {isInView ? (
          <CountUp target={value} />
        ) : (
          "0"
        )}
      </motion.span>
      {suffix}
    </span>
  );
}

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  const startAnimation = () => {
    if (hasRun.current || !ref.current) return;
    hasRun.current = true;

    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      if (ref.current) {
        ref.current.textContent = current.toString();
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <span
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLSpanElement | null>).current = el;
        if (el) startAnimation();
      }}
    >
      0
    </span>
  );
}

const stats = [
  {
    icon: Trophy,
    value: 6,
    suffix: "+",
    label: "Years Experience",
    description: "Industry software engineering since 2019",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Download,
    value: 5,
    suffix: "M+",
    label: "App Downloads",
    description: "Reached by a single consumer app",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Globe,
    value: 3,
    suffix: "",
    label: "Countries in Banking",
    description: "Internet banking in Pakistan, Syria & Bahrain",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Award,
    value: 1,
    suffix: "",
    label: "Peer-Reviewed Paper",
    description: "Spectrum of Engineering Science, 2025",
    color: "from-emerald-500 to-teal-500",
  },
];

const awards: { title: string; year: string; description: string; href?: string }[] = [
  {
    title: "Publication: Resource-Aware ML for Cloud-Edge Task Allocation",
    year: "2025",
    description:
      "A small-scale system and federated-learning implications. Spectrum of Engineering Science, Vol. 3, Issue 9.",
    href: "https://zenodo.org/records/17084703",
  },
  {
    title: "HSE Need-Based Scholarship",
    year: "2016",
    description:
      "Higher Education Society of Pakistan, awarded for academic merit and financial need",
  },
  {
    title: "Prime Minister's Laptop Scheme for Talented Youth",
    year: "Award",
    description:
      "Government of Pakistan, awarded by Karakoram International University for academic performance",
  },
  {
    title: "Academic Reading, Writing & Research Skills",
    year: "2018",
    description:
      "Three-day workshop by the Higher Education Commission of Pakistan",
  },
  {
    title: "Emerging Trends in Technology and Management",
    year: "2019",
    description: "Karakoram International University",
  },
  {
    title: "Huawei Routing and Switching",
    year: "2018",
    description: "KIU Institute of Professional Development",
  },
  {
    title: "Winner - Flutter Karachi Quiz",
    year: "2023",
    description: "First place in Flutter Karachi online quiz competition",
  },
  {
    title: "Flutter Forward Online",
    year: "2023",
    description: "Participated in Google's Flutter Forward event",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Achievements & <span className="gradient-text">Impact</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Results from industry work, research and study
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mt-4" />
          </div>
        </FadeIn>

        {/* Stats Grid */}
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="glass rounded-xl p-6 text-center hover:border-indigo-500/30 transition-all group">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-xs text-gray-400">{stat.description}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Awards */}
        <FadeIn>
          <h3 className="text-xl font-semibold text-center mb-8">
            Publication, Awards & Certificates
          </h3>
        </FadeIn>
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {awards.map((award) => (
            <StaggerItem key={award.title}>
              <div className="glass rounded-xl p-5 hover:border-indigo-500/30 transition-all h-full">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-medium text-indigo-400">
                    {award.year}
                  </span>
                </div>
                <h4 className="font-semibold text-sm mb-1.5">
                  {award.href ? (
                    <a
                      href={award.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-indigo-400 underline underline-offset-2"
                    >
                      {award.title}
                    </a>
                  ) : (
                    award.title
                  )}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {award.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
