import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter text-accent sm:text-4xl md:text-5xl">
              Driving Innovation in Digital Solutions
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              At Conqod, we are a team of passionate developers, designers, and strategists dedicated to crafting
              exceptional digital experiences. We believe in the power of technology to transform businesses and empower
              growth. Our mission is to partner with clients to code, conquer, and innovate.
            </p>
          </div>
          <Image
            src="https://placehold.co/600x400.png"
            alt="About us"
            width={600}
            height={400}
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
            data-ai-hint="team collaboration"
          />
        </div>
      </div>
    </section>
  );
}
