import Image from 'next/image';

export default function Metallictorus() {
  return (
    <Image
      src="https://placehold.co/500x500.png"
      alt="Metallic Torus"
      width={500}
      height={500}
      className="animate-spin-slow"
      data-ai-hint="abstract graphic"
    />
  );
}
