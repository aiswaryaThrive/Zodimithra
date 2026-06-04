interface TabBarProps {
    tabs: string[];
    activeTab: number;
    onTabChange: (index: number) => void;
  }
  
  export function TabBar({ tabs, activeTab, onTabChange }: TabBarProps) {
    return (
      <div className="flex gap-2 p-2 ">
        {tabs.map((tab, index) => (
          <div
            key={index}
            onClick={() => onTabChange(index)}
            className={`flex-1  py-2.5 rounded-full transition-all h-fit text-center ${
              activeTab === index
                ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-lg '
                : 'bg-white/40 text-gray-600 hover:bg-indigo-50 border border-indigo-100/50 '
            }`}
          >
            {tab}
          </div>
        ))}
      </div>
    );
  }
  