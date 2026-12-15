import Link from "next/link";
import { PlayLink } from "@/components/PlayLink";

type Props = { className?: string; children?: React.ReactNode; page?: boolean; where?: string };

// Goes straight to the store, or to the /get page when `page` is set.
export function DownloadButton({ className = "btn btn--accent", children = "Get the Android app", page = false, where = "button" }: Props) {
  if (!page) {
    return <PlayLink className={className} where={where}>{children}</PlayLink>;
  }
  return <Link className={className} href="/get">{children}</Link>;
}
