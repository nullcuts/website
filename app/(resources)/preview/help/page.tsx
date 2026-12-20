import { redirect } from "next/navigation";
import { studioHelpUrl } from "@/lib/studio-url";

export default function Page() {
  redirect(studioHelpUrl);
}
