"use client";

import Link from "next/link";


interface ErrorViewProps {
  statusCode?: number;
  title: string;
  description: string;
  actionText: string;
  onAction?: () => void;
}

export function ErrorView({ statusCode, title, description, actionText, onAction }: ErrorViewProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-950 text-stone-50 p-4">
      <div className="w-full max-w-md text-center space-y-6">
        {statusCode && (
          <h1 className="text-8xl font-bold tracking-tighter text-stone-800">
            {statusCode}
          </h1>
        )}
        <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">
             {title}
            </h2>
            <p className="text-stone-400">
             {description}
            </p>
        </div>
        
        <div className="pt-6">
            {onAction ? (
              <button
                onClick={onAction}
                className="inline-flex items-center justify-center rounded-lg bg-stone-100 px-6 py-3 text-sm font-medium text-stone-950 transition hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 focus:ring-offset-stone-950"
              >
                {actionText}
              </button>
            ) : (
              <Link 
                href="/"
                className="inline-flex items-center justify-center rounded-lg bg-stone-100 px-6 py-3 text-sm font-medium text-stone-950 transition hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 focus:ring-offset-stone-950"
              >
                {actionText}
              </Link>
            )}
        </div>
      </div>
    </div>
  );
}
