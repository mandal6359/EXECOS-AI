'use client';

import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface RunAgentButtonProps {
  disabled?: boolean;
}

export function RunAgentButton({ disabled = false }: RunAgentButtonProps) {
  const [isRunning, setIsRunning] = useState(false);

  const handleRunAgent = async () => {
    setIsRunning(true);
    try {
      const response = await fetch('/api/agents/run', {
        method: 'POST',
      });
      const result = await response.json();
      console.log('Agent run result:', result);
      // You might want to show a toast or redirect to monitoring
      window.location.reload(); // Simple refresh for now
    } catch (error) {
      console.error('Failed to run agent:', error);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <Button
      disabled={disabled || isRunning}
      onClick={handleRunAgent}
      className="w-full"
    >
      {isRunning ? 'Running Agent...' : 'Run Agent'}
    </Button>
  );
}
