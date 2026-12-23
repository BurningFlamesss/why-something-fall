import React from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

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

export default Keyword;
