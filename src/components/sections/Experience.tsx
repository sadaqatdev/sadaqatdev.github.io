"use client";

import { FadeIn } from "@/components/ui/motion";
import { MapPin, Calendar, Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Neuronix Technologies (Pvt.) Ltd.",
    location: "Islamabad, Pakistan (Remote)",
    role: "Senior Software Engineer (Flutter)",
    period: "Dec 2025 - Present",
    highlights: [
      "Migrating the Tabsera Quran application from separate native Android and iOS codebases to a unified Flutter codebase",
      "Developed core features including the Quran Mushaf interface, audio recitation, Tafseer and multilingual support",
      "Migrated locally stored user data from legacy Room SQLite and SharedPreferences to Hive and SQLite",
      "Integrated Firebase Authentication, Firestore, Analytics, Crashlytics and Cloud Messaging alongside REST APIs",
      "Developing Python backend systems and services that support the mobile application",
      "Working on Tarteel AI for detecting and correcting mistakes in Quran recitation",
    ],
  },
  {
    company: "Micro Finance Software & Systems (MFSYS)",
    location: "Islamabad, Pakistan",
    role: "Senior Software Engineer (Flutter)",
    period: "Jun 2022 - Feb 2025",
    highlights: [
      "Developed mobile applications covering CRM, loans, deposits and transactions, including dynamic interfaces driven by a custom portal",
      "Built an internet banking application supporting transactions, statements, beneficiary management and account opening, deployed for users in Pakistan, Syria and Bahrain",
      "Implemented secure storage, AES encryption, Dio interceptors and WebSocket-based capabilities",
      "Worked on online and offline workflows in collaboration with UI/UX designers",
    ],
  },
  {
    company: "Raccoon Tech",
    location: "Islamabad, Pakistan",
    role: "Software Engineer",
    period: "Feb 2020 - Jun 2022",
    highlights: [
      "Developed features for consumer mobile applications, including an application that reached more than five million downloads",
      "Built photo-editing, voice-changing and music-related products, with image compression, QR scanning, text editing and gallery features",
      "Worked on on-device machine-learning features and mobile media workflows using Flutter Canvas, Dart image-processing libraries and FFmpeg",
      "Integrated AdMob, Facebook Ads and in-app subscriptions to support application monetisation",
      "Built backend services in Python and PyTorch, including face recognition using the FaceNet model",
    ],
  },
  {
    company: "SoftLinks FZCO",
    location: "Dubai, UAE (Remote)",
    role: "Flutter Developer",
    period: "Sep 2019 - Jan 2020",
    highlights: [
      "Developed a 2D Ludo game with custom board and token rendering, animations, turn-based logic and multiplayer gameplay",
      "Built features for Ajwae, a social platform with real-time messaging using Socket.IO",
      "Developed features for the Twaweza Delivery application, integrating a smart-card reader, a printing SDK and QR-code scanning",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Six years of shipping mobile, backend and machine-learning software across fintech, consumer and education products
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mt-4" />
          </div>
        </FadeIn>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <FadeIn key={exp.company + exp.period} delay={index * 0.1}>
                <div className="relative pl-8 sm:pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-0 sm:left-8 top-1 -translate-x-1/2 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-indigo-500/20" />

                  <div className="glass rounded-xl p-6 hover:border-indigo-500/30 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-indigo-400 font-medium mt-0.5">
                          <Briefcase className="w-4 h-4" />
                          {exp.company}
                        </div>
                      </div>
                      <div className="flex flex-col sm:items-end gap-1 text-sm shrink-0">
                        <span className="flex items-center gap-1.5 text-gray-300">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5 text-gray-500">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-gray-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60 mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
