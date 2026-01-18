"use client";

import React from "react";

type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

const FooterMiniSupport: React.FC = () => {
  const links: LinkItem[] = [
    { label: "Support", href: "mailto:support@kironx.com" },
    { label: "Request a feature", href: "/feature-request", external: false },
    { label: "Privacy", href: "/privacy-policy", external: false },
    { label: "Terms", href: "/terms", external: false },
  ];

  return (
    <footer
      aria-label="Support and legal"
      className="bg-linear-to-b from-stone-300 to-stone-100 border-t border-stone-900/30 px-6 py-6 w-full pt-2"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="m-0 text-stone-900 font-semibold">Need help?</p>
            <p className="m-0 text-stone-700">
              Email{" "}
              <a
                className="underline underline-offset-4 hover:text-stone-900"
                href="mailto:support@kironx.com"
              >
                support@kironx.com
              </a>{" "}
              — we usually reply fast.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noreferrer" : undefined}
                className="text-sm px-3 py-1 rounded-full border border-stone-900/20 bg-stone-200/50 text-stone-800 hover:bg-stone-200 hover:text-stone-900 transition"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-stone-600">
          <span>© {new Date().getFullYear()} KironX</span>
          <span className="text-stone-500 m-0">
            Built for human growth on X — no spam tactics.
          </span>
          <p className="text-xs text-stone-500 m-0">
            KironX is a product by{" "}
            <span className="font-medium">Cirrondly</span>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterMiniSupport;
