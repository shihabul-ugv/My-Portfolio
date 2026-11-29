"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { ResumeModal } from "@/components/ResumeModal";

interface ResumeModalContextType {
  openResumeModal: () => void;
  closeResumeModal: () => void;
  prefetchResume: () => void;
  isResumeModalOpen: boolean;
}

const ResumeModalContext = createContext<ResumeModalContextType>({
  openResumeModal: () => {},
  closeResumeModal: () => {},
  prefetchResume: () => {},
  isResumeModalOpen: false,
});

export function ResumeModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const prefetchResume = useCallback(() => {
    // Dynamic cache-busting handled on open
  }, []);

  const openResumeModal = () => {
    prefetchResume();
    setIsOpen(true);
  };

  const closeResumeModal = () => {
    setIsOpen(false);
  };

  return (
    <ResumeModalContext.Provider
      value={{
        openResumeModal,
        closeResumeModal,
        prefetchResume,
        isResumeModalOpen: isOpen,
      }}
    >
      {children}
      <ResumeModal isOpen={isOpen} onClose={closeResumeModal} />
    </ResumeModalContext.Provider>
  );
}

export function useResumeModal() {
  return useContext(ResumeModalContext);
}
