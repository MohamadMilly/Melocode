import { Flex, Text } from "@radix-ui/themes";

export function LandingFooter() {
  return (
    <footer
      dir="ltr"
      className="border-t border-[color-mix(in_srgb,var(--gray-7)_20%,transparent)]"
    >
      <Flex justify="center" className="px-4 py-6">
        <Text size="2" color="gray">
          Made with ❤️ by{" "}
          <a
            href="https://github.com/MohamadMilly"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--accent-11)] no-underline hover:underline"
          >
            Mohammed Milly
          </a>
        </Text>
      </Flex>
    </footer>
  );
}
