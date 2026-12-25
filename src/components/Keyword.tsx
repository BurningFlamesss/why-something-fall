import React from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { keywords } from "#/constant/explorable.tsx";

export function KeywordRenderer({
	title,
	use_keyword
}: {
	title: string;
	use_keyword: Array<[string, string]>
}) {
	const text_array = title.split(" ")
	return text_array.map((text, i) => {
		return use_keyword.map(([identify, keyword_target], j) => {
			if (text === identify) {
				return <Keyword key={`${i}-${j}`} title={`${text} `}>{keywords[keyword_target]}</Keyword>
			} else {
				return text + " "
			}
		})
	})
}

function Keyword({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<Tooltip>
			<TooltipTrigger className="border-b-3 border-dotted border-green-400 cursor-pointer">{title}</TooltipTrigger>
			<TooltipContent>{children}</TooltipContent>
		</Tooltip>
	);
}