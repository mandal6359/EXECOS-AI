'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PaymentModal } from '@/components/ui/payment-modal';

interface UpgradeButtonProps {
  size?: 'default' | 'sm' | 'lg';
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  className?: string;
  children: React.ReactNode;
}

export function UpgradeButton({ size = 'lg', variant = 'default', className, children }: UpgradeButtonProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size={size} variant={variant} className={className} onClick={() => setOpen(true)}>
        {children}
      </Button>
      <PaymentModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
