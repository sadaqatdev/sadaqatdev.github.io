"use client";

import { FadeIn } from "@/components/ui/motion";
import {
  Smartphone,
  Brain,
  Landmark,
  Cloud,
  Shield,
  Cpu,
} from "lucide-react";

const focusAreas = [
  {
    icon: Brain,
    title: "On-Device AI & Perception",
    description:
      "Real-time face identification and YOLO-based object detection and tracking that run on mobile and edge hardware, within tight latency and memory budgets.",
  },
  {
    icon: Smartphone,
    title: "Mobile Engineering",
    description:
      "Flutter for Android and iOS plus native Android, including a full native-to-Flutter migration.",
  },
  {
    icon: Landmark,
    title: "Fintech & Banking",
    description:
      "Internet banking, CRM, loans, deposits and transactions for users in Pakistan, Syria and Bahrain.",
  },
  {
    icon: Cloud,
    title: "Backend & Cloud",
    description:
      "Python services, REST APIs, Firebase and AWS Amplify behind the apps I ship.",
  },
  {
    icon: Shield,
    title: "Security",
    description:
      "Secure storage, AES encryption, Dio interceptors and WebSockets for sensitive financial data.",
  },
  {
    icon: Cpu,
    title: "Embedded & Edge Systems",
    description:
      "Sensor and actuator integration on Arduino and Raspberry Pi, and resource-aware ML for cloud-edge task allocation, the subject of my peer-reviewed publication.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <FadeIn direction="left">
            <div className="space-y-5">
              <p className="text-gray-200 leading-relaxed text-lg">
                Senior Software Engineer with{" "}
                <span className="text-indigo-400 font-semibold">six years</span> of
                industry experience across mobile, backend and applied machine
                learning.
              </p>
              <p className="text-gray-300 leading-relaxed text-base">
                I have built{" "}
                <strong className="text-gray-100">internet banking</strong> used in
                Pakistan, Syria and Bahrain, consumer apps including one with more
                than{" "}
                <span className="text-indigo-400 font-semibold">5 million downloads</span>,
                and <strong className="text-gray-100">Python and PyTorch</strong>{" "}
                backend services such as FaceNet-based face recognition. Today I am
                migrating the Tabsera Quran app from native Android and iOS to a
                single Flutter codebase and building the Python services behind it.
              </p>
              <p className="text-gray-300 leading-relaxed text-base">
                My focus is real-time, efficient AI that runs where the data is:
                robot perception, embodied AI, edge intelligence and embedded
                cyber-physical systems. I am the author of a peer-reviewed paper on{" "}
                <a
                  href="https://zenodo.org/records/17084703"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 font-semibold hover:underline"
                >
                  resource-aware machine learning for cloud-edge task allocation
                </a>
                .
              </p>
              <div className="pt-4">
                <div className="glass rounded-xl p-4 inline-flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <Landmark className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Education</div>
                    <div className="text-sm font-medium">
                      BS Information Technology &mdash; Karakoram International University (2016&ndash;2020)
                    </div>
                    <div className="text-xs text-gray-500">GPA: 3.66 / 4.00</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {focusAreas.map((area, index) => (
                <div
                  key={area.title}
                  className={`glass rounded-xl p-5 hover:border-indigo-500/30 transition-all group ${
                    index === 0 || index === 5 ? "sm:col-span-2" : ""
                  }`}
                >
                  <area.icon className="w-8 h-8 text-indigo-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold mb-1.5">{area.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
