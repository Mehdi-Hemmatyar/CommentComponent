import { useState } from "react";
import AvatarTabs, { type Tab } from "./AvatarTabs";
import AvatarTabsView from "./AvatarTabsView";

const tabs: Tab[] = [
  {
    id: 1,
    label: "رنگ پوست",
  },
  {
    id: 2,
    label: "اجزا صورت",
  },
  {
    id: 3,
    label: "اکسسوری",
  },
  {
    id: 4,
    label: "موی سر و صورت",
  },
  {
    id: 5,
    label: "لباس",
  },
  {
    id: 6,
    label: "پس زمینه",
  },
];

export const testColors = [
            "A3F57C",
            "4D21C9",
            "F9A83E",
            "16B2E4",
            "C74FD1",
            "8EF1C0",
            "E64352",
            "2B9AF0",
            "F2D14A",
            "7C3AF5",
          ]

const AvatarTabProvider = () => {
  const [currentTab, setCurrentTab] = useState<number>(1);

  return (
    <div className="w-full relative border rounded-md p-4">
      <AvatarTabs
        tabs={tabs}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />
      <AvatarTabsView currentTab={currentTab} />
    </div>
  );
};

export default AvatarTabProvider;
