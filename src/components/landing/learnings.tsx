import { Badge } from '@/components/ui/badge';

const learnings = [
  'Flutter',
  'Dart',
  'SQLite',
  'PostgreSQL',
  'React',
  'TypeScript',
  'JavaScript',
  'Java',
  'HTML',
  'CSS',
  'PHP',
  'Oracle',
  'Git',
  'Kotlin',
  'CodeIgniter 4',
  'MySQL',
];

const Learnings = () => {
  return (
    <section id="learnings" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">
              What I've Learned
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I have experience with a wide range of technologies and tools. Here are some of the technologies I've worked with.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl pt-12">
          <div className="flex flex-wrap justify-center gap-4">
            {learnings.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-4 py-2 text-lg">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Learnings;
