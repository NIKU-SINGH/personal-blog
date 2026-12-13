import React from "react";
import HomeLink from "./HomeLink";

interface PageHeaderProps {
  title: React.ReactNode;
  meta?: React.ReactNode; // date or period, shown on the right
}

export default function PageHeader({ title, meta }: PageHeaderProps) {
  return (
    <>
      <HomeLink />
      {/* On narrow screens the name sits above the title, so leave a line for it */}
      <header className="flex items-baseline justify-between gap-4 pt-7 min-[860px]:pt-0 mb-8 text-sm leading-5">
        <h1 className="font-medium text-gray-900">{title}</h1>
        {meta && <span className="shrink-0 text-gray-400">{meta}</span>}
      </header>
    </>
  );
}
