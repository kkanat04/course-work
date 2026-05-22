import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
    useLocation,
} from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { LoadingSkeleton } from "./components/Skeleton";
import { ToastViewport } from "./components/Toast";
import { budgetApi } from "./api/budgetApi";
import { employeesApi } from "./api/employeesApi";
import { ingredientsApi } from "./api/ingredientsApi";
import { manufacturingApi } from "./api/manufacturingApi";
import { positionsApi } from "./api/positionsApi";
import { productsApi } from "./api/productsApi";
import { purchasesApi } from "./api/purchasesApi";
import { rawMaterialsApi } from "./api/rawMaterialsApi";
import { salesApi } from "./api/salesApi";
import { unitsApi } from "./api/unitsApi";
import { navigationItems, pageFromPath } from "./config/navigation";
import { useEntityPageConfig } from "./hooks/useEntityPageConfig";
import { useHighlighterData } from "./hooks/useHighlighterData";
import { useToast } from "./hooks/useToast";
import { BudgetPage } from "./pages/BudgetPage";
import { DashboardPage } from "./pages/DashboardPage";
import { EntityPage } from "./pages/EntityPage";
import { ManufacturingPage } from "./pages/ManufacturingPage";
import { PurchasesPage } from "./pages/PurchasesPage";
import { ReportsPage } from "./pages/ReportsPage";
import { SalesPage } from "./pages/SalesPage";
import type { PageKey } from "./types";

const AppContent = () => {
    const location = useLocation();
    const activePage = pageFromPath(location.pathname);
    const { dismissToast, notify, toasts } = useToast();

    const {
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
    } = useHighlighterData({
        onLoadError: (message) =>
            notify("error", "Ошибка загрузки данных", message),
    });

    const entityPages = useEntityPageConfig({
        positions,
        products,
        rawMaterials,
        units,
    });

    const entityPageState = {
        error: loadError,
        isLoading,
        notify,
        onRefresh: refreshData,
    };

    const renderPage = (pageKey: PageKey) => {
        if (isLoading) {
            return <LoadingSkeleton />;
        }

        if (loadError) {
            return (
                <div className="rounded-lg border border-[#f1b6b6] bg-[#fff2f2]/80 p-4 text-sm text-[#934048]">
                    {loadError}
                </div>
            );
        }

        switch (pageKey) {
            case "dashboard":
                return (
                    <DashboardPage
                        budget={budget}
                        employees={employees}
                        products={products}
                        purchases={purchases}
                        rawMaterials={rawMaterials}
                        sales={sales}
                    />
                );
            case "rawMaterials":
                return (
                    <EntityPage
                        {...entityPages.rawMaterials}
                        {...entityPageState}
                        onCreate={(values) =>
                            mutateAndRefresh(() =>
                                rawMaterialsApi.create(values),
                            )
                        }
                        onDelete={(row) =>
                            mutateAndRefresh(() =>
                                rawMaterialsApi.delete(row.id),
                            )
                        }
                        onUpdate={(id, values) =>
                            mutateAndRefresh(() =>
                                rawMaterialsApi.update(id, values),
                            )
                        }
                        rows={rawMaterials}
                    />
                );
            case "products":
                return (
                    <EntityPage
                        {...entityPages.products}
                        {...entityPageState}
                        onCreate={(values) =>
                            mutateAndRefresh(() => productsApi.create(values))
                        }
                        onDelete={(row) =>
                            mutateAndRefresh(() => productsApi.delete(row.id))
                        }
                        onUpdate={(id, values) =>
                            mutateAndRefresh(() =>
                                productsApi.update(id, values),
                            )
                        }
                        rows={products}
                    />
                );
            case "units":
                return (
                    <EntityPage
                        {...entityPages.units}
                        {...entityPageState}
                        onCreate={(values) =>
                            mutateAndRefresh(() => unitsApi.create(values))
                        }
                        onDelete={(row) =>
                            mutateAndRefresh(() => unitsApi.delete(row.id))
                        }
                        onUpdate={(id, values) =>
                            mutateAndRefresh(() => unitsApi.update(id, values))
                        }
                        rows={units}
                    />
                );
            case "employees":
                return (
                    <EntityPage
                        {...entityPages.employees}
                        {...entityPageState}
                        onCreate={(values) =>
                            mutateAndRefresh(() => employeesApi.create(values))
                        }
                        onDelete={(row) =>
                            mutateAndRefresh(() => employeesApi.delete(row.id))
                        }
                        onUpdate={(id, values) =>
                            mutateAndRefresh(() =>
                                employeesApi.update(id, values),
                            )
                        }
                        rows={employees}
                    />
                );
            case "positions":
                return (
                    <EntityPage
                        {...entityPages.positions}
                        {...entityPageState}
                        onCreate={(values) =>
                            mutateAndRefresh(() => positionsApi.create(values))
                        }
                        onDelete={(row) =>
                            mutateAndRefresh(() => positionsApi.delete(row.id))
                        }
                        onUpdate={(id, values) =>
                            mutateAndRefresh(() =>
                                positionsApi.update(id, values),
                            )
                        }
                        rows={positions}
                    />
                );
            case "ingredients":
                return (
                    <EntityPage
                        {...entityPages.ingredients}
                        {...entityPageState}
                        onCreate={(values) =>
                            mutateAndRefresh(() =>
                                ingredientsApi.create(values),
                            )
                        }
                        onDelete={(row) =>
                            mutateAndRefresh(() =>
                                ingredientsApi.delete(row.id),
                            )
                        }
                        onUpdate={(id, values) =>
                            mutateAndRefresh(() =>
                                ingredientsApi.update(id, values),
                            )
                        }
                        rows={ingredients}
                    />
                );
            case "budget":
                return (
                    <BudgetPage
                        budget={budget}
                        notify={notify}
                        onUpdate={(amount) =>
                            mutateAndRefresh(() =>
                                budgetApi.update(budget.id, { amount }),
                            )
                        }
                        purchases={purchases}
                        sales={sales}
                    />
                );
            case "purchases":
                return (
                    <PurchasesPage
                        budget={budget}
                        employees={employees}
                        notify={notify}
                        onCreate={(purchase) =>
                            mutateAndRefresh(() =>
                                purchasesApi.create(purchase),
                            )
                        }
                        purchases={purchases}
                        rawMaterials={rawMaterials}
                    />
                );
            case "sales":
                return (
                    <SalesPage
                        budget={budget}
                        employees={employees}
                        notify={notify}
                        onCreate={(sale) =>
                            mutateAndRefresh(() => salesApi.create(sale))
                        }
                        products={products}
                        sales={sales}
                    />
                );
            case "manufacturing":
                return (
                    <ManufacturingPage
                        employees={employees}
                        ingredients={ingredients}
                        manufacturing={manufacturing}
                        notify={notify}
                        onCreate={(record) =>
                            mutateAndRefresh(() =>
                                manufacturingApi.create(record),
                            )
                        }
                        products={products}
                        rawMaterials={rawMaterials}
                    />
                );
            case "reports":
                return (
                    <ReportsPage
                        budget={budget}
                        employees={employees}
                        notify={notify}
                        products={products}
                        purchases={purchases}
                        rawMaterials={rawMaterials}
                        sales={sales}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <>
            <Layout activePage={activePage} navigationItems={navigationItems}>
                <Routes>
                    {navigationItems.map((item) => (
                        <Route
                            element={renderPage(item.key)}
                            key={item.key}
                            path={item.path}
                        />
                    ))}
                    <Route element={<Navigate replace to="/" />} path="*" />
                </Routes>
            </Layout>
            <ToastViewport onDismiss={dismissToast} toasts={toasts} />
        </>
    );
};

const App = () => (
    <BrowserRouter>
        <AppContent />
    </BrowserRouter>
);

export default App;
