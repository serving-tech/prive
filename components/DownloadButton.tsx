import Link from "next/link";
import { site } from "@/content/site";

type Props = { className?: string; children?: React.ReactNode; page?: boolean };

// Goes straight to the store, or to the /get page when `page` is set.
export function DownloadButton({ className = "btn btn--accent", children = "Get the Android app", page = false }: Props) {
  if (!page) {
    return <a className={className} href={site.downloadUrl}>{children}</a>;
  }
  return <Link className={className} href="/get">{children}</Link>;
}
