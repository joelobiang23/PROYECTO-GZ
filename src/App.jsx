import { Flame } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6 flex items-center gap-4 shadow-lg">
        <Flame className="w-10 h-10 text-amber-400" />
        <div>
          <h1 className="text-2xl font-bold text-amber-300">
            Gozo de la Salvación
          </h1>
          <p className="text-slate-300 text-sm">
            Tailwind CSS v4 y Lucide funcionan correctamente
          </p>
        </div>
      </div>
    </div>
  );
}
