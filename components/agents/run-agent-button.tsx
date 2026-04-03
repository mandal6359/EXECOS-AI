import { Button } from '@/components/ui/button';

interface RunAgentButtonProps {
  disabled?: boolean;
}

export function RunAgentButton({ disabled = false }: RunAgentButtonProps) {
  return (
    <Button disabled={disabled} className="w-full">
      Run Agent
    </Button>
  );
}
