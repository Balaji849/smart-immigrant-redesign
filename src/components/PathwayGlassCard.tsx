import Image from "next/image";
import { VISA_PATHWAYS, type PathwayId } from "@/data/visaPathways";
import styles from "./VisaPathways.module.css";

export default function PathwayGlassCard({ pathwayId }: { pathwayId: PathwayId }) {
  return (
    <div className={styles.glass} aria-hidden="true">
      {VISA_PATHWAYS.map(({ id }) => (
        <Image
          key={id}
          src={`/images/visa-pathways/${id}.webp`}
          width={660}
          height={880}
          alt=""
          className={id === pathwayId ? styles.visible : undefined}
        />
      ))}
    </div>
  );
}
