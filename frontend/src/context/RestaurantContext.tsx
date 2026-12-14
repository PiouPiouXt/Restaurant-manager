import { createContext } from "react";
import type { Restaurant } from "../types/restaurant";
import type {
  FilterState,
  FilterAction,
} from "../reducers/restaurantFilterReducer";


// 1- Type des données disponibles dans le Context
type RestaurantContextType = {
  selectedRestaurant: Restaurant | null;
  setSelectedRestaurant: React.Dispatch<
    React.SetStateAction<Restaurant | null>
  >;
  //coorespond aux useState : 
  //const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  filterState: FilterState;
  dispatch: React.Dispatch<FilterAction>;

  //centraliser la listes des restaurants 
  restaurants: Restaurant[];
  loading: boolean;
  error: string | null;
  setRestaurants: React.Dispatch<
    React.SetStateAction<Restaurant[]>
  >;

  // Create
  addRestaurant: (
    restaurant: Omit<Restaurant, "id">
  ) => Promise<void>;
  //update
  updateRestaurant: (updatedRestaurant: Restaurant) => Promise<void>;
  //delete
  deleteRestaurant: (id: number) => Promise<void>;
};

// 2- Création du Context
export const RestaurantContext = createContext<RestaurantContextType | undefined>(
  undefined
);



