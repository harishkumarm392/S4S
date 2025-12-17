import { Facebook, Twitter, Instagram, Linkedin, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface FooterProps {
  viewMode?: 'individual' | 'institutional';
}

export function Footer({ viewMode = 'individual' }: FooterProps) {
  const isInstitutional = viewMode === 'institutional';
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        toast.error("Please enter a valid email address");
        return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
    setEmail("");
    
    toast.success("Subscribed successfully!", {
        description: "You'll hear from us soon.",
        icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    });
  };

  return (
    null
  );
}
