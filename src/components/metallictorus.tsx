import Image from 'next/image';

export default function Metallictorus() {
  return (
    <Image
      src="https://firebasestudio.ai/api/static/user-assets/metallictorus.png"
      alt="Metallic Torus"
      width={500}
      height={500}
      className="animate-spin-slow"
    />
  );
}
