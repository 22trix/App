import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CreatePollPage = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">Create a new poll</h1>

      <form className="w-1/2 mt-12">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="question">Question</Label>
            <Input id="question" placeholder="What's on your mind?" />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Options</Label>
            <Input placeholder="Option 1" />
            <Input placeholder="Option 2" />
          </div>

          <Button className="w-full">Create poll</Button>
        </div>
      </form>
    </div>
  );
};

export default CreatePollPage;

