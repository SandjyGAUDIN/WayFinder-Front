import { Route, Switch } from "wouter";
import { ROUTES } from "../config.ts";
import GameView from "../views/GameView.tsx";
import HuntDetailView from "../views/HuntDetailView.tsx";
import LeaderboardView from "../views/LeaderboardView.tsx";
import LoginView from "../views/LoginView.tsx";
import NotFoundView from "../views/NotFoundView.tsx";
import NotificationsView from "../views/NotificationsView.tsx";
import RegisterView from "../views/RegisterView.tsx";
import TeamCreateView from "../views/TeamCreateView.tsx";
import TeamDetailView from "../views/TeamDetailView.tsx";
import TeamEditView from "../views/TeamEditView.tsx";
import TeamInviteView from "../views/TeamInviteView.tsx";
import TeamsView from "../views/TeamsView.tsx";
import TreasureHuntsView from "../views/TreasureHuntsView.tsx";
import UserProfileView from "../views/UserProfileView.tsx";
import UserSettingsView from "../views/UserSettingsView.tsx";
import VerifyEmailView from "../views/VerifyEmailView.tsx";
import WelcomePageView from "../views/WelcomePageView.tsx";

/**
 * Application component that manage navigation
 */
function Router() {
  return (
    <Switch>
      <Route path={ROUTES.HOME} component={WelcomePageView} />
      <Route path={ROUTES.HUNTS} nest>
        <Route path={`/:id${ROUTES.LEADERBOARD}`} component={LeaderboardView} />
        <Route path="/:id" component={HuntDetailView} />
        <Route path={ROUTES.HOME} component={TreasureHuntsView} />
      </Route>

      <Route path={`${ROUTES.GAME}/:id`} component={GameView} />

      <Route path={ROUTES.LOGIN} component={LoginView} />
      <Route path={ROUTES.REGISTER} component={RegisterView} />
      <Route path={ROUTES.VERIFY_EMAIL} component={VerifyEmailView} />
      <Route path={ROUTES.USER_VIEW} component={UserProfileView} />
      <Route path={ROUTES.USER_SETTINGS} component={UserSettingsView} />

      <Route path={ROUTES.NOTIFICATIONS} component={NotificationsView} />

      <Route path={ROUTES.TEAMS} component={TeamsView} />
      <Route path={`${ROUTES.TEAMS}/new`} component={TeamCreateView} />
      <Route path={`${ROUTES.TEAMS}/:id`} component={TeamDetailView} />
      <Route path={`${ROUTES.TEAMS}/:id/edit`} component={TeamEditView} />
      <Route path={`${ROUTES.TEAMS}/:id/invite`} component={TeamInviteView} />

      <Route component={NotFoundView} />
    </Switch>
  );
}

export default Router;
