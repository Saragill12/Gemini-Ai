import Image from "next/image";
import Sidebar from '@/app/component/Sidebar'
import GeminiBody from '@/app/component/GeminiBody'

export default function Home() {
  return (
    <div className="flex contain">
<Sidebar/>
      <GeminiBody />
    </div>
  );
}
