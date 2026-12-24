import { Avatar, Flex, HoverCard, Skeleton, Text } from "@radix-ui/themes";
import { RouteLink } from "../ui/RouteLink";
import { useMe } from "../../hooks/api/me/useMe";
import { getAvatarFullBack } from "../../shared/utils/getAvatarFullback";
import {
  BrainCircuit,
  Code2,
  Flame,
  Map,
  Menu,
  Settings,
  Star,
  Trophy,
} from "lucide-react";
import { Link, NavLink } from "react-router";
import { useState } from "react";
import { Ping } from "../ui/Ping";
import { Button } from "../ui/Button";
import { AISideBar } from "../AISideBar/AISideBar";
import { Drawer } from "./Drawer";
import { useAuth } from "../../contexts/AuthContext";

type NavBarProps = {
  connectedUsersCount: number;
};

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium no-underline transition-colors ${
    isActive
      ? "bg-[var(--accent-3)] text-[var(--accent-11)]"
      : "text-[var(--gray-11)] hover:bg-[var(--gray-3)] hover:text-[var(--gray-12)]"
  }`;

export function NavBar({ connectedUsersCount }: NavBarProps) {
  const [isAISidebarOpen, setIsAISidebarOpen] = useState(false);
  const { user } = useAuth();
  const { user: currentUser, isLoading } = useMe();
  const avatarFullback = getAvatarFullBack(
    currentUser?.fullname ?? user?.fullname ?? "?",
  );

  const streak = currentUser?.streak ?? 0;

  return (
    <>
      <nav className="sticky top-0 z-100 flex items-center justify-between gap-3 border-b border-[var(--gray-6)]/15 bg-[var(--gray-1)]/90 px-3 py-2 backdrop-blur-md md:grid md:grid-cols-[1fr_auto_1fr] md:px-6">
        <Link
          to="/app"
          aria-label="ميلوكود - الصفحة الرئيسية"
          className="shrink-0 justify-self-start text-[var(--accent-11)] no-underline"
        >
          <Text size={"6"} weight={"medium"}>
            ميلوكود
          </Text>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-[var(--gray-4)] bg-[var(--gray-2)]/70 p-1 md:flex md:justify-self-center">
          <NavLink to="/app/paths" className={navLinkClass}>
            <Map size={16} aria-hidden="true" />
            <span>المسارات</span>
          </NavLink>
          <NavLink to="/app/editor" className={navLinkClass}>
            <Code2 size={16} aria-hidden="true" />
            <span>محرر الأكواد</span>
          </NavLink>
          <NavLink to="/app/leaderboard" className={navLinkClass}>
            <Trophy size={16} aria-hidden="true" />
            <span className="hidden lg:inline">المتصدرين</span>
          </NavLink>
          {user && (
            <NavLink to="/app/achievements" className={navLinkClass}>
              <Star size={16} aria-hidden="true" />
              <span className="hidden lg:inline">الإنجازات</span>
            </NavLink>
          )}
        </div>

        <Flex gap={"3"} align={"center"} className="shrink-0 md:justify-self-end">
          <Button
            aria-label="افتح مساعد ميلوكود"
            onClick={() => setIsAISidebarOpen(true)}
            size="2"
            variant="soft"
            className="h-8!"
          >
            <BrainCircuit size={18} />
            <span className="hidden sm:inline">المعلّم</span>
          </Button>
          {!user && (
            <RouteLink
              varient={"solid"}
              tipContent="انشئ حساب"
              route="/register"
            >
              ابدأ ←
            </RouteLink>
          )}
          {user && (
            <>
              <Flex gap={"1"} align={"center"} className="hidden lg:flex">
                <Flex align={"center"} gap={"1"}>
                  <Ping />
                  <Text as="span" size={"2"}>
                    {connectedUsersCount} متصلون
                  </Text>
                </Flex>
                <div className="mx-1">
                  <Text
                    size={"3"}
                    className="pointer-events-none select-none text-[var(--gray-11)]"
                  >
                    •
                  </Text>
                </div>
                <Flex gap={"1"}>
                  <Skeleton loading={isLoading}>
                    <Text>{streak}</Text>
                  </Skeleton>
                  <Flame className="text-orange-700" size={24} />
                </Flex>
              </Flex>
              <HoverCard.Root openDelay={150}>
                <HoverCard.Trigger>
                  <Link
                    className="h-[38px]!"
                    to="profile"
                    aria-label="الملف الشخصي"
                  >
                    <Avatar
                      src={currentUser?.profile?.avtarUrl}
                      fallback={avatarFullback}
                      className="cursor-pointer"
                    />
                  </Link>
                </HoverCard.Trigger>
                <HoverCard.Content size="1" sideOffset={8}>
                  <Flex gap="3" align="center">
                    <Avatar
                      size="3"
                      src={currentUser?.profile?.avtarUrl}
                      fallback={avatarFullback}
                    />
                    <Flex direction="column" gap="1">
                      <Text weight="bold">
                        {currentUser?.fullname ?? user.fullname}
                      </Text>
                      <Text size="2" color="gray">
                        @{currentUser?.username ?? user.username}
                      </Text>
                    </Flex>
                  </Flex>
                </HoverCard.Content>
              </HoverCard.Root>
            </>
          )}

          <div className="md:hidden">
            <Drawer
              title="القائمة"
              trigger={
                <button
                  type="button"
                  aria-label="فتح القائمة"
                  className="flex items-center justify-center rounded-md border border-[var(--gray-6)]/20 bg-[var(--gray-2)] p-2 text-[var(--accent-11)]"
                >
                  <Menu size={20} />
                </button>
              }
            >
              <RouteLink route="/app/paths" tipContent="المسارات">
                <span>المسارات</span>
                <Map size={18} />
              </RouteLink>
              <RouteLink route="/app/editor" tipContent="محرر الأكواد">
                <span>محرر الأكواد</span>
                <Code2 size={18} />
              </RouteLink>
              <RouteLink route="/app/leaderboard" tipContent="لوحة المتصدرين">
                <span>لوحة المتصدرين</span>
                <Trophy size={18} />
              </RouteLink>
              {user && (
                <RouteLink route="/app/achievements" tipContent="الإنجازات">
                  <span>الإنجازات</span>
                  <Star size={18} />
                </RouteLink>
              )}
              <RouteLink route="/app/settings" tipContent="الإعدادات">
                <span>الإعدادات</span>
                <Settings size={18} />
              </RouteLink>
            </Drawer>
          </div>

          <Flex align={"center"} gap={"2"} className="hidden! md:flex!">
            <RouteLink tipContent="الإعدادات" route="/app/settings">
              <Settings size={18} />
            </RouteLink>
          </Flex>
        </Flex>
      </nav>
      <AISideBar
        isOpen={isAISidebarOpen}
        onClose={() => setIsAISidebarOpen(false)}
      />
    </>
  );
}
