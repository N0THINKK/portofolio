import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-5xl xl:text-6xl/none">
                Hi, I'm Your Name
              </h1>
              <p className="max-w-[600px] text-foreground/80 md:text-xl">
                A passionate 3rd-year Informatics Engineering student at PENS. I specialize in front-end, back-end, and mobile development, turning ideas into robust digital solutions.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {heroImage && (
              <Card className="overflow-hidden rounded-full w-[250px] h-[250px] md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] border-4 border-primary/20 shadow-lg">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  data-ai-hint={heroImage.imageHint}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
