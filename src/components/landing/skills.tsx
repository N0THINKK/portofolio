'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Monitor, Server, Smartphone } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

const chartData = [
  { skill: 'Front-end', proficiency: 85, fill: 'var(--color-frontend)' },
  { skill: 'Back-end', proficiency: 90, fill: 'var(--color-backend)' },
  { skill: 'Mobile', proficiency: 80, fill: 'var(--color-mobile)' },
];

const chartConfig = {
  proficiency: {
    label: 'Proficiency',
  },
  frontend: {
    label: 'Front-end',
    color: 'hsl(var(--chart-1))',
    icon: Monitor,
  },
  backend: {
    label: 'Back-end',
    color: 'hsl(var(--chart-2))',
    icon: Server,
  },
  mobile: {
    label: 'Mobile',
    color: 'hsl(var(--chart-4))',
    icon: Smartphone,
  },
} satisfies ChartConfig;

const Skills = () => {
  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32 bg-background/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">My Skillset</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A visual representation of my expertise across different development domains. I excel at building comprehensive solutions from the ground up.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl pt-12">
            <Card>
                <CardHeader>
                    <CardTitle>Development Proficiency</CardTitle>
                    <CardDescription>Front-end, Back-end, and Mobile Development</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                        <BarChart accessibilityLayer data={chartData}>
                            <CartesianGrid vertical={false} />
                            <YAxis
                                dataKey="proficiency"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => `${value}%`}
                            />
                            <XAxis
                                dataKey="skill"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                            />
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator="dot" />}
                            />
                            <Bar dataKey="proficiency" radius={8} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;
