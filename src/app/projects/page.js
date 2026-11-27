"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProjectsPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/?view=projects");
  }, [router]);

  return (
    <div style={{ background: "#0c0c0c", width: "100vw", height: "100vh" }} />
  );
}
