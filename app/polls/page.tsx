import PollCard from "@/components/polls/poll-card";

export default function PollsPage() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Polls</h1>
        <button className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800">
          Create New Poll
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <PollCard />
        <PollCard />
        <PollCard />
      </div>
    </div>
  )
}

