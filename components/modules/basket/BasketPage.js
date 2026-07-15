import BasketCard from "./BasketCard";
import PassengerCard from "./Passenger";
import LoadingSpinner from "components/LoadingSpinner";

import { useBasket } from "hooks/queries/useBasket";
import { useUser } from "hooks/queries/useUser";

import styles from "./BasketPage.module.css";

function BasketPage() {
  const { data: basketData, error, isPending: basketLoading } = useBasket();
  const { data: userData, isLoading: userLoading } = useUser();
console.log("basket data" , basketData);

  if (basketLoading || userLoading) return <LoadingSpinner />;

  if (error || !basketData) {
    return (
      <div className={styles.container}>
        <p>سبد خرید خالی است</p>
      </div>
    );
  }

  const basket = basketData?.data || basketData;
  const tour = basket?.tour || basket?.items?.[0]?.tour || basket;

  const user = userData?.data || userData?.user || userData;

  const basketWithUser = {
    ...tour,
    user,
  };

  return (
    <div className={styles.container}>
      <BasketCard basket={basketWithUser} />
      <PassengerCard user={user} />
    </div>
  );
}

export default BasketPage;