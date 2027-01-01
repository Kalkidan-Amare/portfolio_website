import Link from "next/link";
import { FileText } from "lucide-react";
import { Button, type ButtonProps } from "./button";

/** The résumé is shared on request, so this leads to the contact section. */
export function ResumeButton(props: Omit<ButtonProps, "asChild" | "children">) {
  return (
    <Button asChild {...props}>
      <Link href="/#contact">
        <FileText className="size-4" /> Ask for my resume
      </Link>
    </Button>
  );
}
