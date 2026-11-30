import { getProfileOrders, selectProfileOrders } from '@slices/profileOrdersSlice';
import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import { useDispatch, useSelector } from '@services/store';

const refreshInterval = 10000;

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { orders, isLoading, error } = useSelector(selectProfileOrders);

  useEffect(() => {
    void dispatch(getProfileOrders());

    const timer = setInterval(() => {
      void dispatch(getProfileOrders());
    }, refreshInterval);

    return (): void => clearInterval(timer);
  }, [dispatch]);

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  return (
    <>
      {error && <p className="text text_type_main-default">{error}</p>}
      <ProfileOrdersUI orders={orders} />
    </>
  );
};
