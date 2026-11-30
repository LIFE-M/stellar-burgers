import { getFeeds, selectFeed } from '@slices/feedSlice';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useEffect } from 'react';

import { useDispatch, useSelector } from '@services/store';

const refreshInterval = 10000;

export const Feed = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { orders, isLoading, error } = useSelector(selectFeed);

  useEffect(() => {
    void dispatch(getFeeds());

    const timer = setInterval(() => {
      void dispatch(getFeeds());
    }, refreshInterval);

    return (): void => clearInterval(timer);
  }, [dispatch]);

  const handleGetFeeds = (): void => {
    void dispatch(getFeeds());
  };

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  return (
    <>
      {error && <p className="text text_type_main-default">{error}</p>}
      <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />
    </>
  );
};
