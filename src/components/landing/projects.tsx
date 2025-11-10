import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Projects = () => {
  const adibasaMobile = PlaceHolderImages.find((img) => img.id === 'adibasa-mobile');
  const adibasaBackend = PlaceHolderImages.find((img) => img.id === 'adibasa-backend');
  const auctionWeb = PlaceHolderImages.find((img) => img.id === 'auction-web');
  const auctionDb = PlaceHolderImages.find((img) => img.id === 'auction-db');

  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">Featured Projects</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here are some of the projects I'm proud to have worked on. Each project showcases my ability to handle both design and implementation.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 pt-12 sm:grid-cols-1 md:gap-12 lg:max-w-none lg:grid-cols-2">
          <Card className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <CardHeader>
              <CardTitle>Adibasa Project</CardTitle>
              <CardDescription>A full-stack application showcasing mobile and backend skills.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {adibasaMobile && (
                  <Image
                    src={adibasaMobile.imageUrl}
                    alt={adibasaMobile.description}
                    data-ai-hint={adibasaMobile.imageHint}
                    width={400}
                    height={800}
                    className="rounded-lg object-cover w-full h-auto"
                  />
                )}
                {adibasaBackend && (
                  <Image
                    src={adibasaBackend.imageUrl}
                    alt={adibasaBackend.description}
                    data-ai-hint={adibasaBackend.imageHint}
                    width={600}
                    height={400}
                    className="rounded-lg object-cover w-full h-auto"
                  />
                )}
              </div>
              <p className="text-sm text-foreground/80">
                Developed the Adibasa application, which involved creating a cross-platform mobile app with Flutter for the front-end, and a robust back-end using JavaScript and TypeScript with Node.js.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Flutter</Badge>
                <Badge variant="secondary">JavaScript</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">Node.js</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <CardHeader>
              <CardTitle>Auction App</CardTitle>
              <CardDescription>A dynamic web-based auction platform.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {auctionWeb && (
                  <Image
                    src={auctionWeb.imageUrl}
                    alt={auctionWeb.description}
                    data-ai-hint={auctionWeb.imageHint}
                    width={600}
                    height={400}
                    className="rounded-lg object-cover w-full h-auto"
                  />
                )}
                {auctionDb && (
                  <Image
                    src={auctionDb.imageUrl}
                    alt={auctionDb.description}
                    data-ai-hint={auctionDb.imageHint}
                    width={600}
                    height={400}
                    className="rounded-lg object-cover w-full h-auto"
                  />
                )}
              </div>
              <p className="text-sm text-foreground/80">
                Built a feature-rich auction application using the CodeIgniter 4 framework for PHP. The system is powered by a MySQL database to manage users, items, and bids in real-time.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">CodeIgniter 4</Badge>
                <Badge variant="secondary">PHP</Badge>
                <Badge variant="secondary">MySQL</Badge>
                <Badge variant="secondary">Bootstrap</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;
