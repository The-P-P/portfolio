import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="pt">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#0f0c29] text-white">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="mt-4 text-lg text-gray-400">Page not found</p>
        <Link
          href="/pt"
          className="mt-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-3 text-sm font-medium"
        >
          Back to home
        </Link>
      </body>
    </html>
  );
}
