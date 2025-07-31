import Image from 'next/image';

export default function Metallictorus() {
  return (
    <Image
      src="/logo.png"
      alt="Metallic Torus"
      width={500}
      height={500}
      className="animate-spin-fast"
      data-ai-hint="abstract graphic"
    />
  );
}
