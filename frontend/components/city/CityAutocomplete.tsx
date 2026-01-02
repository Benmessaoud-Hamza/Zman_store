import { useAppContext } from "@/context/AppContext";
import { useState } from "react";

interface CityAutocompleteProps {
  onChange: (value) => void;
  required?: boolean;
  selected?: string;
}

function CityAutocomplete({
  onChange,
  required = false,
  selected,
}: CityAutocompleteProps) {
  const { cities } = useAppContext();

  const [city, setCity] = useState(
    selected ? cities.find((el) => el.id === selected).name : ""
  );
  const [showDropdown, setShowDropdown] = useState(false);

  // Filtre les villes selon la saisie
  const filteredCities = cities.filter((c) =>
    c.name.toLowerCase().includes(city.toLowerCase())
  );

  const handleSelect = (city) => {
    if (city === null) {
      // All Cities sélectionné
      setCity("");
      onChange(""); // valeur vide pour "All Cities"
    } else {
      setCity(city.name);
      onChange(city.id);
    }
    setShowDropdown(false);
  };

  return (
    <div className="relative">
      <label className="text-xs font-semibold text-gray-500 tracking-wider mb-2 block">
        City {required ? <b class="">*</b> : ""}
      </label>
      <div className="relative">
        <input
          type="text"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 100)}
          placeholder="Type city name..."
          className="w-full p-2 pr-8 bg-antique-50 border border-antique-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-antique-500"
        />
        {/* Icon pour vider le champ */}
        {city && (
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>

      {showDropdown && filteredCities.length > 0 && (
        <ul className="absolute z-10 w-full max-h-48 overflow-auto bg-white border border-gray-200 rounded-lg mt-1 shadow-lg">
          <li
            key="all"
            onMouseDown={() => handleSelect(null)}
            className="p-2 cursor-pointer hover:bg-antique-100 font-semibold"
          >
            All Cities
          </li>
          {filteredCities.map((c) => (
            <li
              key={c.id}
              onMouseDown={() => handleSelect(c)}
              className="p-2 cursor-pointer hover:bg-antique-100"
            >
              {c.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CityAutocomplete;
