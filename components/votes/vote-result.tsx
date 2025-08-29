"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Progress } from "@/components/ui/progress";

export const VoteResult = () => {
  return (
    <Card className="w-1/2">
      <CardHeader>
        <CardTitle>What is your favorite programming language?</CardTitle>
        <CardDescription>by @johndoe</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="font-medium">Typescript</p>
            <p className="text-sm text-gray-500">45%</p>
          </div>
          <Progress value={45} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="font-medium">Javascript</p>
            <p className="text-sm text-gray-500">35%</p>
          </div>
          <Progress value={35} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="font-medium">Go</p>
            <p className="text-sm text-gray-500">15%</p>
          </div>
          <Progress value={15} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="font-medium">Rust</p>
            <p className="text-sm text-gray-500">5%</p>
          </div>
          <Progress value={5} />
        </div>
      </CardContent>
    </Card>
  );
};

