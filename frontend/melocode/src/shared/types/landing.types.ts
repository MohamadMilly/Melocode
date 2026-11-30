import type { LucideProps } from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

type LandingIcon = ForwardRefExoticComponent<
  Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
>;

export type LandingContent = {
  icon: LandingIcon;
  title: string;
  description: string;
};

export type Feature = LandingContent & {
  image: string;
  imageAlt?: string;
};

export type TeachingPrinciple = LandingContent;
