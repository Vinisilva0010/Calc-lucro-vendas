"use client";

import { useState } from "react";
import { Bot, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollArea } from "./ui/scroll-area";

const questions = [
  "Como usar a calculadora?",
  "O que é 'Taxas da Plataforma'?",
  "Para que serve o 'Custo de Marketing'?",
  "Como o lucro é calculado?",
];

const answers: Record<string, string> = {
  "Como usar a calculadora?":
    "É simples! Preencha os campos com os valores correspondentes ao seu produto. O 'Lucro Bruto' e a 'Margem de Lucro' serão atualizados automaticamente.",
  "O que é 'Taxas da Plataforma'?":
    "São as taxas que marketplaces como Shopee, Mercado Livre ou Amazon cobram sobre cada venda. Use o slider para ajustar a porcentagem de acordo com a sua plataforma.",
  "Para que serve o 'Custo de Marketing'?":
    "Este campo (opcional) representa o valor que você investe em anúncios (como Facebook Ads ou Google Ads) para realizar uma única venda do produto.",
  "Como o lucro é calculado?":
    "O lucro é a diferença entre o 'Preço de Venda' e a soma de todos os seus custos: Custo do Produto, Custo de Envio, Taxas da Plataforma e Custo de Marketing.",
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Olá! 👋 Sou seu assistente. Como posso ajudar a usar a Calculadora de Lucro?",
    },
  ]);

  const handleQuestionClick = (question: string) => {
    const newMessages = [
      ...messages,
      { sender: "user", text: question },
      { sender: "bot", text: answers[question] },
    ];
    setMessages(newMessages);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="icon"
          className="rounded-full w-16 h-16 bg-primary hover:bg-primary/90 shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Bot className="w-8 h-8" />}
        </Button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-40"
          >
            <Card className="w-80 shadow-2xl">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <Bot className="w-8 h-8 text-primary" />
                <div>
                  <CardTitle>Assistente Virtual</CardTitle>
                  <CardDescription>Zanvexis Calculator</CardDescription>
                </div>
              </CardHeader>
              <ScrollArea className="h-80">
                <CardContent className="space-y-4">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${
                        msg.sender === "bot" ? "justify-start" : "justify-end"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                          msg.sender === "bot"
                            ? "bg-muted text-muted-foreground"
                            : "bg-primary text-primary-foreground"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </ScrollArea>
              <CardFooter className="flex flex-col items-start gap-2 pt-4">
                <p className="text-xs text-muted-foreground">
                  Ou selecione uma pergunta:
                </p>
                <div className="flex flex-wrap gap-2">
                  {questions.map((q) => (
                    <Button
                      key={q}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuestionClick(q)}
                    >
                      {q}
                    </Button>
                  ))}
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
