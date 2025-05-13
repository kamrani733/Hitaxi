import { Card } from '@/components/ui/card';

export default function TripPromos({ promos }: { promos: string[] }) {
  return (
    <Card className="p-4 md:p-5 shadow-sm border rounded-lg">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">Promo Codes</h3>
      {promos && promos.length > 0 ? (
        <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
          {promos.map((promo, index) => (
            <li key={index}>{promo}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500 italic">No promo codes used.</p>
      )}
    </Card>
  );
}
