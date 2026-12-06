import ExamplePage from "@/components/examples/ExamplePage";
import { fileLibrary } from "@/lib/components";
import Demo from "./demo";

export const metadata = { title: fileLibrary.name, description: fileLibrary.description };

export default function Page() {
  return <ExamplePage item={fileLibrary}><Demo /></ExamplePage>;
}
