"use client";

import Image from "next/image";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { useLocale, useTranslations } from "@/lib/i18n/provider";
import type { Project } from "@/lib/projects/projects";
import { cn } from "@/lib/utils";
import CategoryIcon from "./category-icon";
import ProjectLinks from "./project-links";
import ProjectPreview from "./project-preview";

export default function ProjectDialog({
	project,
	className,
	open,
	onOpenChange,
}: {
	project: Project;
	className?: string;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
}) {
	const locale = useLocale();
	const t = useTranslations();

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogTrigger asChild>
				<div className="h-full">
					<ProjectPreview
						project={project}
						className={cn("flex h-full cursor-pointer flex-col", className)}
					/>
				</div>
			</DialogTrigger>
			<DialogContent
				className="gap-0"
				closeLabel={t.close}
				aria-describedby={undefined}
			>
				<DialogHeader>
					<DialogTitle className="text-2xl text-[hsl(var(--primary-foreground))]">
						{project.title}
					</DialogTitle>
				</DialogHeader>
				<div className="flex flex-col project">
					<div className="text-muted-foreground flex flex-row items-center gap-2">
						{t.categories[project.category]}
						<CategoryIcon category={project.category} />
						{project.date.toLocaleDateString(locale, {
							month: "long",
							year: "numeric",
							timeZone: "UTC",
						})}
					</div>
					{/* biome-ignore lint/security/noDangerouslySetInnerHtml: server-generated markdown HTML */}
					<div dangerouslySetInnerHTML={{ __html: project.content }} />
					<Image
						src={project.image}
						alt={project.title}
						width={500}
						height={300}
						className="mx-auto"
					/>
				</div>
				<DialogFooter>
					<ProjectLinks project={project} />
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
