import React from "react";

export default function Footer({ copyrightText }) {
  return (
    <footer className="mt-8 bg-gray-900 text-gray-300 py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>{copyrightText}</div>
        <div className="text-sm">Built with ❤️ by Neorox Team</div>
      </div>
    </footer>
  );
}
