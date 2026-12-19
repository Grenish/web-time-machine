import './globals.css';
export const metadata = { title: 'The Internet Timeline · 1960s–2026', description: 'A chronological Internet history from packet switching and ARPANET through TCP/IP, the Web, broadband, mobile, cloud and 2026.' };
export const viewport = { themeColor: '#f6f5ef' };
export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
