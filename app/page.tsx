import { Invite } from "@/components/Invite";
import { audioUrl, videoUrl } from "@/lib/media";

export default function Home() {
  return (
    <Invite
      videoUrl={videoUrl}
      audioUrl={audioUrl}
      posterUrl="/poster.jpg"
    />
  );
}