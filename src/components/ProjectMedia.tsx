import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";
import dimensions from "../data/media.json";

export function ProjectMedia({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  const source = project.imageUrl;
  const size = (
    dimensions as Record<string, { width: number; height: number }>
  )[source];
  useEffect(() => {
    // A failed request can finish before React hydrates static HTML.
    if (image.current?.complete && image.current.naturalWidth === 0)
      setFailed(true);
  }, []);
  return (
    <div
      className={`project-media media-${project.visual}${failed ? " media-unavailable" : ""}`}
    >
      {failed ? (
        <p>
          <span className="mono">Project preview</span>
          <strong>{project.title}</strong>
          <span>Image unavailable. Read the project details below.</span>
        </p>
      ) : (
        <img
          ref={image}
          src={source}
          alt={project.imageAlt ?? `${project.title} — project interface`}
          width={size?.width}
          height={size?.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
