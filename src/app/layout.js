
import { icons } from "lucide-react";
import "./globals.css";
import { AosInit } from "./_components/AosInit";


export const metadata = {
  title: "Veterinária PetCare",
  description: "Site de veterinária fictício criado com Next.js e TailwindCSS",
  icons:{
    icon: "/icone.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <AosInit/>
      </body>
    </html>
  );
}
