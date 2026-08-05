import { useNavigate } from "react-router-dom";
import { Compass } from "lucide-react";
import { EmptyState } from "../components/common/EmptyState";

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <EmptyState
      icon={Compass}
      title="Page not found"
      description="The page you're looking for doesn't exist."
      action={{ label: "Go to marketplace", onClick: () => navigate("/marketplace") }}
    />
  );
}
