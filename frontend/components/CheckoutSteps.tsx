import { Check } from "lucide-react";

type Step = {
  label: string;
  status: "done" | "active" | "pending";
};

type CheckoutStepsProps = {
  currentStep: number;
};

const STEPS = ["Browse", "Cart & Info", "Payment", "Confirmed"];

export default function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  return (
    <div className="bg-white border-b border-[#e8ddd4] py-4 px-6 flex items-center justify-center gap-0">
      {STEPS.map((label, index) => {
        const stepNum = index + 1;
        const isDone = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={label} className="flex items-center">

            /* Individual step with number or checkmark */
            <div className={`flex items-center gap-2 text-xs ${isDone ? "text-[#3b9c3c]" : isActive ? "text-[#063c28] font-medium" : "text-[#aaa]"}`}>
              <div
                className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] font-medium
                  ${isDone ? "bg-[#3b9c3c] border-[#3b9c3c] text-white" : ""}
                  ${isActive ? "bg-[#063c28] border-[#063c28] text-white" : ""}
                  ${!isDone && !isActive ? "border-[#ddd] text-[#aaa]" : ""}
                `}
              >
                {isDone ? <Check size={11} /> : stepNum}
              </div>
              {label}
            </div>

            /* Connecting line between steps */
            {index < STEPS.length - 1 && (
              <div className={`w-12 h-px mx-1 ${isDone ? "bg-[#3b9c3c]" : "bg-[#ddd]"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
