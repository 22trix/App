import { Card, CardContent } from "@/components/ui/card"

export default function PollCard() {
  return (
    <Card className="rounded-2xl shadow-md p-4 hover:shadow-lg transition w-full max-w-sm">
      <CardContent className="space-y-2">
        <h2 className="text-lg font-semibold text-gray-800">
          Favorite Programming Language
        </h2>
        <p className="text-sm text-gray-500">
          What programming language do you prefer to use?
        </p>
        <div className="text-xs text-gray-400 mt-3">
          <p>5 options</p>
          <p>42 total votes</p>
          <p>Created on 10/15/2023</p>
        </div>
      </CardContent>
    </Card>
  )
}

