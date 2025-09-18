import { useState } from 'react';
import { Button } from "@/components/ui/button";
import RewardsModal from '../RewardsModal';

export default function RewardsModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [rewardType, setRewardType] = useState<'safety-kit' | 'badge' | 'level-up'>('safety-kit');

  return (
    <div className="p-8 space-y-4">
      <div className="flex gap-4">
        <Button onClick={() => { setRewardType('safety-kit'); setIsOpen(true); }}>
          Show Safety Kit Reward
        </Button>
        <Button onClick={() => { setRewardType('badge'); setIsOpen(true); }}>
          Show Badge Reward
        </Button>
        <Button onClick={() => { setRewardType('level-up'); setIsOpen(true); }}>
          Show Level Up Reward
        </Button>
      </div>
      
      <RewardsModal 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        rewardType={rewardType}
        points={1000}
      />
    </div>
  );
}