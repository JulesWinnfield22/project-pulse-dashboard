import { Team } from "@/types";
import { getApi } from "@/utils/utils";

export const projectApi = getApi("/team");

export function getTeams(params?: Record<string, string>) {
  return projectApi.get<Team[]>("", {
    params: params ?? {},
  });
}
