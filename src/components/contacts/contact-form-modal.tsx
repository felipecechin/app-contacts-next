"use client";

import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AddressFields } from "@/components/contacts/address-fields";
import { PhoneFields } from "@/components/contacts/phone-fields";
import { createContactAction, updateContactAction } from "@/actions/contacts";
import {
  createContactSchema,
  type CreateContactInput,
} from "@/lib/schemas/contacts";
import type { Contact } from "@/lib/types";

interface ContactFormModalProps {
  open: boolean;
  contact: Contact | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
}

const emptyAddress = {
  zip: "",
  state: "",
  city: "",
  street: "",
  district: "",
  number: "",
  complement: "",
};

const emptyPhone = { number: "", model: "cell" as const };

export function ContactFormModal({
  open,
  contact,
  onOpenChange,
  onSaved,
}: ContactFormModalProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateContactInput>({
    resolver: zodResolver(createContactSchema),
    defaultValues: { name: "", addresses: [emptyAddress], phones: [emptyPhone] },
  });

  const addressArray = useFieldArray({ control, name: "addresses" });
  const phoneArray = useFieldArray({ control, name: "phones" });

  useEffect(() => {
    if (!open) return;
    if (contact) {
      reset({
        name: contact.name,
        addresses: contact.addresses.map((address) => ({
          zip: address.zip,
          state: address.state,
          city: address.city,
          street: address.street,
          district: address.district,
          number: String(address.number),
          complement: address.complement ?? "",
        })),
        phones: contact.phones.map((phone) => ({
          number: phone.number,
          model: phone.model as "cell" | "home",
        })),
      });
    } else {
      reset({ name: "", addresses: [emptyAddress], phones: [emptyPhone] });
    }
  }, [open, contact, reset]);

  async function onSubmit(data: CreateContactInput) {
    try {
      if (contact) {
        await updateContactAction(contact.id, data);
        toast.success("Contact updated successfully!");
      } else {
        await createContactAction(data);
        toast.success("Contact saved successfully!");
      }
      onOpenChange(false);
      onSaved();
    } catch {
      toast.error(
        contact
          ? "An error occurred while updating the contact. Please try again."
          : "An error occurred while saving the contact. Please try again."
      );
    }
  }

  function onInvalid() {
    toast.error("Please review the form and fix the errors");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[85vh] w-full max-w-2xl flex-col sm:max-w-2xl">
        <DialogHeader className="shrink-0">
          <DialogTitle>
            {contact ? "Edit contact" : "New contact"}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto py-1 pr-1">
            <div className="flex flex-col gap-1.5">
              <Label>Name</Label>
              <Input {...register("name")} aria-invalid={!!errors.name} />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Addresses</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => addressArray.append(emptyAddress)}
                >
                  <Plus className="size-4" /> Add
                </Button>
              </div>
              {addressArray.fields.map((field, index) => (
                <AddressFields
                  key={field.id}
                  index={index}
                  control={control}
                  register={register}
                  errors={errors}
                  setValue={setValue}
                  onRemove={() => addressArray.remove(index)}
                  canRemove={addressArray.fields.length > 1}
                />
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Phones</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => phoneArray.append(emptyPhone)}
                >
                  <Plus className="size-4" /> Add
                </Button>
              </div>
              {phoneArray.fields.map((field, index) => (
                <PhoneFields
                  key={field.id}
                  index={index}
                  control={control}
                  register={register}
                  errors={errors}
                  onRemove={() => phoneArray.remove(index)}
                  canRemove={phoneArray.fields.length > 1}
                />
              ))}
            </div>
          </div>

          <DialogFooter className="shrink-0">
            <Button type="submit" disabled={isSubmitting} className="gap-1.5">
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
