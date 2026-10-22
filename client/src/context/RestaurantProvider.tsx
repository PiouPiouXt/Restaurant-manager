// 3- Provider
import React, { useState, useReducer,useEffect } from "react";
import { RestaurantContext } from "./RestaurantContext";
import type { Restaurant } from "../types/restaurant";
import { filterReducer, initialFilterState } from "../reducers/restaurantFilterReducer";
import { getRestaurants } from "../services/restaurantApi";

export function RestaurantProvider({ children }: { children: React.ReactNode }) {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  const [filterState, dispatch] = useReducer(
    filterReducer,
    initialFilterState
  );

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadRestaurants() {
      try {
        const data = await getRestaurants();
        setRestaurants(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Une erreur est survenue."
        );
      } finally {
        setLoading(false);
      }
    }

    void loadRestaurants();
  }, []);

  
  return (
    <RestaurantContext.Provider
      value={{
        selectedRestaurant,
        setSelectedRestaurant,
        filterState,
        dispatch,
        restaurants,
        loading,
        error,
        setRestaurants
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}