export const metadata = {
  title: 'Mortgage Health Solutions',
  description: 'Home loans made simple. Guiding you from application to approval.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased text-slate-800">
        {children}
      </body>
    </html>
  );
}
