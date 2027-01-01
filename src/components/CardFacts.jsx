import React from "react";

// Problem / My role / Result list used on project and client-website cards.
const CardFacts = ({ items, className = "" }) => (
  <dl className={`space-y-3 text-sm leading-relaxed ${className}`}>
    {items.map(([label, value]) => (
      <div key={label}>
        <dt className="font-semibold uppercase tracking-wider text-xs text-accent-400">
          {label}
        </dt>
        <dd className="mt-0.5 text-primary-300">{value}</dd>
      </div>
    ))}
  </dl>
);

export default CardFacts;
