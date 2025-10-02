import { LabledInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { type Resource } from "@/entities";


export type IResourceInfo = Omit<Resource, "id" | "serviceId" | "createdAt" | "updatedAt" | "deletedAt">;
export interface ResourceFormProps {
  value: IResourceInfo;
  onChange: (value: IResourceInfo) => void;
}

export default function ResourceForm({ value, onChange }: ResourceFormProps) {
  return (
    <>
      <LabledInput
        label="Name"
        placeholder="Enter resource name"
        value={value?.name || ""}
        onChange={e => onChange({ ...value, name: e.target.value })}
      />
      <LabledInput
        label="Price"
        placeholder="Enter resource price"
        type="number"
        value={value?.price || 0}
        onChange={e => onChange({ ...value, price: Number(e.target.value) })}
      />
      <Label htmlFor="description">Description</Label>
      <Textarea
        name="description"
        value={value?.description || ""}
        onChange={e => onChange({ ...value, description: e.target.value })}
        placeholder="Resource description"
      />
    </>
  )
}