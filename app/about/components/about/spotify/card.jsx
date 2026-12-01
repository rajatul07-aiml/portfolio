import React from "react";

const Card = () => {
	return (
		<div className="mt-4 flex justify-start w-full">
			<div className="relative w-full mb-8 flex items-center justify-between gap-3 border-2 border-gray-500 p-4 rounded-lg backdrop-filter backdrop-blur-lg bg-white bg-opacity-30">
				<div className="z-10 flex items-center gap-3">
					<span className="relative flex h-3 w-3 shrink-0">
						<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
						<span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
					</span>
					<p className="font-semibold text-gray-900">
						Open to Opportunities / Collaborations
					</p>
				</div>
				<span className="text-xs font-medium uppercase tracking-wider text-gray-500 hidden sm:inline">
					Available
				</span>
			</div>
		</div>
	);
};

export default Card;
