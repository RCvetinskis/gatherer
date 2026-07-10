import AuthIndex from "@/components/user/auth";
import { useCurrentUserStore } from "@/stores/use-auth-store";

import { Redirect } from "expo-router";

export default function AuthTab() {
  const { currentUser } = useCurrentUserStore();

  if (currentUser) {
    return <Redirect href="/" />;
  }

  return <AuthIndex />;
}
