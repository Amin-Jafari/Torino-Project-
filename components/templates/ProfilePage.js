import ServerError from "components/ServerError";
import { useUser } from "hooks/queries/useUser";
import LoadingSpinner from "components/LoadingSpinner";
import ProfileLayout from "@/modules/profile/ProfileLayout";
import PersonalInfoCard from "@/modules/profile/cards/PersonalInfoCard";
import UserInfoCard from "@/modules/profile/cards/UserInfoCard";
import BankInfoCard from "@/modules/profile/cards/BankInfoCard";

function ProfilePage() {
  const { data, isLoading, isError } = useUser();

  if (isLoading) {
    return <LoadingSpinner/>;
  }

  if (isError) {
    return <ServerError/>;
  }

  const user = data;

  return (
    <>
      <ProfileLayout>
        <UserInfoCard user={user} />

        <PersonalInfoCard user={user} />

        <BankInfoCard user={user} />
      </ProfileLayout>
    </>
  );
}

export default ProfilePage;

