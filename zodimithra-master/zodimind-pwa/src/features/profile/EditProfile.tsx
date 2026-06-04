import { AppBar } from "../common/components/app-bar";
import { EditProfileForm } from "./components/edit-profile-forn";

export default function EditProfilePage() {
    return (
      <main className="mx-auto max-w-sm min-h-dvh px-4 pb-8">
        <AppBar title="Edit Profile" />
  
        <section className="mt-6">
          <EditProfileForm />
        </section>
      </main>
    )
  }
  