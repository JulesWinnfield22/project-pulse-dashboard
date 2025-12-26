import { Project } from "@/types";
import { getApi } from "@/utils/utils";

export const projectApi = getApi("/projects");

export function getProjects(params?: Record<string, string>) {
  return projectApi.get<Project[]>("", {
    params: params ?? {},
  });
}

