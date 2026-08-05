import { Card } from "@/components/ui/Card";
import { PlaceholderText } from "@/components/ui/PlaceholderText";

export function TodaysTasksCard() {
  return (
    <Card title="Today's Tasks">
      <PlaceholderText>No tasks scheduled for today.</PlaceholderText>
    </Card>
  );
}
