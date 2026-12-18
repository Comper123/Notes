interface CardProps {
  name: string;
  lastname: string;
  age?: number;
}

export default function UserCard({ name, lastname }: CardProps) {
  return (
    <div className="rounded-xl shadow-lg p-3 border w-96 flex gap-2">
      <div className="text-white font-semibold w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
        <p>{name[0]}{lastname[0]}</p>
      </div>
      <div className="leading-none">
        <p className="text-sm font-medium ">{name}</p>
        <p className="text-xs font-medium text-gray-500">{lastname}</p>
      </div>
    </div>
  );
}
