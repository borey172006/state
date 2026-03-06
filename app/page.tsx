import Image from "next/image";
import Card from "./components/card";
import TextCard from "./components/text-card";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <main>
        <Card/>
        <TextCard/>
      </main>
    </div>
  );
}
