import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_PROJECTS, Project } from "@/lib/config";

// In-memory data store for projects on the server side
// This prevents disk-watch rebuild triggers and works instantly in containerized runtimes
let serverProjects: Project[] = [...DEFAULT_PROJECTS];

export async function GET() {
  return NextResponse.json({ success: true, projects: serverProjects });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, project, id } = body;

    if (action === "add") {
      const generatedId = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `project-${Date.now()}`;
      const newProject: Project = {
        ...project,
        id: generatedId,
        slug: generatedId,
        description: project.shortDescription || project.description || '',
        longDescription: project.fullDescription || project.longDescription || '',
        published: true,
        featured: project.featured || false,
        createdAt: new Date().toISOString(),
      };
      // Check for duplicate ID
      if (serverProjects.some(p => p.id === newProject.id)) {
        newProject.id = `${newProject.id}-${Date.now().toString().slice(-4)}`;
        newProject.slug = newProject.id;
      }
      serverProjects.push(newProject);
      return NextResponse.json({ success: true, project: newProject, projects: serverProjects });
    }

    if (action === "edit") {
      const index = serverProjects.findIndex(p => p.id === id);
      if (index === -1) {
        return NextResponse.json({ success: false, error: "Project not found" }, { status: 404 });
      }
      const updatedProject = {
        ...serverProjects[index],
        ...project,
        description: project.shortDescription || project.description || serverProjects[index].description,
        longDescription: project.fullDescription || project.longDescription || serverProjects[index].longDescription,
        // Preserve original createdAt date
        createdAt: serverProjects[index].createdAt || new Date().toISOString(),
      };
      serverProjects[index] = updatedProject;
      return NextResponse.json({ success: true, project: serverProjects[index], projects: serverProjects });
    }

    if (action === "delete") {
      serverProjects = serverProjects.filter(p => p.id !== id);
      return NextResponse.json({ success: true, projects: serverProjects });
    }

    if (action === "toggle-publish") {
      const index = serverProjects.findIndex(p => p.id === id);
      if (index !== -1) {
        serverProjects[index].published = !serverProjects[index].published;
      }
      return NextResponse.json({ success: true, projects: serverProjects });
    }

    if (action === "toggle-featured") {
      const index = serverProjects.findIndex(p => p.id === id);
      if (index !== -1) {
        serverProjects[index].featured = !serverProjects[index].featured;
      }
      return NextResponse.json({ success: true, projects: serverProjects });
    }

    if (action === "reset") {
      serverProjects = [...DEFAULT_PROJECTS];
      return NextResponse.json({ success: true, projects: serverProjects });
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
