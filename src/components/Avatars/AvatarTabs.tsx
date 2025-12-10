import { motion } from "motion/react";
import type { ReactNode } from "react";

export type Tab = {
  id: number;
  icon?: ReactNode;
  label: string;
};
type AvatarTabsProps = {
  tabs: Tab[];
  currentTab: number;
  setCurrentTab: (tabId: number) => void;
};

const AvatarTabs = ({ tabs, currentTab, setCurrentTab }: AvatarTabsProps) => {
  return (
    <div className="border-b ">
      <nav className="flex flex-nowrap overflow-auto -mb-px w-full px-5">
        {tabs?.map((item) => {
          return (
            <div className="flex flex-col flex-1 min-w-max gap-3 transition-all" key={item.id}>
              <button
                className={` text-sm! text-center cursor-pointer  flex items-center justify-center gap-1 ${
                  currentTab === item.id ? "text-fekrooneh-primary" : ""
                } px-3 transition-all `}
                onClick={() => setCurrentTab(item.id)}
                key={item.id}
              >
                {item.icon && item.icon}
                {item.label}
              </button>
              {currentTab === item.id && (
                <motion.span
                  className="h-0.5 bg-fekrooneh-primary sticky top-full z-50 w-full"
                  layoutId="activeTab"
                ></motion.span>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default AvatarTabs;
