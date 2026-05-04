import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onValidChange?: (valid: boolean) => void;
  error?: string;
};

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const Captcha = ({ value, onChange, onValidChange, error }: Props) => {
  const [a, setA] = useState(() => rand(2, 9));
  const [b, setB] = useState(() => rand(2, 9));

  const regenerate = useCallback(() => {
    setA(rand(2, 9));
    setB(rand(2, 9));
    onChange("");
  }, [onChange]);

  useEffect(() => {
    onValidChange?.(parseInt(value, 10) === a + b);
  }, [value, a, b, onValidChange]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div
          aria-label="CAPTCHA challenge"
          className="select-none rounded-lg border border-border bg-background/40 px-4 py-2 font-mono text-base tracking-widest"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, hsl(var(--border)/0.3) 0 2px, transparent 2px 8px)",
          }}
        >
          {a} + {b} = ?
        </div>
        <Button type="button" variant="ghost" size="icon" onClick={regenerate} aria-label="New challenge">
          <RefreshCw className="h-4 w-4" />
        </Button>
        <Input
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={3}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
          placeholder="Answer"
          className={cn("max-w-[120px]", error && "border-destructive")}
        />
      </div>
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}
    </div>
  );
};
