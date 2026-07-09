"use client";

import { useEffect, useState } from "react";
import {
  Controller,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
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
import { brStates } from "@/lib/br-states";
import { fetchAddressByZip, fetchCitiesByState } from "@/lib/ibge";
import { formatZip } from "@/lib/format";
import type { CreateContactInput } from "@/lib/schemas/contacts";

interface AddressFieldsProps {
  index: number;
  control: Control<CreateContactInput>;
  register: UseFormRegister<CreateContactInput>;
  errors: FieldErrors<CreateContactInput>;
  setValue: UseFormSetValue<CreateContactInput>;
  onRemove: () => void;
  canRemove: boolean;
}

export function AddressFields({
  index,
  control,
  register,
  errors,
  setValue,
  onRemove,
  canRemove,
}: AddressFieldsProps) {
  const [citiesResult, setCitiesResult] = useState<{
    state: string;
    cities: string[];
  } | null>(null);
  const selectedState = useWatch({ control, name: `addresses.${index}.state` });
  const addressErrors = errors.addresses?.[index];

  useEffect(() => {
    if (!selectedState) return;
    let cancelled = false;
    fetchCitiesByState(selectedState).then((result) => {
      if (!cancelled) setCitiesResult({ state: selectedState, cities: result });
    });
    return () => {
      cancelled = true;
    };
  }, [selectedState]);

  const loadingCities = !!selectedState && citiesResult?.state !== selectedState;
  const cityOptions =
    citiesResult?.state === selectedState ? citiesResult.cities : [];

  const zipField = register(`addresses.${index}.zip`);

  async function handleZipBlur(zip: string) {
    const digits = zip.replace(/\D/g, "");
    if (digits.length !== 8) return;
    const address = await fetchAddressByZip(digits);
    if (!address) {
      toast.warning("Could not retrieve the address for the provided ZIP code");
      return;
    }
    setValue(`addresses.${index}.street`, address.logradouro, {
      shouldValidate: true,
    });
    setValue(`addresses.${index}.district`, address.bairro, {
      shouldValidate: true,
    });
    setValue(`addresses.${index}.complement`, address.complemento, {
      shouldValidate: true,
    });
    setValue(`addresses.${index}.state`, address.uf, { shouldValidate: true });
    setValue(`addresses.${index}.city`, address.localidade, {
      shouldValidate: true,
    });
  }

  return (
    <div className="rounded-lg border p-4">
      {canRemove && (
        <div className="mb-3 flex justify-end">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onRemove}
            aria-label="Remove address"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label>ZIP Code</Label>
          <Input
            {...zipField}
            maxLength={9}
            placeholder="00000-000"
            aria-invalid={!!addressErrors?.zip}
            onChange={(e) => {
              e.target.value = formatZip(e.target.value);
              zipField.onChange(e);
            }}
            onBlur={(e) => {
              zipField.onBlur(e);
              handleZipBlur(e.target.value);
            }}
          />
          {addressErrors?.zip && (
            <p className="text-xs text-destructive">{addressErrors.zip.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>State</Label>
          <Controller
            control={control}
            name={`addresses.${index}.state`}
            render={({ field }) => (
              <Select
                items={brStates}
                value={field.value || null}
                onValueChange={(value) => {
                  field.onChange(value);
                  setValue(`addresses.${index}.city`, "");
                }}
              >
                <SelectTrigger className="w-full" aria-invalid={!!addressErrors?.state}>
                  <SelectValue placeholder="Select a state" />
                </SelectTrigger>
                <SelectContent>
                  {brStates.map((state) => (
                    <SelectItem key={state.value} value={state.value}>
                      {state.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {addressErrors?.state && (
            <p className="text-xs text-destructive">{addressErrors.state.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>City</Label>
          <Controller
            control={control}
            name={`addresses.${index}.city`}
            render={({ field }) => (
              <Select
                items={cityOptions.map((city) => ({ value: city, label: city }))}
                value={field.value || null}
                onValueChange={field.onChange}
                disabled={!selectedState || loadingCities}
              >
                <SelectTrigger className="w-full" aria-invalid={!!addressErrors?.city}>
                  <SelectValue
                    placeholder={
                      !selectedState
                        ? "Select a state first"
                        : loadingCities
                          ? "Loading cities..."
                          : "Select a city"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {cityOptions.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {addressErrors?.city && (
            <p className="text-xs text-destructive">{addressErrors.city.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Neighborhood</Label>
          <Input
            {...register(`addresses.${index}.district`)}
            aria-invalid={!!addressErrors?.district}
          />
          {addressErrors?.district && (
            <p className="text-xs text-destructive">{addressErrors.district.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Street</Label>
          <Input
            {...register(`addresses.${index}.street`)}
            aria-invalid={!!addressErrors?.street}
          />
          {addressErrors?.street && (
            <p className="text-xs text-destructive">{addressErrors.street.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Number</Label>
          <Input
            {...register(`addresses.${index}.number`)}
            inputMode="numeric"
            aria-invalid={!!addressErrors?.number}
          />
          {addressErrors?.number && (
            <p className="text-xs text-destructive">{addressErrors.number.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label>Complement</Label>
          <Input {...register(`addresses.${index}.complement`)} />
        </div>
      </div>
    </div>
  );
}
