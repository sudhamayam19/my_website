import { requireAdmin } from "@/lib/admin-access";
import { StoryAdmin } from "@/components/admin/StoryAdmin";

export default async function AdminStoryPage() {
  await requireAdmin("/admin/story");
  return <StoryAdmin />;
}
