export function resolvePublicThumbnail(project: {
  slug: string;
  thumbnail?: string | null;
  updatedAt?: Date | string | null;
}): string | null {
  if (!project?.thumbnail) return null;
  if (project.thumbnail.startsWith("data:")) {
    const version = project.updatedAt
      ? new Date(project.updatedAt).getTime()
      : 1;
    return `/api/projects/thumbnail/${encodeURIComponent(project.slug)}?v=${version}`;
  }
  return project.thumbnail;
}

export function isUnoptimizedThumb(src?: string | null): boolean {
  if (!src) return false;
  return src.startsWith("data:") || src.startsWith("/api/");
}
