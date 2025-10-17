import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Building2, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

interface QuickActionsProps {
  onActionClick: (question: string) => void;
}

const actions = [
  {
    icon: GraduationCap,
    title: "Admissions",
    question: "How do I apply to Westmead International School?",
    gradient: "from-[hsl(48,100%,50%)] to-[hsl(45,90%,40%)]",
  },
  {
    icon: BookOpen,
    title: "Programs",
    question: "What programs and courses does Westmead offer?",
    gradient: "from-[hsl(0,75%,35%)] to-[hsl(0,75%,25%)]",
  },
  {
    icon: Building2,
    title: "Campus",
    question: "Tell me about Westmead's campus and facilities",
    gradient: "from-[hsl(48,100%,50%)] to-[hsl(45,90%,40%)]",
  },
  {
    icon: Award,
    title: "Scholarships",
    question: "What scholarships are available at Westmead?",
    gradient: "from-[hsl(0,75%,35%)] to-[hsl(0,75%,25%)]",
  },
];

export function QuickActions({ onActionClick }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 p-4" style={{ transform: "scaleX(-1)" }}>
      {actions.map((action, index) => (
        <motion.div
          key={action.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card
            onClick={() => onActionClick(action.question)}
            className="h-32 cursor-pointer bg-gradient-to-br hover-elevate active-elevate-2 border-[hsl(48,100%,50%)] transition-all"
            style={{ background: `linear-gradient(to bottom right, ${action.gradient})` }}
            data-testid={`button-quick-action-${action.title.toLowerCase()}`}
          >
            <div className="flex flex-col items-center justify-center h-full p-4 text-center">
              <action.icon className="w-8 h-8 mb-2 text-[hsl(45,30%,98%)]" />
              <h3 className="text-sm font-bold text-[hsl(45,30%,98%)] tracking-wide">
                {action.title}
              </h3>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
