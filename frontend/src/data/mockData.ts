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

export const initialUnits: Unit[] = [
  { id: 1, name: 'грамм' },
  { id: 2, name: 'килограмм' },
  { id: 3, name: 'штука' },
  { id: 4, name: 'литр' },
  { id: 5, name: 'упаковка' },
];

export const initialRawMaterials: RawMaterial[] = [
  { id: 1, name: 'mica powder', unitId: 1, quantity: 12800, amount: 224000 },
  { id: 2, name: 'titanium dioxide', unitId: 1, quantity: 5300, amount: 92750 },
  { id: 3, name: 'zinc stearate', unitId: 1, quantity: 4100, amount: 61500 },
  { id: 4, name: 'magnesium stearate', unitId: 1, quantity: 3900, amount: 54600 },
  { id: 5, name: 'dimethicone', unitId: 4, quantity: 34, amount: 98600 },
  { id: 6, name: 'iron oxide pigment', unitId: 1, quantity: 2600, amount: 78000 },
  { id: 7, name: 'shimmer pigment', unitId: 1, quantity: 4700, amount: 159800 },
  { id: 8, name: 'fragrance', unitId: 4, quantity: 18, amount: 46800 },
  { id: 9, name: 'packaging case', unitId: 3, quantity: 920, amount: 230000 },
  { id: 10, name: 'mirror insert', unitId: 3, quantity: 740, amount: 118400 },
];

export const initialProducts: Product[] = [
  { id: 1, name: 'Pearl Glow Highlighter', unitId: 3, quantity: 185, amount: 351500 },
  { id: 2, name: 'Rose Gold Highlighter', unitId: 3, quantity: 142, amount: 291100 },
  { id: 3, name: 'Champagne Shine Highlighter', unitId: 3, quantity: 176, amount: 369600 },
  { id: 4, name: 'Diamond Glow Palette', unitId: 5, quantity: 74, amount: 244200 },
  { id: 5, name: 'Soft Bronze Highlighter', unitId: 3, quantity: 96, amount: 182400 },
];

export const initialPositions: Position[] = [
  { id: 1, title: 'технолог' },
  { id: 2, title: 'кладовщик' },
  { id: 3, title: 'менеджер продаж' },
  { id: 4, title: 'бухгалтер' },
  { id: 5, title: 'оператор производства' },
];

export const initialEmployees: Employee[] = [
  {
    id: 1,
    fullName: 'Алия Нуртаева',
    positionId: 1,
    salary: 340000,
    address: 'г. Алматы, ул. Абая 42',
    phone: '+7 701 218 45 67',
  },
  {
    id: 2,
    fullName: 'Марина Волкова',
    positionId: 2,
    salary: 260000,
    address: 'г. Алматы, ул. Байтурсынова 18',
    phone: '+7 777 905 12 40',
  },
  {
    id: 3,
    fullName: 'Диана Сарсенова',
    positionId: 3,
    salary: 310000,
    address: 'г. Алматы, пр. Достык 91',
    phone: '+7 705 489 30 22',
  },
  {
    id: 4,
    fullName: 'Екатерина Ким',
    positionId: 4,
    salary: 295000,
    address: 'г. Алматы, ул. Жандосова 73',
    phone: '+7 747 643 19 88',
  },
  {
    id: 5,
    fullName: 'София Рахимова',
    positionId: 5,
    salary: 245000,
    address: 'г. Алматы, мкр. Самал 12',
    phone: '+7 702 344 55 10',
  },
];

export const initialIngredients: Ingredient[] = [
  { id: 1, productId: 1, rawMaterialId: 1, quantity: 12 },
  { id: 2, productId: 1, rawMaterialId: 2, quantity: 2 },
  { id: 3, productId: 1, rawMaterialId: 7, quantity: 4 },
  { id: 4, productId: 1, rawMaterialId: 9, quantity: 1 },
  { id: 5, productId: 2, rawMaterialId: 1, quantity: 10 },
  { id: 6, productId: 2, rawMaterialId: 6, quantity: 3 },
  { id: 7, productId: 2, rawMaterialId: 7, quantity: 5 },
  { id: 8, productId: 2, rawMaterialId: 9, quantity: 1 },
  { id: 9, productId: 3, rawMaterialId: 1, quantity: 11 },
  { id: 10, productId: 3, rawMaterialId: 3, quantity: 2 },
  { id: 11, productId: 3, rawMaterialId: 7, quantity: 5 },
  { id: 12, productId: 3, rawMaterialId: 9, quantity: 1 },
  { id: 13, productId: 4, rawMaterialId: 1, quantity: 24 },
  { id: 14, productId: 4, rawMaterialId: 2, quantity: 4 },
  { id: 15, productId: 4, rawMaterialId: 6, quantity: 6 },
  { id: 16, productId: 4, rawMaterialId: 7, quantity: 12 },
  { id: 17, productId: 4, rawMaterialId: 9, quantity: 1 },
  { id: 18, productId: 4, rawMaterialId: 10, quantity: 1 },
  { id: 19, productId: 5, rawMaterialId: 1, quantity: 10 },
  { id: 20, productId: 5, rawMaterialId: 6, quantity: 4 },
  { id: 21, productId: 5, rawMaterialId: 7, quantity: 3 },
  { id: 22, productId: 5, rawMaterialId: 9, quantity: 1 },
];

export const initialBudget: Budget = { id: 1, amount: 2_850_000 };

export const initialPurchases: RawMaterialPurchase[] = [
  { id: 1, rawMaterialId: 1, quantity: 1800, amount: 31500, date: '2026-05-03', employeeId: 2 },
  { id: 2, rawMaterialId: 7, quantity: 1200, amount: 40800, date: '2026-05-06', employeeId: 2 },
  { id: 3, rawMaterialId: 9, quantity: 180, amount: 45000, date: '2026-05-11', employeeId: 4 },
  { id: 4, rawMaterialId: 5, quantity: 6, amount: 17400, date: '2026-05-14', employeeId: 1 },
];

export const initialSales: ProductSale[] = [
  { id: 1, productId: 1, quantity: 26, amount: 169000, date: '2026-05-07', employeeId: 3 },
  { id: 2, productId: 3, quantity: 34, amount: 238000, date: '2026-05-10', employeeId: 3 },
  { id: 3, productId: 4, quantity: 10, amount: 125000, date: '2026-05-15', employeeId: 3 },
];

export const initialManufacturing: ProductManufacturing[] = [
  { id: 1, productId: 1, quantity: 42, date: '2026-05-04', employeeId: 5 },
  { id: 2, productId: 3, quantity: 56, date: '2026-05-09', employeeId: 1 },
  { id: 3, productId: 4, quantity: 18, date: '2026-05-13', employeeId: 5 },
];
