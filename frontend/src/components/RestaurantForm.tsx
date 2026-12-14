
import { useState, type FormEvent } from "react";
import { useRestaurantContext } from "../hooks/useRestaurantContext";
import type { Restaurant } from "../types/restaurant";
import type { Cuisine } from "../types/restaurant";

type RestaurantFormData = Omit<Restaurant, "id">;

type RestaurantFormProps = {
  restaurantToEdit: Restaurant | null;
  onCancelEdit: () => void;
};

const initialForm: RestaurantFormData = {
  name: "",
  cuisine: "Italienne",
  rating: 0,
  isOpen: true,
  image: "image/Burger.avif",
  deliveryTime: 30, // valeur initiale à adapter
  priceRange: 1, // utiliser une valeur valide de ton type
}


const cuisines: Exclude<Cuisine, "Tous">[] = [
  "Italienne",
  "Japonaise",
  "Burger",
  "Malagasy"
];

export function RestaurantForm({
  restaurantToEdit,
  onCancelEdit,
}: RestaurantFormProps) {

  const { addRestaurant, updateRestaurant } = useRestaurantContext();

  const [form, setForm] = useState<RestaurantFormData>(() => {
    if (!restaurantToEdit) {
      return initialForm;
    }
    return {
      name: restaurantToEdit.name,
      cuisine: restaurantToEdit.cuisine,
      rating: restaurantToEdit.rating,
      isOpen: restaurantToEdit.isOpen,
      deliveryTime: restaurantToEdit.deliveryTime,
      priceRange: restaurantToEdit.priceRange,
      image: restaurantToEdit.image,
    };
  });


  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);


  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = form.name.trim();

    if (!name) {
      setError("Le nom du restaurant est obligatoire.");
      return;
    }

    if (
      !Number.isFinite(form.rating) ||
      form.rating < 0 ||
      form.rating > 5
    ) {
      setError("La note doit être comprise entre 0 et 5.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      if (restaurantToEdit) {
        // Update: still using the current local implementation.
        updateRestaurant({
          ...form,
          name,
          id: restaurantToEdit.id,
        });
      } else {
        // Create: now connected to PostgreSQL.
        await addRestaurant({
          ...form,
          name,
        });
      }

      setForm(initialForm);
      onCancelEdit();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible d'enregistrer le restaurant."
      );
    } finally {
      setIsSubmitting(false);
    }
  }


  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2
        className="m-0 text-ink font-heading text-[27px] font-normal tracking-[-0.04em] leading-none"
      >
        {restaurantToEdit
          ? "Modifier le restaurant"
          : "Ajouter un restaurant"}
      </h2>

      <section className="mt-10 max-md:mt-7">
        <div className="rounded-2xl bg-sage-glass border border-line p-6 max-md:p-5 shadow-sm">
          <div className="space-y-6">

            <div className="space-y-2">
              <label
                htmlFor="name"
                className="block text-muted text-[10px] font-bold tracking-[.12em] uppercase"
              >
                Nom du restaurant
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Ex. : Pizza Milano"
                required
                className="w-full min-h-[46px] border border-line rounded-lg text-ink bg-paper font-[inherit] text-[13px] outline-none px-4 placeholder:text-muted placeholder:opacity-100 transition-all duration-200 focus:border-coral focus:shadow-[0_0_0_3px_var(--color-coral-ring)] focus:bg-warm-white"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="cuisine"
                className="block text-muted text-[10px] font-bold tracking-[.12em] uppercase"
              >
                Cuisine
              </label>
              <select
                id="cuisine"
                value={form.cuisine}
                onChange={(event) =>
                  setForm({
                    ...form,
                    cuisine: event.target.value as Cuisine,
                  })
                }
                className="w-full min-h-[46px] border border-line rounded-lg text-ink bg-paper font-[inherit] text-[13px] outline-none px-3.5 pr-8 cursor-pointer transition-all duration-200 focus:border-coral focus:shadow-[0_0_0_3px_var(--color-coral-ring)] focus:bg-warm-white"
              >
                {cuisines.map((cuisine) => (
                  <option key={cuisine} value={cuisine}>
                    {cuisine}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="rating"
                className="block text-muted text-[10px] font-bold tracking-[.12em] uppercase"
              >
                Note sur 5
              </label>
              <input
                id="rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={(event) =>
                  setForm({
                    ...form,
                    rating: Number(event.target.value),
                  })
                }
                required
                className="w-full min-h-[46px] border border-line rounded-lg text-ink bg-paper font-[inherit] text-[13px] outline-none px-4 transition-all duration-200 focus:border-coral focus:shadow-[0_0_0_3px_var(--color-coral-ring)] focus:bg-warm-white"
              />
            </div>

            <div className="flex items-center gap-2.5 whitespace-nowrap">
              <input
                id="isOpen"
                type="checkbox"
                name="isOpen"
                className="toggle-switch"
                checked={form.isOpen}
                onChange={(event) =>
                  setForm({ ...form, isOpen: event.target.checked })
                }
              />
              <label
                htmlFor="isOpen"
                className="text-ink text-xs font-bold cursor-pointer"
              >
                Restaurant ouvert
              </label>
            </div>

            {error && (
              <p role="alert" className="text-coral text-sm font-bold">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-lg bg-coral text-paper text-xs font-bold uppercase tracking-[.08em] transition-all duration-200 hover:opacity-90 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? "Enregistrement..."
                : restaurantToEdit
                  ? "Enregistrer les modifications"
                  : "Ajouter le restaurant"}
            </button>
          </div>
        </div>
      </section>

      {restaurantToEdit && (
        <button
          type="button"
          onClick={onCancelEdit}
          className="text-muted text-xs font-bold underline underline-offset-4 hover:text-ink transition-colors duration-200"
        >
          Annuler
        </button>
      )}
    </form>
  );
}