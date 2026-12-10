
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  pathwaySessionConfig,
  verifyPathwaySession,
} from "@/lib/auth";

import { developerPathway } from "@/data/pathways/developer";
import DeveloperPathwayClient from "@/components/pathway/DeveloperPathwayClient";

export const instant = false;

export default async function DeveloperPathwayPage() {
  const cookieStore = await cookies();

  const token = cookieStore.get(pathwaySessionConfig.name)?.value;

  const hasAccess = await verifyPathwaySession(token);

  if (!hasAccess) {
    redirect("/");
  }

  return <DeveloperPathwayClient pathway={developerPathway} />;
}
