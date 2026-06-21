"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export default function ProjectsClient({ projects }: { projects: any[] }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">Portfolio</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">Our Projects</h1>
            <p className="text-lg text-slate-600">
              Explore how we've helped organizations worldwide overcome language barriers and achieve global success.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Tabs value={filter} onValueChange={(v: string | null) => setFilter(v ?? "All")} className="mb-10">
            <TabsList className="flex-wrap justify-center">
              {categories.map((cat) => (
                <TabsTrigger key={cat} value={cat}>{cat}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project: any, i: number) => (
              <Card key={i} className="glass-card overflow-hidden group">
                <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <Badge variant="secondary" className="mb-2 text-xs">{project.category}</Badge>
                  <h3 className="font-semibold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-slate-500 mb-4">{project.description}</p>
                  <div className="space-y-1">
                    {project.highlights.map((h: string) => (
                      <div key={h} className="flex items-center gap-2 text-xs text-slate-600">
                        <FontAwesomeIcon icon={faCheck} className="size-2.5 text-[#0d9488]" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
