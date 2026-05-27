import "./globals.css";
export const metadata = { title: "NodeTracker", description: "A personal dashboard for discovering, bookmarking, and tracking decentralized apps and nodes on peer-to-peer networks like Freenet." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
