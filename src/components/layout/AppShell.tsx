import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { DevicePreview } from '../device/DevicePreview';
import { PhoneFrame } from '../device/PhoneFrame';
import { PhoneScreen } from '../device/PhoneScreen';
import { TopHeader } from '../navigation/TopHeader';
import { BottomNav } from '../navigation/BottomNav';
import { SideDrawer } from '../navigation/SideDrawer';
import { ToastBanner } from '../common/ToastBanner';
import { SplashScreen } from '../common/SplashScreen';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { pathname, search } = useLocation();

  // Scroll inner phone screen to top on route change
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname, search]);

  return (
    <DevicePreview>
      <PhoneFrame>
        <PhoneScreen>
          <TopHeader onOpenMenu={() => setDrawerOpen(true)} />

          <main
            ref={scrollRef}
            className="flex-1 overflow-y-auto overflow-x-hidden phone-scroll bg-[#f7f7f8]"
          >
            {children}
          </main>

          <BottomNav />
          <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
          <ToastBanner />
          <SplashScreen />
        </PhoneScreen>
      </PhoneFrame>
    </DevicePreview>
  );
};
