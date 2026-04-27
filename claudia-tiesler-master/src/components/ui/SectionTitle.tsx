import { FC, ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  color?: "default" | "light";
  children?: ReactNode;
  className?: string;
}

const SectionTitle: FC<SectionTitleProps> = ({
  title,
  subtitle,
  centered = false,
  color = "default",
  children,
  className = "",
}) => {
  return (
    <div
      className={`space-y-3 mb-8 ${
        centered ? "text-center mx-auto" : ""
      } ${className}`}
    >
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-heading font-bold ${
          color === "light" ? "text-white" : "text-text"
        }`}
      >
        {title}
      </h2>
      
      {subtitle && (
        <p
          className={`text-base sm:text-lg ${
            color === "light" ? "text-white/80" : "text-text-light"
          }`}
        >
          {subtitle}
        </p>
      )}
      
      <div
        className={`h-1 w-20 sm:w-24 rounded ${
          color === "light" ? "bg-white" : "bg-primary"
        } ${centered ? "mx-auto" : ""}`}
      ></div>
      
      {children}
    </div>
  );
};

export default SectionTitle; 