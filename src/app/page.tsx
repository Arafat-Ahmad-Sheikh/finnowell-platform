"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldCheck,
  Zap,
  FileCheck2,
  TrendingUp,
  Building2,
  Quote,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import Image from "next/image";
import heroBackground from "/public/images/hero-background.jpg";
import { Parallax } from "@/components/layout/parallax";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const main = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.batch(".fade-in", {
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, stagger: 0.15, overwrite: true }),
        onLeaveBack: (batch) => gsap.set(batch, { autoAlpha: 0, overwrite: true }),
        start: "top 80%",
      });
    }, main);
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col" ref={main}>
      <Navbar />
      <main className="flex-1">
        <section className="relative border-b">
          <Parallax speed={-0.5}>
            <Image
              src={heroBackground}
              alt="Modern building"
              className="object-cover -z-10 h-[120vh] w-full"
              priority
              placeholder="blur"
            />
          </Parallax>
          <div className="absolute inset-0 -z-10 bg-black/70" />
          <div className="absolute inset-0 container flex items-center">
            <div className="max-w-3xl text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                B2B Lending Platform
              </div>
              <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight">
                Unlocking Capital for Ambitious Businesses
              </h1>
              <p className="mt-5 text-lg text-white/80 max-w-2xl">
                Finnowell provides seamless access to capital for businesses to grow and scale. Our digital platform makes applications fast, transparent, and hassle-free.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/register">
                    Apply for a loan <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#how">How it works</Link>
                </Button>
              </div>
              <dl className="mt-12 grid grid-cols-3 gap-6 max-w-xl">
                {[
                  { k: "100% Digital", v: "Online application" },
                  { k: "Fast & Easy", v: "Quick turn around" },
                  { k: "Secure", v: "Safe & secure" },
                ].map((s) => (
                  <div key={s.v}>
                    <dt className="text-2xl font-semibold">{s.k}</dt>
                    <dd className="text-xs text-white/80 mt-1">
                      {s.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="container py-20">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Working Capital",
                desc: "Access flexible financing to cover payroll, inventory, and operational expenses.",
              },
              {
                icon: Building2,
                title: "Expansion",
                desc: "Secure funding for new locations, equipment, or other growth opportunities.",
              },
              {
                icon: ShieldCheck,
                title: "Secure by Design",
                desc: "Your data is protected with bank-grade encryption and secure document handling.",
              },
            ].map((f) => (
              <Card key={f.title} className="fade-in invisible">
                <CardContent className="p-6">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="how" className="border-y bg-secondary/40 py-20">
          <div className="container">
            <div className="max-w-2xl fade-in invisible">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                A loan workflow built for operators
              </h2>
              <p className="mt-3 text-muted-foreground">
                Four steps from sign-up to disbursal. No branch visits, no
                paperwork shuffles.
              </p>
            </div>
            <ol className="mt-12 grid md:grid-cols-4 gap-6">
              {[
                { t: "Register your business", d: "GST, PAN, turnover, address." },
                { t: "Apply for a loan", d: "Amount, tenure, purpose, notes." },
                { t: "Upload documents", d: "GST cert, ITR, bank statements." },
                { t: "Get a decision", d: "Track status in your dashboard." },
              ].map((s, i) => (
                <li
                  key={s.t}
                  className="relative fade-in invisible"
                  style={{ "--stagger": i } as React.CSSProperties}
                >
                  <div className="text-xs text-muted-foreground">
                    Step {i + 1}
                  </div>
                  <div className="mt-2 font-semibold">{s.t}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="container py-20">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Instant pre-checks",
                desc: "We validate GST + PAN format the moment you type them.",
              },
              {
                icon: FileCheck2,
                title: "Document workspace",
                desc: "Drag-and-drop, progress, previews, and version-safe storage.",
              },
              {
                icon: ShieldCheck,
                title: "Role-based access",
                desc: "Separate dashboards for businesses and reviewing admins.",
              },
            ].map((f) => (
              <Card key={f.title} className="fade-in invisible">
                <CardContent className="p-6">
                  <f.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-t bg-card">
        </section>

        <section className="container py-20">
          <Card className="bg-primary text-primary-foreground fade-in invisible">
            <CardContent className="p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold">
                  Ready to fund your next move?
                </h3>
                <p className="mt-2 text-primary-foreground/80">
                  Create a free business account in under two minutes.
                </p>
              </div>
              <Button asChild size="lg" variant="secondary">
                <Link href="/register">
                  Get started <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
}
