import type { Restaurant, Cuisine } from "../types/restaurant";
import { API_URL } from "./api";

type ApiRestaurant = Omit<Restaurant, "priceRange" | "cuisine"> & {
  priceRange: string;
  cuisine: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

const priceRanges: Record<string, 1 | 2 | 3> = {
  "$": 1,
  "$$": 2,
  "$$$": 3,
};

const priceRangesToApi: Record<1 | 2 | 3, string> = {
  1: "$",
  2: "$$",
  3: "$$$",
};

// Backend -> Frontend
function mapRestaurant(data: ApiRestaurant): Restaurant {
  const priceRange = priceRanges[data.priceRange];

  if (!priceRange) {
    throw new Error(`Gamme de prix inconnue : ${data.priceRange}`);
  }

  return {
    ...data,
    cuisine: data.cuisine as Cuisine,
    priceRange,
  };
}

// GET
export async function getRestaurants(): Promise<Restaurant[]> {
  const response = await fetch(`${API_URL}/restaurants`);

  if (!response.ok) {
    throw new Error(
      `Erreur lors du chargement des restaurants : ${response.status}`
    );
  }

  const result: ApiResponse<ApiRestaurant[]> = await response.json();

  if (!result.success) {
    throw new Error("Impossible de récupérer les restaurants.");
  }

  return result.data.map(mapRestaurant);
}

// POST
export async function createRestaurant(
  restaurant: Omit<Restaurant, "id">
): Promise<Restaurant> {
  // Frontend -> Backend
  const payload = {
    ...restaurant,
    priceRange: priceRangesToApi[restaurant.priceRange],
  };

  const response = await fetch(`${API_URL}/restaurants`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result: ApiResponse<ApiRestaurant> = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ?? `Erreur lors de la création : ${response.status}`
    );
  }

  return mapRestaurant(result.data);
}

// PUT
export async function updateRestaurant(
  restaurant: Restaurant
): Promise<Restaurant> {
  const payload = {
    name: restaurant.name,
    cuisine: restaurant.cuisine,
    rating: restaurant.rating,
    isOpen: restaurant.isOpen,
    deliveryTime: restaurant.deliveryTime,
    priceRange: priceRangesToApi[restaurant.priceRange],
    image: restaurant.image,
  };

  const response = await fetch(
    `${API_URL}/restaurants/${restaurant.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  const result: ApiResponse<ApiRestaurant> = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ?? `Erreur lors de la modification : ${response.status}`
    );
  }

  return mapRestaurant(result.data);
}

// DELETE
export async function deleteRestaurant(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/restaurants/${id}`, {
    method: "DELETE",
  });

  const result: ApiResponse<null> = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ?? `Erreur lors de la suppression : ${response.status}`
    );
  }
}