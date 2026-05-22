import { useCallback, useEffect, useState } from 'react';
import { budgetApi } from '../api/budgetApi';
import { employeesApi } from '../api/employeesApi';
import { ingredientsApi } from '../api/ingredientsApi';
import { manufacturingApi } from '../api/manufacturingApi';
import { positionsApi } from '../api/positionsApi';
import { productsApi } from '../api/productsApi';
import { purchasesApi } from '../api/purchasesApi';
import { rawMaterialsApi } from '../api/rawMaterialsApi';
import { salesApi } from '../api/salesApi';
import { unitsApi } from '../api/unitsApi';
import type {
  Budget,
  Employee,
  Ingredient,
  Position,
  Product,
  ProductManufacturing,
  ProductSale,
  RawMaterial,
  RawMaterialPurchase,
  Unit,
} from '../types';

interface UseHighlighterDataOptions {
  onLoadError?: (message: string) => void;
}

export const useHighlighterData = ({ onLoadError }: UseHighlighterDataOptions = {}) => {
  const [units, setUnits] = useState<Unit[]>([]);
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [budget, setBudget] = useState<Budget>({ id: 1, amount: 0 });
  const [purchases, setPurchases] = useState<RawMaterialPurchase[]>([]);
  const [sales, setSales] = useState<ProductSale[]>([]);
  const [manufacturing, setManufacturing] = useState<ProductManufacturing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    setLoadError(null);

    const [
      nextUnits,
      nextRawMaterials,
      nextProducts,
      nextPositions,
      nextEmployees,
      nextIngredients,
      nextBudgetRows,
      nextPurchases,
      nextSales,
      nextManufacturing,
    ] = await Promise.all([
      unitsApi.getAll(),
      rawMaterialsApi.getAll(),
      productsApi.getAll(),
      positionsApi.getAll(),
      employeesApi.getAll(),
      ingredientsApi.getAll(),
      budgetApi.getAll(),
      purchasesApi.getAll(),
      salesApi.getAll(),
      manufacturingApi.getAll(),
    ]);

    setUnits(nextUnits);
    setRawMaterials(nextRawMaterials);
    setProducts(nextProducts);
    setPositions(nextPositions);
    setEmployees(nextEmployees);
    setIngredients(nextIngredients);
    setBudget(nextBudgetRows[0] ?? { id: 1, amount: 0 });
    setPurchases(nextPurchases);
    setSales(nextSales);
    setManufacturing(nextManufacturing);
  }, []);

  useEffect(() => {
    refreshData()
      .catch((error) => {
        const message = error instanceof Error ? error.message : String(error);
        setLoadError(message);
        onLoadError?.(message);
      })
      .finally(() => setIsLoading(false));
  }, [onLoadError, refreshData]);

  const mutateAndRefresh = useCallback(
    async (action: () => Promise<unknown>) => {
      await action();
      await refreshData();
    },
    [refreshData],
  );

  return {
    budget,
    employees,
    ingredients,
    isLoading,
    loadError,
    manufacturing,
    mutateAndRefresh,
    positions,
    products,
    purchases,
    rawMaterials,
    refreshData,
    sales,
    units,
  };
};
