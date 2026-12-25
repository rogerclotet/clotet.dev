"use client";

import {
	SiAppstore,
	SiGithub,
	SiGitlab,
	SiGoogleplay,
} from "@icons-pack/react-simple-icons";
import { ExternalLink } from "lucide-react";
import type { ReactNode, SyntheticEvent } from "react";
import { useTranslations } from "@/lib/i18n/provider";
import type { Project } from "@/lib/projects/projects";

const ignoreTileClick = (event: SyntheticEvent) => {
	event.stopPropagation();
};

function ProjectLink({
	href,
	children,
}: {
	href?: string | null;
	children: ReactNode;
}) {
	if (!href) return null;
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="flex items-center gap-2 whitespace-nowrap"
			onPointerDown={ignoreTileClick}
			onClick={ignoreTileClick}
		>
			{children}
		</a>
	);
}

export default function ProjectLinks({ project }: { project: Project }) {
	const t = useTranslations();
	const RepoIcon = project.repo?.includes("github.com") ? SiGithub : SiGitlab;

	return (
		<div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
			{(project.appStore || project.playStore) && (
				<div className="flex gap-4 sm:gap-6">
					<ProjectLink href={project.appStore}>
						<SiAppstore size={16} aria-hidden="true" />
						App Store
					</ProjectLink>
					<ProjectLink href={project.playStore}>
						<SiGoogleplay size={16} aria-hidden="true" />
						Google Play
					</ProjectLink>
				</div>
			)}
			{(project.link || project.repo) && (
				<div className="flex gap-4 sm:gap-6">
					<ProjectLink href={project.link}>
						<ExternalLink size={16} aria-hidden="true" />
						{t.website}
					</ProjectLink>
					<ProjectLink href={project.repo}>
						<RepoIcon size={16} aria-hidden="true" />
						{t.sourceCode}
					</ProjectLink>
				</div>
			)}
		</div>
	);
}
