import {
  AvatarAccessoryTab,
  AvatarBackgroundTab,
  AvatarBodyColorTab,
  AvatarClothesTab,
  AvatarFacePartTab,
  AvatarHairTab,
} from "./Tabs";

const AvatarTabsView = ({ currentTab }: { currentTab: number }) => {
  return (
    <div className="h-96 overflow-auto">
      {(() => {
        switch (currentTab) {
          case 1:
            return <AvatarBodyColorTab />;
          case 2:
            return <AvatarFacePartTab />;
          case 3:
            return <AvatarAccessoryTab />;
          case 4:
            return <AvatarHairTab />;
          case 5:
            return <AvatarClothesTab />;
          case 6:
            return <AvatarBackgroundTab />;
          default:
            return null;
        }
      })()}
    </div>
  );
};

export default AvatarTabsView;
