import type { ReactNode } from "react";
import { keywords } from "#/constant/explorable.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

function escapeRegExp(value: string) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function KeywordRenderer({
	title,
	use_keyword,
}: {
	title: string;
	use_keyword: Array<[string, string]>;
}) {
	if (!title) return null;

	const entries = use_keyword.filter(([identify]) => identify.length > 0);
	if (entries.length === 0) return <>{title}</>;

	const lookup = new Map(entries);
	
	const sorted = [...entries].sort((a, b) => b[0].length - a[0].length);
	const pattern = new RegExp(
		`(${sorted.map(([identify]) => escapeRegExp(identify)).join("|")})`,
		"g",
	);

	const parts: ReactNode[] = [];
	let lastIndex = 0;

	for (const match of title.matchAll(pattern)) {
		const index = match.index ?? 0;
		const matched = match[0];
		const target = lookup.get(matched);

		if (index > lastIndex) {
			parts.push(title.slice(lastIndex, index));
		}

		if (target) {
			parts.push(
				<Keyword key={`${index}-${matched}`} title={matched}>
					{keywords[target]}
				</Keyword>,
			);
		} else {
			parts.push(matched);
		}

		lastIndex = index + matched.length;
	}

	if (lastIndex < title.length) {
		parts.push(title.slice(lastIndex));
	}

	return <>{parts}</>;
}

function Keyword({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<Tooltip>
			<TooltipTrigger className="border-b-3 border-dotted border-green-400 cursor-pointer">
				{title}
			</TooltipTrigger>
			<TooltipContent>{children}</TooltipContent>
		</Tooltip>
	);
}
