import { useState } from "react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "./ui/dialog";
import { LabledInput } from "./ui/input";

type UserInformationDialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onCancel?: () => void;
  onSubmit?: (data: { name: string; phone: string }) => void;
}


export default function UserInformationDialog({ 
  open, 
  onOpenChange, 
  onCancel, 
  onSubmit 
}: UserInformationDialogProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ name, phone });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>User Information</DialogTitle>
        <DialogDescription className="mb-4">
          Please provide your information to proceed with the booking.
        </DialogDescription>
        <form className="flex flex-col gap-4">
          <LabledInput
            label="Full Name"
            name="name"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <LabledInput
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Provide your phone number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
        </form>
        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}