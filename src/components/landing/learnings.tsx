import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards';
import {
  FlutterIcon,
  DartIcon,
  SqliteIcon,
  PostgresqlIcon,
  ReactIcon,
  TypescriptIcon,
  JavascriptIcon,
  JavaIcon,
  HtmlIcon,
  CssIcon,
  PhpIcon,
  OracleIcon,
  GitIcon,
  KotlinIcon,
  CodeigniterIcon,
  MysqlIcon,
} from '@/components/ui/tech-icons';

const learnings = [
  { icon: <FlutterIcon className="h-16 w-16" />, name: 'Flutter' },
  { icon: <DartIcon className="h-16 w-16" />, name: 'Dart' },
  { icon: <SqliteIcon className="h-16 w-16" />, name: 'SQLite' },
  { icon: <PostgresqlIcon className="h-16 w-16" />, name: 'PostgreSQL' },
  { icon: <ReactIcon className="h-16 w-16" />, name: 'React' },
  { icon: <TypescriptIcon className="h-16 w-16" />, name: 'TypeScript' },
  { icon: <JavascriptIcon className="h-16 w-16" />, name: 'JavaScript' },
  { icon: <JavaIcon className="h-16 w-16" />, name: 'Java' },
  { icon: <HtmlIcon className="h-16 w-16" />, name: 'HTML' },
  { icon: <CssIcon className="h-16 w-16" />, name: 'CSS' },
  { icon: <PhpIcon className="h-16 w-16" />, name: 'PHP' },
  { icon: <OracleIcon className="h-16 w-16" />, name: 'Oracle' },
  { icon: <GitIcon className="h-16 w-16" />, name: 'Git' },
  { icon: <KotlinIcon className="h-16 w-16" />, name: 'Kotlin' },
  { icon: <CodeigniterIcon className="h-16 w-16" />, name: 'CodeIgniter 4' },
  { icon: <MysqlIcon className="h-16 w-16" />, name: 'MySQL' },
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
      </div>
      <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-md pt-12">
        <InfiniteMovingCards items={learnings} direction="right" speed="slow" />
      </div>
    </section>
  );
};

export default Learnings;