'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CheckSquare, X, Lock, CreditCard, Zap, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
}

type Step = 'form' | 'processing' | 'success';

export function PaymentModal({ open, onClose }: PaymentModalProps) {
  const [step, setStep] = useState<Step>('form');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!open) return null;

  function formatCardNumber(val: string) {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  }

  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits;
  }

  function validate() {
    const e: Record<string, string> = {};
    if (card.number.replace(/\s/g, '').length < 16) e.number = 'Enter a valid 16-digit card number';
    if (card.expiry.length < 5) e.expiry = 'Enter a valid expiry date';
    if (card.cvc.length < 3) e.cvc = 'Enter a valid CVC';
    if (!card.name.trim()) e.name = 'Enter the name on your card';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handlePay() {
    if (!validate()) return;
    setStep('processing');
    setTimeout(() => setStep('success'), 2200);
  }

  function handleClose() {
    setStep('form');
    setCard({ number: '', expiry: '', cvc: '', name: '' });
    setErrors({});
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={step !== 'processing' ? handleClose : undefined}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <span className="font-semibold text-foreground">Upgrade to Pro</span>
            <Badge className="bg-primary text-primary-foreground text-xs">POPULAR</Badge>
          </div>
          {step !== 'processing' && (
            <button onClick={handleClose} className="text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {step === 'success' ? (
          <SuccessView onClose={handleClose} />
        ) : step === 'processing' ? (
          <ProcessingView />
        ) : (
          <FormView
            card={card}
            errors={errors}
            setCard={setCard}
            formatCardNumber={formatCardNumber}
            formatExpiry={formatExpiry}
            onPay={handlePay}
          />
        )}
      </div>
    </div>
  );
}

function FormView({
  card, errors, setCard, formatCardNumber, formatExpiry, onPay
}: {
  card: { number: string; expiry: string; cvc: string; name: string };
  errors: Record<string, string>;
  setCard: (c: any) => void;
  formatCardNumber: (v: string) => string;
  formatExpiry: (v: string) => string;
  onPay: () => void;
}) {
  return (
    <div className="px-6 pb-6 pt-4 space-y-5">
      {/* Plan summary */}
      <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground">Pro Plan — Monthly</span>
          <span className="text-xl font-bold text-primary">$9.99</span>
        </div>
        <ul className="space-y-1.5">
          {[
            'Autonomous runs every 15 min',
            'Smart reply drafting',
            'Auto calendar events',
            'Advanced monitoring',
            'Priority support',
          ].map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
              <CheckSquare className="w-3 h-3 text-primary shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Card form */}
      <div className="space-y-3">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Name on card</label>
          <Input
            placeholder="Piyush Mandal"
            value={card.name}
            onChange={(e) => setCard({ ...card, name: e.target.value })}
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Card number</label>
          <div className="relative">
            <Input
              placeholder="4242 4242 4242 4242"
              value={card.number}
              onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
              className={`pr-10 ${errors.number ? 'border-destructive' : ''}`}
            />
            <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
          {errors.number && <p className="text-xs text-destructive mt-1">{errors.number}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Expiry</label>
            <Input
              placeholder="MM/YY"
              value={card.expiry}
              onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
              className={errors.expiry ? 'border-destructive' : ''}
            />
            {errors.expiry && <p className="text-xs text-destructive mt-1">{errors.expiry}</p>}
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">CVC</label>
            <Input
              placeholder="123"
              value={card.cvc}
              maxLength={4}
              onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '') })}
              className={errors.cvc ? 'border-destructive' : ''}
            />
            {errors.cvc && <p className="text-xs text-destructive mt-1">{errors.cvc}</p>}
          </div>
        </div>
      </div>

      <Button onClick={onPay} className="w-full gap-2" size="lg">
        <Lock className="w-4 h-4" />
        Pay $9.99 / month
      </Button>

      <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
        <Lock className="w-3 h-3" />
        Secured by 256-bit SSL encryption · Cancel anytime
      </p>
    </div>
  );
}

function ProcessingView() {
  return (
    <div className="px-6 py-16 flex flex-col items-center gap-4">
      <Loader2 className="w-10 h-10 text-primary animate-spin" />
      <p className="text-sm font-medium text-foreground">Processing payment...</p>
      <p className="text-xs text-muted-foreground">Please don't close this window</p>
    </div>
  );
}

function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <div className="px-6 py-12 flex flex-col items-center gap-4 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
        <CheckSquare className="w-8 h-8 text-primary" />
      </div>
      <div>
        <p className="text-lg font-bold text-foreground">Payment Successful!</p>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome to ExecOS Pro. Your autonomous agent is now active.
        </p>
      </div>
      <div className="w-full rounded-xl bg-primary/5 border border-primary/20 p-4 text-left space-y-1.5">
        {[
          'Autonomous runs every 15 min — active',
          'Smart reply drafting — active',
          'Auto calendar events — active',
        ].map((f) => (
          <div key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckSquare className="w-3 h-3 text-primary shrink-0" />
            {f}
          </div>
        ))}
      </div>
      <Button onClick={onClose} className="w-full mt-2" size="lg">
        Go to Dashboard
      </Button>
    </div>
  );
}
