import React, { useMemo, useState } from 'react';
import { AlertCircle, Car, RotateCcw } from 'lucide-react';
import { VEHICLE_DATA } from '../data/vehicles';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const VehicleSelector: React.FC = () => {
  const [make, setMake] = useState('Buick');
  const [model, setModel] = useState('Grand National');
  const [year, setYear] = useState('1987');

  const selectedMakeObj = useMemo(
    () => VEHICLE_DATA.find((m) => m.make === make),
    [make]
  );

  const models = selectedMakeObj?.models ?? [];
  const selectedModelObj = useMemo(
    () => models.find((m) => m.name === model),
    [models, model]
  );
  const years = selectedModelObj?.years ?? [];

  const handleMakeChange = (newMake: string) => {
    setMake(newMake);
    const nextModels = VEHICLE_DATA.find((m) => m.make === newMake)?.models ?? [];
    const firstModel = nextModels[0]?.name ?? '';
    setModel(firstModel);
    const firstYear = nextModels[0]?.years[0]?.toString() ?? '';
    setYear(firstYear);
  };

  const handleModelChange = (newModel: string) => {
    setModel(newModel);
    const nextYears = models.find((m) => m.name === newModel)?.years ?? [];
    setYear(nextYears[0]?.toString() ?? '');
  };

  const matchingProducts = useMemo(() => {
    const query = `${make} ${model}`.toLowerCase();
    return PRODUCTS.filter((p) =>
      p.compatibleVehicles.some(
        (v) => v.toLowerCase().includes(model.toLowerCase()) || v.toLowerCase().includes(query)
      )
    );
  }, [make, model]);

  return (
    <div className="p-3 pb-6 space-y-4">
      <div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900 flex items-center gap-2">
          <Car className="w-6 h-6 text-[#d9232e]" />
          Shop by Vehicle
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Select Make, Model &amp; Year to browse sample matching parts
        </p>
      </div>

      {/* Selector Card */}
      <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-3.5 space-y-3">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">
            1. Make
          </label>
          <select
            value={make}
            onChange={(e) => handleMakeChange(e.target.value)}
            className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2.5 text-sm text-zinc-900 focus:outline-none focus:border-[#d9232e]"
          >
            {VEHICLE_DATA.map((v) => (
              <option key={v.make} value={v.make}>
                {v.make}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">
            2. Model
          </label>
          <select
            value={model}
            onChange={(e) => handleModelChange(e.target.value)}
            className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2.5 text-sm text-zinc-900 focus:outline-none focus:border-[#d9232e]"
          >
            {models.map((m) => (
              <option key={m.name} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">
            3. Year
          </label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2.5 text-sm text-zinc-900 focus:outline-none focus:border-[#d9232e]"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-semibold text-zinc-900">
            Selected: {year} {make} {model}
          </span>
          <button
            type="button"
            onClick={() => handleMakeChange('Buick')}
            className="text-xs text-zinc-500 hover:text-zinc-900 flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
      </div>

      {/* Illustrative Disclaimer */}
      <div className="flex items-start gap-2 bg-amber-50 border border-amber-300 rounded-xl p-3">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
          Vehicle compatibility shown here is illustrative mock data for prototype demonstration, not verified live fitment.
        </p>
      </div>

      {/* Matching Products */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
          Sample Parts for {year} {make} {model} ({matchingProducts.length})
        </h2>

        {matchingProducts.length === 0 ? (
          <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-6 text-center">
            <p className="text-sm text-zinc-700 font-medium">
              No sample parts tagged for {make} {model} in this demo dataset.
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Try selecting Buick Grand National, GNX, Regal, or Chevrolet Monte Carlo SS.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {matchingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
