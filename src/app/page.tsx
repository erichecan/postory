import { redirect } from "next/navigation";

export default async function Page({ searchParams }: PageProps<"/">) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item !== undefined) query.append(key, item);
    }
  }
  redirect(query.size ? `/zh?${query}` : "/zh");
}
