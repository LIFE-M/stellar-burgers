import { selectIngredients } from '@slices/ingredientsSlice';
import {
  getOrderByNumber,
  selectOrderDetails,
  selectOrderDetailsError,
} from '@slices/orderSlice';
import { Preloader, OrderInfoUI } from '@ui';
import { useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';

import type { TIngredient } from '@utils-types';

type OrderInfoProps = {
  isModal?: boolean;
};

export const OrderInfo = ({ isModal = false }: OrderInfoProps): React.JSX.Element => {
  const { number } = useParams();
  const isValidNumber = number && /^\d+$/.test(number);
  const dispatch = useDispatch();

  const orderData = useSelector(selectOrderDetails);
  const ingredients = useSelector(selectIngredients);
  const error = useSelector(selectOrderDetailsError);

  useEffect(() => {
    if (isValidNumber) {
      void dispatch(getOrderByNumber(Number(number)));
    }
  }, [dispatch, number, isValidNumber]);

  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1,
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total,
    };
  }, [orderData, ingredients]);

  if (!isValidNumber) {
    return <p className="text text_type_main-default">Некорректный номер заказа</p>;
  }

  if (error) {
    return <p className="text text_type_main-default">{error}</p>;
  }

  if (!orderInfo) {
    return <Preloader />;
  }

  return (
    <>
      {!isModal && (
        <p className="text text_type_digits-default" style={{ textAlign: 'center' }}>
          #{number?.padStart(6, '0')}
        </p>
      )}
      <OrderInfoUI orderInfo={orderInfo} />
    </>
  );
};
