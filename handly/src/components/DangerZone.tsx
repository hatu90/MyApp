import React from "react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { AlertCircle } from "lucide-react";
import { Button } from "./ui/button";

interface DangerZoneProps {
  buttonText?: string;
  onDelete: () => void;
  disabled?: boolean;
  className?: string;
}

export const DangerZone: React.FC<DangerZoneProps> = ({ buttonText = "Delete", onDelete, disabled, className }) => {
  return (
    <Alert variant="destructive" className={className}>
      <AlertCircle />
      <AlertTitle>
        <strong>Action can not be undone</strong>
      </AlertTitle>
      <AlertDescription>
        <p>
          This action will permanently delete the item.
        </p>
        <div className="mt-3 flex justify-end w-full">
        <Button variant="destructive" onClick={onDelete} disabled={disabled}>
          {buttonText}
        </Button>
      </div>
      </AlertDescription>
      
    </Alert>
  );
};
