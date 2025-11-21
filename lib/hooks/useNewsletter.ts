import { useState } from "react";
import { isValidEmail } from "@/lib/utils";

export type NewsletterStatus = "idle" | "loading" | "success" | "error";

export interface UseNewsletterReturn {
  email: string;
  setEmail: (email: string) => void;
  status: NewsletterStatus;
  message: string;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

/**
 * Custom hook for newsletter subscription logic
 * Centralizes form state, validation, and submission handling
 * 
 * @returns Newsletter form state and handlers
 * 
 * @example
 * const { email, setEmail, status, message, handleSubmit } = useNewsletter();
 */
export function useNewsletter(): UseNewsletterReturn {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<NewsletterStatus>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate email
    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");

    try {
      // Simulate API call - will be replaced with WordPress GraphQL mutation
      // TODO: Replace with actual API call when backend is ready
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setStatus("success");
      setMessage("Thanks for subscribing!");
      setEmail("");

      // Reset status after 5 seconds
      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 5000);
    } catch (error) {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return {
    email,
    setEmail,
    status,
    message,
    handleSubmit,
  };
}
