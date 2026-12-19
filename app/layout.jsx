import './globals.css';
export const metadata = { title: 'The Web Time Machine — An Interactive Web History', description: 'An interactive museum of how the web looked, felt and worked from its first page to 2026.' };
export const viewport = { themeColor: '#f6f2e7' };
export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
