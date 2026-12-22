import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/red-hat-mono";
import "@/styles/globals.css";
import archivo from "@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { themeInitScript } from "@/lib/theme";

/** `<html>` and `<head>` of every page: styles, fonts and the theme, set before the first paint. */
export function Document({ lang, children }: { lang: string; children: ReactNode }) {
  preload(archivo, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html lang={lang} suppressHydrationWarning>
      {/* Rendered by a root layout (App Router), where a plain <head> is supported. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
