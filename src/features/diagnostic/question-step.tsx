'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useDiagnostic } from '@/features/diagnostic/diagnostic-context';

export function QuestionStep() {
  const { currentQuestion, answers, setSingleAnswer, toggleMultiAnswer } = useDiagnostic();

  return (
    <fieldset className="space-y-4">
      <legend className="text-xl font-semibold text-foreground">{currentQuestion.title}</legend>
      {currentQuestion.helpText ? (
        <p className="text-sm text-muted-foreground">{currentQuestion.helpText}</p>
      ) : null}

      {currentQuestion.multiple ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {currentQuestion.options.map((option) => {
            const values = (answers[currentQuestion.id] as string[] | undefined) ?? [];
            const checked = values.includes(option.value);
            const inputId = `${currentQuestion.id}-${option.value}`;
            return (
              <div
                key={option.value}
                className="flex items-center gap-2 rounded-md border border-border bg-card p-3"
              >
                <Checkbox
                  id={inputId}
                  checked={checked}
                  onCheckedChange={() => toggleMultiAnswer(option.value)}
                />
                <Label htmlFor={inputId} className="cursor-pointer font-normal">
                  {option.label}
                </Label>
              </div>
            );
          })}
        </div>
      ) : (
        <RadioGroup
          value={(answers[currentQuestion.id] as string | undefined) ?? ''}
          onValueChange={(value) => setSingleAnswer(value as string)}
          className="grid gap-3 sm:grid-cols-2"
        >
          {currentQuestion.options.map((option) => {
            const inputId = `${currentQuestion.id}-${option.value}`;
            return (
              <div
                key={option.value}
                className="flex items-center gap-2 rounded-md border border-border bg-card p-3"
              >
                <RadioGroupItem value={option.value} id={inputId} />
                <Label htmlFor={inputId} className="cursor-pointer font-normal">
                  {option.label}
                </Label>
              </div>
            );
          })}
        </RadioGroup>
      )}
    </fieldset>
  );
}
