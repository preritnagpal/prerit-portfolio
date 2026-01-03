"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import Image from "next/image";
import { projects } from "@/data/project";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export default function ProjectDetails() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  const project = projects.find((p) => p.slug === slug);

  const imageRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const featureRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const deployRef = useRef<HTMLDivElement>(null);

  const [activeSection, setActiveSection] = useState<string>("image");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: "image", ref: imageRef },
        { id: "stack", ref: stackRef },
        { id: "features", ref: featureRef },
        { id: "details", ref: detailRef },
        { id: "deployment", ref: deployRef },
      ];

      const scrollY = window.scrollY;
      for (const section of sections) {
        const top = section.ref.current?.offsetTop || 0;
        const height = section.ref.current?.offsetHeight || 0;
        if (scrollY >= top - 100 && scrollY < top + height - 100) {
          setActiveSection(section.id);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!project) {
    return <div className="p-6">Project not found.</div>;
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black min-h-screen p-6 sm:p-10 bg-background text-foreground flex gap-8">
      {/* Sidebar Index */}
      <aside className="hidden md:block w-1/4 sticky top-20 h-fit border-r border-muted pr-4">
        <h3 className="text-lg font-semibold mb-4">Index</h3>
        <ul className="space-y-2 text-sm">
          <li className={clsx(activeSection === "image" ? "text-white" : "text-muted-foreground")}>Image</li>
          <li className={clsx(activeSection === "stack" ? "text-white" : "text-muted-foreground")}>Stack Used</li>
          <li className={clsx(activeSection === "features" ? "text-white" : "text-muted-foreground")}>Key Features</li>
          <li className={clsx(activeSection === "details" ? "text-white" : "text-muted-foreground")}>Project Details</li>
          <li className={clsx(activeSection === "deployment" ? "text-white" : "text-muted-foreground")}>Deployment</li>
        </ul>

        <div className="pt-6 space-y-2">
          <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
            <Button variant="default" className="w-full">Live Demo</Button>
          </a>
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="w-full">GitHub</Button>
            </a>
          )}
        </div>
      </aside>

      <div className="flex-1 space-y-10">
        <Button onClick={() => router.back()} variant="ghost" className="cursor-pointer">
          ← Back
        </Button>

        <div>
          <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
          <div ref={imageRef}>
            <Image
              src={project.image}
              alt={project.title}
              width={1000}
              height={600}
              className="rounded-lg shadow-xl object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div ref={stackRef}>
          <h2 className="text-xl font-semibold mb-2">Stack Used:</h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="bg-muted px-3 py-1 text-sm rounded shadow"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div ref={featureRef}>
          <h2 className="text-xl font-semibold mb-2">Key Features:</h2>
          <ul className="list-disc ml-6 text-muted-foreground space-y-1">
            {project.features?.map((feature, index) => (
              <li key={index}>{feature}</li>
            )) || <li>No features listed.</li>}
          </ul>
        </div>

        <div ref={detailRef}>
          <h2 className="text-xl font-semibold mb-2">Project Details:</h2>
          <p className="text-muted-foreground leading-relaxed">
            {project.details}
          </p>
        </div>

        <div ref={deployRef}>
  <h2 className="text-xl font-semibold mb-2">Deployment:</h2>
  <p className="text-muted-foreground leading-relaxed">
    Hosted on <strong>{project.deployment}</strong> with CI/CD from GitHub.
  </p>
</div>

      </div>
    </div>
  );
}
