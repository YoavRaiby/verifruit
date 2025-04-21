
import React, { useState } from "react";
import { Button } from "@/components/ui/button";

type Tab = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
};

const InfoTabs = () => {
  const [activeTab, setActiveTab] = useState<string>("ai");

  const tabs: Tab[] = [
    {
      id: "ai",
      title: "AI-Powered Scanning",
      description: "Our advanced AI algorithms analyze images of your fruits and vegetables to determine freshness, ripeness, and quality with incredible accuracy.",
      color: "text-fruit-purple",
      bgColor: "bg-fruit-purple/10",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M6.5 6.5h11v11h-11z" />
          <path d="m3 3 18 18" />
        </svg>
      )
    },
    {
      id: "guides",
      title: "Comprehensive Guides",
      description: "Detailed information for dozens of fruits and vegetables, including storage tips, ripeness indicators, and nutritional data to help you enjoy produce at its best.",
      color: "text-fruit-yellow",
      bgColor: "bg-fruit-yellow/10",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      )
    },
    {
      id: "savings",
      title: "Reduce Food Waste",
      description: "By helping you identify the optimal ripeness and freshness of produce, VeriFruit helps reduce food waste and saves you money on grocery bills.",
      color: "text-vegetable-green",
      bgColor: "bg-vegetable-green/10",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M12 2v8" />
          <path d="m4.93 10.93 1.41 1.41" />
          <path d="M2 18h2" />
          <path d="M20 18h2" />
          <path d="m19.07 10.93-1.41 1.41" />
          <path d="M22 22H2" />
          <path d="M16 6h-4a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4h-4" />
        </svg>
      )
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "outline"}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-6 rounded-full transition-all ${
              activeTab === tab.id 
                ? "bg-primary text-primary-foreground shadow-md" 
                : `hover:${tab.bgColor}`
            }`}
          >
            <span className={activeTab === tab.id ? "text-white" : tab.color}>
              {tab.icon}
            </span>
            <span className="font-medium">{tab.title}</span>
          </Button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-secondary p-8 md:p-12 border-2 border-gray-100">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`transition-all duration-500 ${
              activeTab === tab.id 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 absolute inset-0 translate-x-8"
            }`}
            style={{ pointerEvents: activeTab === tab.id ? "auto" : "none" }}
          >
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className={`rounded-full ${tab.bgColor} p-4`}>
                <div className={tab.color}>{tab.icon}</div>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-medium mb-2">{tab.title}</h3>
                <p className="text-muted-foreground text-base md:text-lg">{tab.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoTabs;
