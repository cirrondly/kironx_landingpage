"use client";

import { ErrorView } from "../components/ErrorView";import "./globals.css";
export default function NotFound() {
  return (
    <html lang="en-US">
      <head>
        <title>Page not found | KironX</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon" type="image/png" sizes="64x64" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon" sizes="64x64" />
      </head>
      <body className="bg-stone-950 text-stone-50 font-instrument">
        <ErrorView 
           statusCode={404}
           title="Page not found"
           description="The page you are looking for does not exist."
           actionText="Back to Home"
        />
      </body>
    </html>
  );
}
