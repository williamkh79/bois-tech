import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function VisitorCounterTest() {
  const visitorCount = useQuery(api.visitors.getVisitorCount);
  const incrementVisitorCount = useMutation(api.visitors.incrementVisitorCount);

  const handleIncrement = async () => {
    try {
      const newCount = await incrementVisitorCount();
      console.log("New visitor count:", newCount);
    } catch (error) {
      console.error("Error incrementing visitor count:", error);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Visitor Counter Test</h2>
      <p className="mb-4">Current visitor count: {visitorCount}</p>
      <button
        onClick={handleIncrement}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Increment Visitor Count
      </button>
    </div>
  );
}