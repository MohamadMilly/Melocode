import { Card, Flex, Grid, Heading, Text } from "@radix-ui/themes";
import { teachingPrinciples } from "../../shared/constants/teachingPrinciples";

export function LandingPhilosophy() {
  return (
    <section
      className="border-t border-[color-mix(in_srgb,var(--gray-7)_18%,transparent)] py-14"
      aria-labelledby="philosophy-title"
    >
      <div className="mb-8 grid gap-2">
        <Text size="2" weight="bold" color="lime">
          منهجنا في التعليم
        </Text>
        <Heading id="philosophy-title" size="7">
          تعلّم المفهوم، لا تحفظ الإجابة
        </Heading>
        <Text as="p" size="3" color="gray" className="max-w-3xl leading-relaxed">
          صُمّمت الدروس لتبني فهماً راسخاً؛ من طرح المشكلة، إلى استكشاف الفكرة،
          ثم اختبارها بالتطبيق.
        </Text>
      </div>

      <Grid columns={{ initial: "1", sm: "2", lg: "4" }} gap="4">
        {teachingPrinciples.map(({ icon: Icon, title, description }) => (
          <Card
            key={title}
            size="3"
            className="h-full border border-[var(--gray-5)] bg-[var(--gray-2)]"
          >
            <Flex direction="column" gap="4">
              <div className="grid size-10 place-items-center rounded-[var(--radius-3)] bg-[var(--accent-3)] text-[var(--accent-11)]">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <Heading as="h3" size="4" mb="2">
                  {title}
                </Heading>
                <Text as="p" size="2" color="gray" className="leading-relaxed">
                  {description}
                </Text>
              </div>
            </Flex>
          </Card>
        ))}
      </Grid>
    </section>
  );
}
