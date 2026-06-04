import NotificationsFilters from "./components/notification-filter";
import NotificationsList from "./components/notification-list";
import { AppBar } from "../common/components/app-bar";

export default function NotificationsPage() {
  return (
    <div >
      <div classname="pb-32">
        {/* Header */}
       <AppBar title="Notifications" />

        {/* Filters */}
        <section aria-label="Notification filters" className="mt-5">
          <NotificationsFilters />
        </section>

        {/* List */}
        <section aria-label="Notifications list" className="mt-4">
          <NotificationsList />
        </section>
      </div>
    </div>
  )
}
