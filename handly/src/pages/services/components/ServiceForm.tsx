import { LabledInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Service } from "@/entities";

export type IServiceInfo = Omit<Service, 'id' | 'retailerId' | 'createdAt' | 'updatedAt' | 'timeSlots' | 'retailerName' | 'categoryName'> ;

export interface ServiceFormProps {
  value: IServiceInfo;
  onChange: (value: IServiceInfo) => void;
}

export const CATEGORY_OPTIONS = [
  { id: "home", name: "Home" },
  { id: "wellness", name: "Wellness" },
  { id: "auto", name: "Auto" },
  { id: "legal", name: "Legal" },
  { id: "education", name: "Education" },
];

export default function ServiceForm(props: ServiceFormProps) {
  const { value, onChange } = props;
  const { name, price, description, categoryId } = value;

  function setName(name: string) {
    onChange({ ...value, name });
  }

  function setPrice(price: number) {
    onChange({ ...value, price });
  }

  function setDescription(description: string) {
    onChange({ ...value, description });
  }

  function setCategoryId(categoryId: string) {
    onChange({ ...value, categoryId });
  }

  return (
    <>
      <LabledInput
        label="Name"
        placeholder="Enter service name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <div className="mt-4">
        <label className="block text-sm font-medium mb-1">Category</label>
        <Select value={categoryId} onValueChange={setCategoryId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORY_OPTIONS.map(opt => (
              <SelectItem key={opt.id} value={opt.id}>{opt.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <LabledInput
        label="Price"
        placeholder="Enter service price"
        type="number"
        value={price}
        onChange={e => setPrice(Number(e.target.value))}
      />
      <Label className="mb-2 mt-4">Description</Label>
      <Textarea
        className="w-full"
        rows={4}
        placeholder="Enter service description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
    </>
  );
}