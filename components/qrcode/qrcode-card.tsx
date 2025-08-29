"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const QRCodeCard = () => {
  return (
    <Card className="w-1/2">
      <CardHeader>
        <CardTitle>Scan to vote</CardTitle>
        <CardDescription>Share this QR code with your friends</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center p-6">
        <div className="w-48 h-48 bg-gray-200"></div>
      </CardContent>
    </Card>
  );
};

