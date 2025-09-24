import { Chatbot } from "@/components/chatbot";
import { ProfitCalculator } from "@/components/profit-calculator";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <ProfitCalculator />
      </div>
      <Chatbot />
    </main>
  );
}
