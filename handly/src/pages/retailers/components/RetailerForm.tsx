import { LabledInput } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Retailer } from "@/entities";

export type IRetailerInfor = Omit<Retailer, 'id' | 'accountId' | 'createdAt' | 'updatedAt'>;

export interface RetailerFormProps {
  value: IRetailerInfor;
  onChange: (values: IRetailerInfor) => void;
}


export function RetailerForm(props: RetailerFormProps) {
  const { value, onChange } = props;

  return (
    <div className="mb-6">
      <div className="mb-4">
        <LabledInput
          label="Name"
          placeholder="Enter retailer name"
          value={value.name}
          onChange={e => onChange({ ...value, name: e.target.value })}
          required
        />
      </div>
      <div className="mb-4">
        <LabledInput
          label="Address"
          placeholder="Enter retailer address"
          value={value.address}
          onChange={e => onChange({ ...value, address: e.target.value })}
          required
        />
      </div>
      <div className="mb-4">
        <LabledInput
          label="Contact Number"
          placeholder="Enter contact number"
          value={value.phone}
          onChange={e => onChange({ ...value, phone: e.target.value })}
        />
      </div>
      <div className="mb-4">
        <LabledInput
          label="Email"
          placeholder="Enter email"
          value={value.email}
          onChange={e => onChange({ ...value, email: e.target.value })}
          type="email"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Description</label>
        <Textarea
          placeholder="Enter retailer description"
          value={value.description}
          onChange={e => onChange({ ...value, description: e.target.value })}
          className="bg-background"
          rows={3}
        />
      </div>
    </div>
  );
}