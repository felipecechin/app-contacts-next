"use client";

import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CreateContactInput } from "@/lib/schemas/contacts";

const phoneModelItems = [
  { value: "cell", label: "Mobile" },
  { value: "home", label: "Landline" },
];

interface PhoneFieldsProps {
  index: number;
  control: Control<CreateContactInput>;
  register: UseFormRegister<CreateContactInput>;
  errors: FieldErrors<CreateContactInput>;
  onRemove: () => void;
  canRemove: boolean;
}

export function PhoneFields({
  index,
  control,
  register,
  errors,
  onRemove,
  canRemove,
}: PhoneFieldsProps) {
  const phoneErrors = errors.phones?.[index];

  return (
    <div className="flex items-start gap-3 rounded-lg border p-4">
      <div className="grid flex-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label>Type</Label>
          <Controller
            control={control}
            name={`phones.${index}.model`}
            render={({ field }) => (
              <Select
                items={phoneModelItems}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cell">Mobile</SelectItem>
                  <SelectItem value="home">Landline</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Number</Label>
          <Input
            {...register(`phones.${index}.number`)}
            inputMode="numeric"
            placeholder="Numbers only"
            aria-invalid={!!phoneErrors?.number}
          />
          {phoneErrors?.number && (
            <p className="text-xs text-destructive">{phoneErrors.number.message}</p>
          )}
        </div>
      </div>
      {canRemove && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="mt-6"
          onClick={onRemove}
          aria-label="Remove phone"
        >
          <Trash2 className="size-4" />
        </Button>
      )}
    </div>
  );
}
