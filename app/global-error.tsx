"use client";

import { ErrorView } from "../components/ErrorView";
import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-US">
      <head>
        <title>Something went wrong | KironX</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon" type="image/png" sizes="64x64" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon" sizes="64x64" />
      </head>
      <body className="bg-stone-950 text-stone-50 font-instrument">
        <ErrorView 
           statusCode={500}
           title="Something went wrong"
           description="A critical error occurred."
           actionText="Try Again"
           onAction={() => reset()}
        />
      </body>
    </html>
  );
}
