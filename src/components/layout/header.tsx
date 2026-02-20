"use client";
import React from "react";
import ConnectWallet from "../blocks/connect-wallet";
import Link from "next/link";
import { BarChart3, ArrowLeftRight, Zap, CreditCard } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isTestnet: boolean;
}

// Tab configuration with icons
const tabs = [
  {
    value: "unified-balance",
    label: "Unified Balance",
    shortLabel: "Balance",
    icon: BarChart3,
  },
  { value: "swap", label: "Swap", shortLabel: "Swap", icon: ArrowLeftRight },
  {
    value: "fast-transfer",
    label: "Fast Transfer",
    shortLabel: "Transfer",
    icon: Zap,
  },
  {
    value: "payment-request",
    label: "Payment Request",
    shortLabel: "Payment",
    icon: CreditCard,
  },
];

const Header = ({ activeTab, onTabChange, isTestnet }: HeaderProps) => {
  return (
    <header className="w-full sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="w-full px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0">
          <img
            src="/transpay logo.png"
            alt="Trans-Pay Logo"
            className="h-10 w-auto"
          />
        </Link>

        <nav className="flex items-center justify-center gap-1 sm:gap-2 relative order-3 md:order-2 w-full md:w-auto overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 sm:gap-2 flex-nowrap md:flex-wrap justify-center bg-muted/50 p-1 rounded-xl min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => onTabChange(tab.value)}
                  className={`
                    flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg font-medium transition-all duration-200 text-sm
                    ${
                      isActive
                        ? "bg-background text-foreground shadow-sm ring-1 ring-black/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{tab.label}</span>
                  <span className="lg:hidden text-sm">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
          {isTestnet && (
            <span className="absolute -right-2 top-0 text-[10px] text-destructive bg-destructive/10 px-2 py-0.5 rounded-full hidden lg:inline-block translate-x-full">
              Devnet
            </span>
          )}
        </nav>

        <div className="order-2 md:order-3 shrink-0">
          <ConnectWallet />
        </div>
      </div>
    </header>
  );
};

export default Header;
