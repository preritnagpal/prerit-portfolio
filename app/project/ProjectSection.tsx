/* eslint-disable react/no-unescaped-entities */

"use client";

import { useState, useMemo } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import { projectData } from "@/data/allproject";
import Image from "next/image";
import { ScrollArea } from "@/app/components/ui/scroll-area";

const filters = ["All", "Major Project", "Mini Project", "Internship Project"];

export default function ProjectPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const projectCounts = useMemo(() => {
    return projectData.reduce(
      (acc, project) => {
        acc["All"] += 1;
        acc[project.type] = (acc[project.type] || 0) + 1;
        return acc;
      },
      {
        All: 0,
        "Major Project": 0,
        "Mini Project": 0,
        "Internship Project": 0,
      } as Record<string, number>
    );
  }, []);

  const filteredProjects = useMemo(() => {
    return projectData.filter((project) => {
      const matchesFilter = activeFilter === "All" || project.type === activeFilter;
      const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black py-12 px-4 sm:px-6 md:px-8 lg:px-20 bg-background text-foreground">
      {/* Mobile Header - Shows only on small screens */}
      <div className="lg:hidden mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">My Projects</h1>
        <div className="flex overflow-x-auto gap-2 pb-2 -mx-1 hide-scrollbar">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              className={`whitespace-nowrap px-3 py-1 text-sm rounded-full flex-shrink-0 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                  : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter} ({projectCounts[filter]})
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        {/* Sidebar - Shows on lg screens and above */}
        <div className="hidden lg:block">
          <div className="sticky top-20 p-4 border border-muted rounded-lg bg-muted/20 space-y-6">
            <Input
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Filter Buttons */}
            <div className="space-y-2">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "default" : "ghost"}
                  className={`w-full justify-between px-4 py-2 font-medium rounded-lg transition-all ${
                    activeFilter === filter
                      ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                      : "hover:bg-muted"
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  <span>{filter}</span>
                  <span className="text-sm font-semibold">
                    {projectCounts[filter]}
                  </span>
                </Button>
              ))}
            </div>

            <h4 className="text-lg font-semibold mb-4">Quote</h4>
            <div className="text-base italic text-muted-foreground">
              "From fixing bugs to shipping ideas — each project reflects a step in my growth."
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <ScrollArea className="lg:col-span-3 h-[calc(100vh-180px)] sm:h-[75vh] pr-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-muted rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative w-full aspect-video mb-3 rounded overflow-hidden">
                  <Image
                    src={project.image || "/fallback.png"}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                    className="object-cover"
                    priority={i < 6}
                  />
                </div>

                <h3 className="text-lg font-semibold mb-2 line-clamp-1">{project.title}</h3>
                <p className="text-sm mb-1 text-muted-foreground">Type: {project.type}</p>
                <p className="text-sm mb-3 text-muted-foreground line-clamp-1">
                  Stack: {project.stack.join(", ")}
                </p>

                <div className="flex justify-between items-center gap-2">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button size="sm" variant="outline" className="px-4 py-2 cursor-pointer">
                      Preview
                    </Button>
                  </a>

                  <Link href={`/project/${project.slug}`}>
                    <Button size="sm" variant="outline" className="px-4 py-2 cursor-pointer">
                      Details
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </section>
  );
}