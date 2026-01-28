'use client';

import Button from '@/components/button';
import Container from '@/components/container';
import Typography from '@/components/typography';
import {
  actionOne,
  actionThree,
  actionThreeHandled,
  actionThreeHandledLog,
  actionTwo,
} from '@/services/server-actions';
import { cn } from '@/utils/class-merge';

export default function HeroSection() {
  return (
    <section className={cn(`flex section-padding min-h-screen`)}>
      <Container className="flex items-center justify-center">
        <div className="text-center space-y-5">
          <Typography variant="h1">This is Hero Section</Typography>
          <Typography className="lg:w-3/5 mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius fuga culpa ea velit
            tempore libero ullam natus ipsa architecto iusto porro inventore unde deleniti quibusdam
            accusantium, ad error, beatae adipisci?
          </Typography>

          <div className="flex items-center gap-5 justify-center">
            <Button
              variant="secondary"
              className="border border-primary text-primary dark:text-white"
              onClick={actionOne}
            >
              Action 1
            </Button>

            <Button
              variant="secondary"
              className="border border-primary text-primary dark:text-white"
              onClick={actionTwo}
            >
              Action 2
            </Button>

            <Button
              variant="secondary"
              className="border border-primary text-primary dark:text-white"
              onClick={actionThree}
            >
              Action 3
            </Button>

            <Button
              variant="secondary"
              className="border border-primary text-primary dark:text-white"
              onClick={() => {
                try {
                  actionThree();
                } catch (error) {
                  console.log('Failed action 3');
                }
              }}
            >
              Action 32
            </Button>

            <Button
              variant="secondary"
              className="border border-primary text-primary dark:text-white"
              onClick={actionThreeHandled}
            >
              Action 3 handled
            </Button>

            <Button
              variant="secondary"
              className="border border-primary text-primary dark:text-white"
              onClick={actionThreeHandledLog}
            >
              Action 3 handled log
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
