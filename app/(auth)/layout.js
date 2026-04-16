import connectMongo from "@/services/mongo";
import "../globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "StaySwift",
  description: "One Place Stop for Hospitability",
};

export default async function RootLayout({ children }) {
  await connectMongo();
  return (
    <html lang="en">
      <body>
        <Navbar sideMenu={false} />
        <main>{children}</main>
      </body>
    </html>
  );
}
