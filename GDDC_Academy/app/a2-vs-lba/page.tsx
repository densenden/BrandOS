import { redirect } from "next/navigation";

// PRD 81 §3.5 requires `/a2-vs-lba`. The detailed content lives under
// `/help/lba-vs-a2` to keep help-hub navigation consistent.
export default function A2vsLbaRedirect() {
  redirect("/help/lba-vs-a2");
}
