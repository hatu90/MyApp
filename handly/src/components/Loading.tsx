import { Spinner } from "./ui/shadcn-io/spinner";

export default function Loading() {
  return (
    <div className="flex items-center justify-center mt-8">
      <Spinner />
    </div>
  )
}