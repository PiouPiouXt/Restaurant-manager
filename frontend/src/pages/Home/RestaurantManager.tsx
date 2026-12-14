import { useState, useEffect, useRef, useMemo } from 'react'
import { useRestaurantContext } from '../../hooks/useRestaurantContext'
import { useRestaurants } from '../../hooks/useRestaurants'
import { RestaurantList } from '../../components/RestaurantList'
import { RestaurantForm } from '../../components/RestaurantForm'
import { Hero } from './Hero'
import { Footer } from '../../components/Footer'
import type { Cuisine } from '../../types/restaurant'
import { RestaurantFilter } from '../../components/RestaurantFilter'
import type { Restaurant } from '../../types/restaurant'


export function RestaurantManager() {

  //CRUD : Update
  const [editingRestaurant, setEditingRestaurant] =
    useState<Restaurant | null>(null);

  // Api Data Fetching restaurants.ts
  const {
    restaurants,
    loading,
    error,
  } = useRestaurants();

  const {
    selectedRestaurant,
    filterState,
    deleteRestaurant,
  } = useRestaurantContext();

  const {
    searchTerm,
    selectedCuisine,
    onlyOpen,
  } = filterState;

  //*useRef
  const previousCuisine = useRef<Cuisine>("Tous");
  const formRef = useRef<HTMLDivElement>(null);

  // DeleteRestaurant
  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce restaurant ?"
    );

    if (!confirmed) return;

    try {
      await deleteRestaurant(id);

      // Quitter le mode édition uniquement après une suppression réussie.
      if (editingRestaurant?.id === id) {
        setEditingRestaurant(null);
      }
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Impossible de supprimer ce restaurant."
      );
    }
  }

  // Scroll to the edit form when a restaurant is selected for editing
  useEffect(() => {
    if (editingRestaurant && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [editingRestaurant]);
  useEffect(() => {
    console.log(`Ancienne cuisine: ${previousCuisine.current}`);
    console.log(`Nouvelle cuisine: ${selectedCuisine}`);
    previousCuisine.current = selectedCuisine;
  }, [selectedCuisine]);

  //localStorage SelectedCuisine
  useEffect(() => {
    localStorage.setItem("cuisineSaved", selectedCuisine);
  }, [selectedCuisine]);

  //filteredRestaurant logic
  const filteredRestaurant = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch = restaurant.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCuisine =
        selectedCuisine === "Tous" ||
        restaurant.cuisine === selectedCuisine;

      const matchesOpen =
        !onlyOpen || restaurant.isOpen;

      return matchesSearch && matchesCuisine && matchesOpen;
    });
  }, [restaurants, searchTerm, selectedCuisine, onlyOpen]);

  //title
  useEffect(() => {
    if (filteredRestaurant.length === 0) {
      document.title = "Restaurant Manager — Aucun restaurant";
    } else if (filteredRestaurant.length === 1) {
      document.title = "Restaurant Manager — 1 restaurant";
    } else {
      document.title = `Restaurant Manager — ${filteredRestaurant.length} restaurants`;
    }
  }, [filteredRestaurant])


  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-paper text-ink">
        <div className="w-10 h-10 border-3 border-line border-t-coral rounded-full animate-spin mb-4" />
        <p className="text-muted text-sm tracking-[.08em] uppercase">Chargement des restaurants…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-paper text-ink">
        <span className="text-coral text-4xl mb-3">⚠</span>
        <p className="text-muted text-sm">{error}</p>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-12 max-md:px-5">
      <Hero />
      <RestaurantFilter
        title="Restaurant filtrés"
        restaurants={restaurants}

      />
      <div ref={formRef}>
        <RestaurantForm
          key={editingRestaurant?.id ?? "new"}
          restaurantToEdit={editingRestaurant}
          onCancelEdit={() => setEditingRestaurant(null)}
        />
      </div>

      <RestaurantList
        restaurants={filteredRestaurant}
        onEdit={setEditingRestaurant}
        title="Où manger ce soir ?"
        onDelete={handleDelete}
      />
      {selectedRestaurant &&
        <div className="text-center py-4">
          <h2 className="text-ink font-heading text-2xl font-normal">
            Restaurant sélectionné: {selectedRestaurant.name}
          </h2>
        </div>
      }
      <Footer />
    </main>
  )
}
