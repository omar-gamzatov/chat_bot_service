import type { ReactNode } from "react";

export const metadata = {
  title: "Next.js in Docker (HMR)",
  description: "Dev setup with docker-compose and hot reload"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
