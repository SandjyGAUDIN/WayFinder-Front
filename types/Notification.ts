export type NotificationType =
  | "team_excluded"
  | "team_invitation"
  | "team_join_request"
  | "team_promoted"
  | "team_response_accepted"
  | "team_response_declined";

export interface Notification {
  date: string;
  description: string | null;
  id: number;
  teamId: number | null;
  teamName: string | null;
  title: string;
  type: NotificationType;
}

export interface NotificationsCollection {
  member: Notification[];
  totalItems: number;
}

export type NotificationAction = "accept" | "decline";
