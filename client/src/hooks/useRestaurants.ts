import { useRestaurantContext } from "./useRestaurantContext";

export function useRestaurants() {
  const {
    restaurants,
    loading,
    error,
    setRestaurants,
  } = useRestaurantContext();

  return { restaurants, loading, error, setRestaurants };
};