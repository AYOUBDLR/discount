/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { RewardCard } from './components/RewardCard';
import { FaqSection } from './components/FaqSection';
import { ClaimModal } from './components/ClaimModal';
import { CodeTesterModal } from './components/CodeTesterModal';
import { Footer } from './components/Footer';
import { REWARD_OPTIONS } from './data/mockData';
import { RewardOption } from './types';

export default function App() {
  const [selectedReward, setSelectedReward] = useState<RewardOption>(REWARD_OPTIONS[0]);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [isTesterOpen, setIsTesterOpen] = useState(false);
  const [testCodeInitial, setTestCodeInitial] = useState('');
  const [claimedCount] = useState(14820);

  const handleStartClaim = () => {
    setIsClaimModalOpen(true);
  };

  const handleOpenTester = (code?: string) => {
    setTestCodeInitial(code || '');
    setIsTesterOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f9] text-[#1c1d1f]">
      {/* Top Navigation */}
      <Header 
        onOpenTester={() => handleOpenTester('')} 
        claimedCount={claimedCount} 
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-6 pb-12">
        {/* Hero Card matching screenshot */}
        <RewardCard
          selectedReward={selectedReward}
          onSelectReward={setSelectedReward}
          availableRewards={REWARD_OPTIONS}
          onClaim={handleStartClaim}
        />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Claim & Code Reveal Modal */}
      <ClaimModal
        reward={selectedReward}
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
        onOpenTester={handleOpenTester}
      />

      {/* Code Validator / Tester Modal */}
      <CodeTesterModal
        initialCode={testCodeInitial}
        isOpen={isTesterOpen}
        onClose={() => setIsTesterOpen(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
