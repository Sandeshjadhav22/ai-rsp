export function MainFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <p className="text-center text-xs font-medium text-gray-500">
          AI RFP Manager © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
