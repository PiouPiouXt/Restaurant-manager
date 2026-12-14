// 3- Provider
import React, { useState, useReducer, useEffect } from "react";
import { RestaurantContext } from "./RestaurantContext";
import type { Restaurant } from "../types/restaurant";
import { filterReducer, initialFilterState } from "../reducers/restaurantFilterReducer";
import {
  getRestaurants,
  createRestaurant as createRestaurantApi,
  updateRestaurant as updateRestaurantApi,
  deleteRestaurant as deleteRestaurantApi,
} from "../services/restaurantApi";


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

  //Create

  const addRestaurant = async (
    newRestaurant: Omit<Restaurant, "id">
  ): Promise<void> => {
    // 1. Create restaurant through the API
    const createdRestaurant = await createRestaurantApi(newRestaurant);

    // 2. Update React state with the database response
    setRestaurants((currentRestaurants) => [
      ...currentRestaurants,
      createdRestaurant,
    ]);
  };

  //update function
  const updateRestaurant = async (
    updatedRestaurant: Restaurant
  ): Promise<void> => {
    const restaurantFromApi = await updateRestaurantApi(updatedRestaurant);

    setRestaurants((currentRestaurants) =>
      currentRestaurants.map((restaurant) =>
        restaurant.id === restaurantFromApi.id
          ? restaurantFromApi
          : restaurant
      )
    );
  };

  const deleteRestaurant = async (id: number): Promise<void> => {
    await deleteRestaurantApi(id);

    setRestaurants((currentRestaurants) =>
      currentRestaurants.filter((restaurant) => restaurant.id !== id)
    );

    setSelectedRestaurant((currentSelected) =>
      currentSelected?.id === id ? null : currentSelected
    );
  };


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
        setRestaurants,
        addRestaurant,
        updateRestaurant,
        deleteRestaurant
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}