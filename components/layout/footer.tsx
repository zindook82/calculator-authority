export default function Footer() {
  return (
    <footer className="border-t mt-10">
      <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Calculator Authority. All rights reserved.
      </div>
    </footer>
  );
}
